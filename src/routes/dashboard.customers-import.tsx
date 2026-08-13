import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import {
  previewCustomerImport,
  importCustomers,
} from "@/lib/customers.functions";
import { enqueueInvites } from "@/lib/outreach.functions";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  Loader2,
  UploadCloud,
  CheckCircle2,
  AlertTriangle,
  Copy,
  FileText,
} from "lucide-react";

export const Route = createFileRoute("/dashboard/customers-import")({
  head: () => ({
    meta: [
      { title: "Import Customers — Expo Proxy Reputation" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CustomersImportPage,
});

type Location = { id: string; name: string };
type Field = "full_name" | "email" | "phone" | "transaction_at" | "";

const FIELD_LABELS: Record<Exclude<Field, "">, string> = {
  full_name: "Full name",
  email: "Email",
  phone: "Phone",
  transaction_at: "Transaction timestamp",
};

function autoDetect(header: string): Field {
  const h = header.toLowerCase().trim();
  if (/name/.test(h)) return "full_name";
  if (/email|e-?mail/.test(h)) return "email";
  if (/phone|mobile|cell/.test(h)) return "phone";
  if (/date|time|order|txn|transaction|visit|completed/.test(h))
    return "transaction_at";
  return "";
}

/** Very small CSV parser: handles quoted fields with embedded commas & escaped quotes. */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          cur += '"';
          i++;
        } else inQuotes = false;
      } else cur += c;
    } else {
      if (c === '"') inQuotes = true;
      else if (c === ",") {
        row.push(cur);
        cur = "";
      } else if (c === "\n" || c === "\r") {
        if (cur.length || row.length) {
          row.push(cur);
          rows.push(row);
          row = [];
          cur = "";
        }
        if (c === "\r" && text[i + 1] === "\n") i++;
      } else cur += c;
    }
  }
  if (cur.length || row.length) {
    row.push(cur);
    rows.push(row);
  }
  return rows;
}

type PreviewResult = Awaited<ReturnType<typeof previewCustomerImport>>;

function CustomersImportPage() {
  const preview = useServerFn(previewCustomerImport);
  const doImport = useServerFn(importCustomers);
  const invite = useServerFn(enqueueInvites);

  const [locations, setLocations] = useState<Location[]>([]);
  const [locationId, setLocationId] = useState<string>("");
  const [loading, setLoading] = useState(true);

  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<string[][]>([]);
  const [mapping, setMapping] = useState<Record<number, Field>>({});
  const [rawText, setRawText] = useState("");

  const [previewData, setPreviewData] = useState<PreviewResult | null>(null);
  const [previewing, setPreviewing] = useState(false);
  const [importing, setImporting] = useState(false);

  const [lastImport, setLastImport] = useState<{
    inserted: number;
    skipped: number;
    invalid: number;
    inserted_ids: string[];
    organization_id: string;
  } | null>(null);
  const [sending, setSending] = useState(false);
  const [lastSend, setLastSend] = useState<{ queued: number; skipped: number } | null>(null);

  useEffect(() => {
    (async () => {
      const { data: roles } = await supabase
        .from("user_roles")
        .select("organization_id")
        .limit(1);
      const oid = roles?.[0]?.organization_id;
      if (oid) {
        const { data: locs } = await supabase
          .from("locations")
          .select("id, name")
          .eq("organization_id", oid)
          .order("created_at");
        setLocations(locs ?? []);
        if (locs?.[0]) setLocationId(locs[0].id);
      }
      setLoading(false);
    })();
  }, []);

  const parseInput = (text: string) => {
    setRawText(text);
    setPreviewData(null);
    const parsed = parseCsv(text.trim());
    if (!parsed.length) {
      setHeaders([]);
      setRows([]);
      return;
    }
    const [hdr, ...rest] = parsed;
    setHeaders(hdr);
    setRows(rest.filter((r) => r.some((c) => c.trim())));
    const map: Record<number, Field> = {};
    hdr.forEach((h, i) => (map[i] = autoDetect(h)));
    setMapping(map);
  };

  const onFile = async (f: File) => {
    const text = await f.text();
    parseInput(text);
    toast.success(`Loaded ${f.name}`);
  };

  const mappedRows = useMemo(() => {
    return rows.map((r) => {
      const out: Record<Exclude<Field, "">, string | null> = {
        full_name: null,
        email: null,
        phone: null,
        transaction_at: null,
      };
      for (const [idxStr, field] of Object.entries(mapping)) {
        if (!field) continue;
        const idx = Number(idxStr);
        const v = (r[idx] ?? "").trim();
        if (v) out[field] = v;
      }
      return out;
    });
  }, [rows, mapping]);

  const canPreview =
    !!locationId &&
    mappedRows.length > 0 &&
    (Object.values(mapping).includes("email") ||
      Object.values(mapping).includes("phone"));

  const runPreview = async () => {
    if (!canPreview) return;
    setPreviewing(true);
    try {
      const res = await preview({
        data: { location_id: locationId, rows: mappedRows },
      });
      setPreviewData(res);
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setPreviewing(false);
    }
  };

  const runImport = async () => {
    if (!previewData) return;
    setImporting(true);
    try {
      const res = await doImport({
        data: {
          location_id: locationId,
          rows: mappedRows,
          skip_duplicates: true,
        },
      });
      toast.success(
        `Imported ${res.inserted} new · ${res.skipped} skipped · ${res.invalid} invalid`,
      );
      setLastImport(res);
      setLastSend(null);
      setRawText("");
      setHeaders([]);
      setRows([]);
      setMapping({});
      setPreviewData(null);
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setImporting(false);
    }
  };

  const sendInvites = async () => {
    if (!lastImport || lastImport.inserted_ids.length === 0) return;
    setSending(true);
    try {
      const res = await invite({
        data: {
          organization_id: lastImport.organization_id,
          location_id: locationId || null,
          contact_ids: lastImport.inserted_ids,
        },
      });
      setLastSend(res);
      toast.success(
        `Queued ${res.queued} invite${res.queued === 1 ? "" : "s"}${
          res.skipped ? ` · ${res.skipped} skipped (no email or unsubscribed)` : ""
        }`,
      );
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-muted-foreground flex items-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin" /> Loading…
      </div>
    );
  }

  if (!locations.length) {
    return (
      <div className="p-8 max-w-xl">
        <h1 className="font-display text-2xl font-semibold mb-2">
          Add a location first
        </h1>
        <p className="text-sm text-muted-foreground">
          Head to Review Inbox to create your organization and first location,
          then come back here to import customers.
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 max-w-6xl">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-semibold">Import customers</h1>
        <p className="text-muted-foreground mt-1 text-sm max-w-2xl">
          Drop in a CSV export from your POS (Toast, Square, Clover) or any
          spreadsheet with columns for name, email, phone, and transaction
          date. We'll dedupe against contacts already in your list and prep
          them for outreach.
        </p>
      </div>

      <Card className="p-5 mb-5">
        <div className="flex flex-wrap items-end gap-4">
          <div className="min-w-64">
            <Label className="text-sm">Location</Label>
            <Select value={locationId} onValueChange={setLocationId}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {locations.map((l) => (
                  <SelectItem key={l.id} value={l.id}>
                    {l.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      <Card className="p-5 mb-5">
        <div className="flex items-center gap-2 mb-3">
          <UploadCloud className="w-4 h-4 text-primary" />
          <h2 className="font-medium">1. Upload or paste</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <label className="flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-8 cursor-pointer hover:bg-muted/40 transition min-h-40">
            <FileText className="w-6 h-6 text-muted-foreground mb-2" />
            <span className="text-sm font-medium">Drop or select CSV</span>
            <span className="text-xs text-muted-foreground mt-1">
              .csv up to a few thousand rows
            </span>
            <input
              type="file"
              accept=".csv,text/csv"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) onFile(f);
              }}
            />
          </label>

          <div>
            <Label className="text-sm flex items-center gap-2">
              <Copy className="w-3.5 h-3.5" /> Or paste CSV
            </Label>
            <textarea
              className="mt-1 w-full h-40 rounded-md border bg-background px-3 py-2 text-xs font-mono resize-none"
              placeholder={`name,email,phone,order_date\nJane D.,jane@example.com,555-123-4567,2026-07-24`}
              value={rawText}
              onChange={(e) => parseInput(e.target.value)}
            />
          </div>
        </div>
      </Card>

      {headers.length > 0 && (
        <Card className="p-5 mb-5">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-4 h-4 text-primary" />
            <h2 className="font-medium">2. Map columns</h2>
            <Badge variant="secondary" className="ml-2">
              {rows.length} row{rows.length === 1 ? "" : "s"}
            </Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {headers.map((h, i) => (
              <div
                key={i}
                className="flex items-center gap-3 border rounded-md px-3 py-2"
              >
                <span className="text-sm font-mono flex-1 truncate">{h}</span>
                <Select
                  value={mapping[i] || "ignore"}
                  onValueChange={(v) =>
                    setMapping((prev) => ({
                      ...prev,
                      [i]: v === "ignore" ? "" : (v as Field),
                    }))
                  }
                >
                  <SelectTrigger className="w-52 h-9">
                    <SelectValue placeholder="Ignore" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ignore">Ignore</SelectItem>
                    {(Object.keys(FIELD_LABELS) as Array<
                      keyof typeof FIELD_LABELS
                    >).map((f) => (
                      <SelectItem key={f} value={f}>
                        {FIELD_LABELS[f]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-3">
            <Button onClick={runPreview} disabled={!canPreview || previewing}>
              {previewing && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Preview import
            </Button>
            {!canPreview && (
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                Map at least Email or Phone
              </span>
            )}
          </div>
        </Card>
      )}

      {previewData && (
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <h2 className="font-medium">3. Review & confirm</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-emerald-600 hover:bg-emerald-600">
                {previewData.new_count} new
              </Badge>
              <Badge variant="secondary">
                {previewData.duplicate_existing} already on file
              </Badge>
              <Badge variant="secondary">
                {previewData.duplicate_batch} duplicated in file
              </Badge>
              <Badge variant="destructive">{previewData.invalid} invalid</Badge>
            </div>
          </div>

          <div className="border rounded-md overflow-hidden max-h-96 overflow-y-auto">
            <table className="w-full text-xs">
              <thead className="bg-muted/60 sticky top-0">
                <tr>
                  <th className="text-left px-3 py-2 font-medium">Status</th>
                  <th className="text-left px-3 py-2 font-medium">Name</th>
                  <th className="text-left px-3 py-2 font-medium">Email</th>
                  <th className="text-left px-3 py-2 font-medium">Phone</th>
                  <th className="text-left px-3 py-2 font-medium">
                    Transaction
                  </th>
                </tr>
              </thead>
              <tbody>
                {previewData.rows.map((p) => (
                  <tr key={p.idx} className="border-t">
                    <td className="px-3 py-1.5">
                      {p.status === "new" && (
                        <Badge className="bg-emerald-600 hover:bg-emerald-600 text-[10px]">
                          New
                        </Badge>
                      )}
                      {p.status === "duplicate_existing" && (
                        <Badge variant="secondary" className="text-[10px]">
                          On file
                        </Badge>
                      )}
                      {p.status === "duplicate_batch" && (
                        <Badge variant="secondary" className="text-[10px]">
                          Dup in file
                        </Badge>
                      )}
                      {p.status === "invalid" && (
                        <Badge variant="destructive" className="text-[10px]">
                          Invalid
                        </Badge>
                      )}
                    </td>
                    <td className="px-3 py-1.5 font-mono">
                      {p.row.full_name ?? "—"}
                    </td>
                    <td className="px-3 py-1.5 font-mono">
                      {p.row.email ?? "—"}
                    </td>
                    <td className="px-3 py-1.5 font-mono">
                      {p.row.phone ?? "—"}
                    </td>
                    <td className="px-3 py-1.5 font-mono">
                      {p.row.transaction_at
                        ? new Date(p.row.transaction_at).toLocaleDateString()
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {previewData.rows.length < previewData.total && (
            <p className="text-xs text-muted-foreground mt-2">
              Showing first {previewData.rows.length} of {previewData.total} rows.
            </p>
          )}

          <div className="mt-4">
            <Button
              onClick={runImport}
              disabled={importing || previewData.new_count === 0}
            >
              {importing && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Import {previewData.new_count} new contact
              {previewData.new_count === 1 ? "" : "s"}
            </Button>
          </div>
        </Card>
      )}

      {lastImport && lastImport.inserted_ids.length > 0 && (
        <Card className="p-5 mt-5">
          <div className="flex items-center gap-2 mb-3">
            <UploadCloud className="w-4 h-4 text-primary" />
            <h2 className="font-medium">4. Send feedback invites</h2>
            <Badge variant="secondary" className="ml-2">
              {lastImport.inserted_ids.length} imported
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground mb-4 max-w-2xl">
            Queue a "How was your experience?" email for each newly imported
            contact. Contacts without an email or who have unsubscribed are
            skipped automatically. Sends run on the outreach cron (every 5 min).
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={sendInvites} disabled={sending || !!lastSend}>
              {sending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {lastSend
                ? "Invites queued"
                : `Send invites to ${lastImport.inserted_ids.length} contact${
                    lastImport.inserted_ids.length === 1 ? "" : "s"
                  }`}
            </Button>
            {lastSend && (
              <div className="flex gap-2">
                <Badge className="bg-emerald-600 hover:bg-emerald-600">
                  {lastSend.queued} queued
                </Badge>
                {lastSend.skipped > 0 && (
                  <Badge variant="secondary">
                    {lastSend.skipped} skipped (no email / unsubscribed)
                  </Badge>
                )}
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
