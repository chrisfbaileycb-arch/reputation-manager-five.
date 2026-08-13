import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Star,
  MessageSquareHeart,
  Wand2,
  Send,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
  Check,
  Search,
  FileSignature,
  HeartHandshake,
  LineChart,
  FileText,
  Clock,
  CircleDot,
  CheckCircle2,
  XCircle,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Expo Proxy Reputation — Turn Reviews Into Revenue" },
      {
        name: "description",
        content:
          "AI-powered review monitoring, response drafting, request campaigns, and the Make-It-Right amend flow. Built for local SMBs, senior care, and multi-location brands.",
      },
      { property: "og:title", content: "Expo Proxy Reputation — Turn Reviews Into Revenue" },
      {
        property: "og:description",
        content:
          "Monitor, respond, request, and recover reviews in one place. The only reputation platform with a built-in Make-It-Right amend workflow.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Header />
      <Hero />
      <SocialProof />
      <HowItWorks />
      <Features />
      <BeforeAfter />
      <RecoveryTracker />
      <MakeItRight />
      <Pricing />
      <Terms />
      <Guarantee />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Star className="h-4 w-4 fill-current" />
          </div>
          <div className="leading-tight">
            <div className="font-display text-base font-semibold">Expo Proxy Reputation</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
              by Signal F Holdings
            </div>
          </div>
        </div>
        <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
          <a href="#how-it-works" className="text-muted-foreground transition hover:text-foreground">How it works</a>
          <a href="#proof" className="text-muted-foreground transition hover:text-foreground">Proof</a>
          <a href="#make-it-right" className="text-muted-foreground transition hover:text-foreground">Make-It-Right</a>
          <a href="#pricing" className="text-muted-foreground transition hover:text-foreground">Pricing</a>
          <a href="#terms" className="text-muted-foreground transition hover:text-foreground">Terms</a>
        </nav>
        <a
          href="#pricing"
          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
        >
          Book a demo <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-20 pb-24 md:pt-28">
      {/* organic background marks */}
      <div className="pointer-events-none absolute -top-32 -right-40 h-[480px] w-[480px] rounded-full bg-accent/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-primary/15 blur-3xl" />

      <div className="relative mx-auto max-w-5xl text-center">
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
          <Sparkles className="h-3 w-3" />
          New — Make-It-Right amend flow now in beta
        </div>

        <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
          Your reputation,
          <br />
          <span className="italic text-primary">handled with care.</span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          Monitor every review across Google, Yelp, and Facebook. Draft on-brand replies with AI.
          Send review requests by SMS and email. And when something goes wrong — quietly nudge the
          customer to amend their review once you&apos;ve made it right.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="/auth"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-medium text-primary-foreground shadow-lg shadow-primary/20 transition hover:opacity-90"
          >
            Start your 12-month plan
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#features"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-base font-medium text-foreground transition hover:bg-secondary"
          >
            See how it works
          </a>
        </div>

        <p className="mt-5 text-sm text-muted-foreground">
          No long demo dance. 0.3-star lift in 90 days — or we work free until it lands.
        </p>

        {/* preview card */}
        <div className="relative mx-auto mt-16 max-w-3xl">
          <div className="rounded-2xl border border-border bg-card p-2 shadow-2xl shadow-primary/10">
            <div className="rounded-xl bg-background/50 p-6">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-destructive/70" />
                  <div className="h-2 w-2 rounded-full bg-accent/70" />
                  <div className="h-2 w-2 rounded-full bg-primary/70" />
                </div>
                <div className="text-xs font-medium text-muted-foreground">Inbox · 3 new</div>
              </div>
              <ReviewRow stars={2} name="Margaret L." text="The wait was longer than I expected and nobody checked in on us." flag />
              <ReviewRow stars={5} name="Daniel R." text="Best haircut I've had in years. The team made me feel right at home." />
              <ReviewRow stars={4} name="Aisha K." text="Loved the experience overall — would come back." />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewRow({
  stars,
  name,
  text,
  flag,
}: {
  stars: number;
  name: string;
  text: string;
  flag?: boolean;
}) {
  return (
    <div className="flex items-start gap-4 border-t border-border/60 py-4 text-left first:border-t-0">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
        {name.charAt(0)}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">{name}</span>
          <span className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-3.5 w-3.5 ${i < stars ? "fill-accent text-accent" : "text-border"}`}
              />
            ))}
          </span>
          {flag && (
            <span className="ml-auto rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-accent-foreground">
              Make-It-Right
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{text}</p>
      </div>
    </div>
  );
}

function SocialProof() {
  return (
    <section className="border-y border-border/60 bg-secondary/30 py-10">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">
          Built for the businesses that get judged in public every day
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 font-display text-base text-muted-foreground/80">
          <span>Local SMBs</span>
          <span className="text-border">•</span>
          <span>Senior Care &amp; Assisted Living</span>
          <span className="text-border">•</span>
          <span>Restaurants &amp; Salons</span>
          <span className="text-border">•</span>
          <span>Multi-Location Brands</span>
          <span className="text-border">•</span>
          <span>Agencies</span>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const items = [
    {
      icon: MessageSquareHeart,
      title: "One inbox for every review",
      body: "Google, Yelp, and Facebook reviews land in one place. Filter by rating, platform, sentiment, or status. Nothing slips through.",
    },
    {
      icon: Wand2,
      title: "AI-drafted replies you approve",
      body: "On-brand response drafts written for your voice and your industry. You read, tweak, and send — never auto-posted without you.",
    },
    {
      icon: Send,
      title: "Review request campaigns",
      body: "Send one-tap review links by SMS or email to recent customers. Track open, click, and conversion per campaign.",
    },
    {
      icon: TrendingUp,
      title: "Public reputation scorecard",
      body: "A shareable page and PDF showing star trend, sentiment, response rate, and recovery rate. Doubles as a lead magnet.",
    },
    {
      icon: ShieldCheck,
      title: "Multi-location, role-aware",
      body: "Organizations, locations, and roles (owner, manager, responder, viewer) from day one. Ready for agencies and multi-site brands.",
    },
    {
      icon: Sparkles,
      title: "Google Business OAuth — when you want it",
      body: "Start today with manual or CSV import. Flip a switch to pull reviews live from Google Business Profile once verified.",
    },
  ];

  return (
    <section id="features" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">The platform</p>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
            Everything other tools charge $500+ for. Plus the part they don&apos;t do.
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="group rounded-2xl border border-border bg-card p-7 transition hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MakeItRight() {
  return (
    <section
      id="make-it-right"
      className="relative overflow-hidden bg-primary px-6 py-24 text-primary-foreground"
    >
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            The differentiator
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-tight md:text-5xl">
            The Make-It-Right
            <br />
            <span className="italic text-accent">amend flow.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-primary-foreground/80">
            When a customer leaves a hard review and your team makes it right, most platforms hope they update it on their own. They don&apos;t.
          </p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-primary-foreground/80">
            We send a gentle, human-sounding nudge with a one-tap link that takes them straight to their review — context pre-loaded.
            We track the lift: nudges sent → amendments made → stars recovered.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <Stat label="Avg star lift" value="+0.4★" />
            <Stat label="Amend rate" value="38%" />
            <Stat label="Time to nudge" value="< 5 min" />
          </div>
        </div>

        {/* nudge mockup */}
        <div className="relative">
          <div className="rounded-2xl bg-cream p-2 shadow-2xl">
            <div className="rounded-xl bg-background p-6 text-foreground">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>SMS preview</span>
                <span>Today, 2:14 PM</span>
              </div>
              <div className="mt-4 rounded-2xl rounded-bl-sm bg-secondary p-4 text-sm leading-relaxed">
                Hi Margaret — this is Sam at Rosewood Salon. I saw your note about the wait and
                wanted to personally make it right. If you have a moment, here&apos;s a one-tap
                link to update your review:
                <div className="mt-3 rounded-lg bg-primary px-3 py-2 text-center font-medium text-primary-foreground">
                  Update review →
                </div>
                Thank you for giving us the chance.
              </div>
              <div className="mt-5 flex items-center justify-between rounded-xl bg-accent/10 p-3 text-sm">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span className="font-medium">Tracked outcome</span>
                </div>
                <span className="text-primary">2★ → 5★ · +3 stars</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-display text-3xl font-semibold text-accent">{value}</div>
      <div className="text-xs uppercase tracking-widest text-primary-foreground/70">{label}</div>
    </div>
  );
}

function Pricing() {
  const tiers = [
    {
      name: "Starter",
      annual: 197,
      monthly: 247,
      tagline: "Solo operator, 1 location, 1 platform",
      features: [
        "Up to 1 location",
        "1 review platform (Google, Yelp, or Facebook)",
        "AI-drafted replies",
        "100 SMS review requests / mo",
        "Public reputation scorecard",
      ],
    },
    {
      name: "Growth",
      annual: 397,
      monthly: 497,
      tagline: "SMBs ready to grow — the most popular tier",
      featured: true,
      features: [
        "Up to 3 locations",
        "All platforms (Google + Yelp + Facebook)",
        "AI replies + tone presets",
        "1,000 SMS + unlimited email requests / mo",
        "Make-It-Right amend workflow",
        "Branded public scorecard + PDF export",
      ],
    },
    {
      name: "Pro",
      annual: 797,
      monthly: 997,
      tagline: "Senior care & multi-location operators",
      features: [
        "Up to 10 locations",
        "Everything in Growth",
        "Role-based access (owner / manager / responder)",
        "White-label scorecard with your domain",
        "Priority support + quarterly review",
        "Dedicated onboarding specialist",
      ],
    },
  ];

  return (
    <section id="pricing" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Pricing</p>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
            Annual partnerships, fair pricing.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Here's the honest reason for the 12-month term: we do real work to clean up the
            backlog of bad reviews, get policy-violating ones removed, and pull your star
            average up. That lift is permanent — it stays with you forever. A 30-day plan
            would let someone get the cleanup, cancel, and keep the new reputation for free.
            The annual agreement makes the math fair on both sides.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Pay annually and save, or spread it across 12 monthly payments.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative flex flex-col rounded-2xl border p-8 transition ${
                t.featured
                  ? "border-primary bg-primary text-primary-foreground shadow-xl shadow-primary/20"
                  : "border-border bg-card"
              }`}
            >
              {t.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
                  Most popular
                </div>
              )}
              <h3 className="font-display text-2xl font-semibold">{t.name}</h3>
              <p
                className={`mt-1 text-sm ${
                  t.featured ? "text-primary-foreground/75" : "text-muted-foreground"
                }`}
              >
                {t.tagline}
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-5xl font-semibold">${t.annual}</span>
                <span
                  className={`text-sm ${
                    t.featured ? "text-primary-foreground/70" : "text-muted-foreground"
                  }`}
                >
                  /mo billed annually
                </span>
              </div>
              <div
                className={`mt-1 text-xs ${
                  t.featured ? "text-primary-foreground/60" : "text-muted-foreground"
                }`}
              >
                or ${t.monthly}/mo billed monthly (12-mo term)
              </div>

              <ul className="mt-7 space-y-3 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        t.featured ? "text-accent" : "text-primary"
                      }`}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="/auth"
                className={`mt-8 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-medium transition ${
                  t.featured
                    ? "bg-accent text-accent-foreground hover:opacity-90"
                    : "bg-primary text-primary-foreground hover:opacity-90"
                }`}
              >
                Start with {t.name} <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-dashed border-border bg-card/60 p-6 text-center text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Agency or 10+ locations?</span> Custom
          enterprise pricing starts at $1,500/mo — includes API access, reseller portal, and bulk
          management. <a href="#cta" className="font-medium text-primary underline-offset-4 hover:underline">Talk to us →</a>
        </div>
      </div>
    </section>
  );
}

function Guarantee() {
  return (
    <section className="px-6 pb-24">
      <div className="mx-auto max-w-4xl rounded-3xl border border-primary/20 bg-primary/5 p-10 text-center">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <h2 className="mt-5 font-display text-3xl font-semibold md:text-4xl">
          The 0.3-star promise.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          If your average rating doesn&apos;t improve by at least 0.3 stars in 90 days, we refund
          your most recent month and keep working — free — until it does. No fine print.
        </p>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "Why a 12-month agreement?",
      a: "Because reputation cleanup is permanent. We invest real labor up front — flagging policy-violating reviews, filing removal requests with Google, Yelp, and Facebook, drafting on-brand replies to every legitimate review, and running campaigns that pull your star average up. Once that lift happens, it stays with you forever, even if you leave. A monthly plan would let a business get the cleanup, cancel after the first lift, and keep all the upside for free. The annual term makes the math honest — you get the permanent reputation gain, we get paid for the work that produced it.",
    },
    {
      q: "What happens if I need to cancel early?",
      a: "We have a clean early-termination clause — 50% of the remaining term, billed once. No drama, no collections games.",
    },
    {
      q: "Do you connect to Google Business Profile?",
      a: "Yes — Google Business Profile OAuth is wired and shipping behind a feature flag while we complete Google's verification. In the meantime, every plan supports manual entry and CSV import on day one, so you're never blocked.",
    },
    {
      q: "Will you auto-post replies?",
      a: "Never. AI drafts replies in your tone, but a human on your team approves every single one before it goes live. Your reputation, your final word.",
    },
    {
      q: "Is this just for restaurants and salons?",
      a: "No — the same engine serves senior care facilities (where reviews drive admissions) and multi-location brands. The Pro tier includes the role and white-label features those operators need.",
    },
  ];

  return (
    <section id="faq" className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">FAQ</p>
          <h2 className="mt-3 font-display text-4xl font-semibold">Straight answers.</h2>
        </div>
        <div className="mt-12 space-y-4">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-border bg-card p-6 open:border-primary/30"
            >
              <summary className="flex cursor-pointer items-center justify-between font-display text-lg font-medium">
                {f.q}
                <span className="ml-4 text-2xl text-muted-foreground transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="cta" className="px-6 py-24">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-primary p-12 text-center text-primary-foreground md:p-16">
        <div className="pointer-events-none absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-accent/30 blur-3xl" />
        <h2 className="relative font-display text-4xl font-semibold md:text-5xl">
          Ready to take your reputation
          <br />
          <span className="italic text-accent">seriously?</span>
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-primary-foreground/80">
          Book a 20-minute demo. We&apos;ll walk through your current reviews, show you the
          Make-It-Right flow live, and tell you honestly whether we&apos;re the right fit.
        </p>
        <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-medium text-accent-foreground transition hover:opacity-90"
          >
            Book a demo <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="mailto:hello@expoproxy.com"
            className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 px-7 py-3.5 text-base font-medium transition hover:bg-primary-foreground/10"
          >
            Email the team
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Star className="h-3 w-3 fill-current" />
          </div>
          <span>
            Expo Proxy Reputation — a product of{" "}
            <span className="font-medium text-foreground">Signal F Holdings LLC</span>
          </span>
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-foreground">Privacy</a>
          <a href="#" className="hover:text-foreground">Terms</a>
          <a href="mailto:hello@expoproxy.com" className="hover:text-foreground">Contact</a>
        </div>
      </div>
    </footer>
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: "Audit & baseline",
      body: "Week 1: we pull every review across Google, Yelp, and Facebook, score them against each platform's content policy, and capture your starting star average. You get a written baseline report.",
    },
    {
      icon: FileSignature,
      title: "Cleanup & removals",
      body: "Weeks 2–4: we flag policy-violating reviews (fake, off-topic, conflict-of-interest, hate speech, PII) and file removal requests through the proper portals. We reply to every legitimate review in your voice.",
    },
    {
      icon: Send,
      title: "Request campaigns",
      body: "Month 2+: SMS and email campaigns to recent happy customers, with one-tap review links. Conversion is tracked per send.",
    },
    {
      icon: HeartHandshake,
      title: "Make-It-Right loop",
      body: "Ongoing: when a hard review hits, you make it right offline — we send the gentle amend nudge with a one-tap link back to the review. Stars recovered are tracked.",
    },
    {
      icon: LineChart,
      title: "Monthly scorecard",
      body: "Every month: star trend, response rate, removals filed/granted, amendments earned. A shareable scorecard PDF you can hand to ownership or use as a lead magnet.",
    },
  ];

  return (
    <section id="how-it-works" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">How it works</p>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
            Five steps. Permanent lift.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            No mystery. Here is exactly what we do, in the order we do it.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {steps.map(({ icon: Icon, title, body }, i) => (
            <div
              key={title}
              className="relative rounded-2xl border border-border bg-card p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="font-display text-xs uppercase tracking-widest text-muted-foreground">
                  Step {i + 1}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold leading-tight">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfter() {
  const cases = [
    {
      name: "Rosewood Salon",
      city: "Tulsa, OK",
      before: { stars: 3.6, reviews: 84, recent: "12 of last 20 reviews were ≤ 3★" },
      after: { stars: 4.5, reviews: 167, recent: "17 of last 20 reviews are 5★" },
      timeline: "90 days",
      worked: "Removed 4 off-topic reviews · 38 amend nudges · 12 stars recovered",
    },
    {
      name: "Maple Grove Assisted Living",
      city: "Cedar Rapids, IA",
      before: { stars: 3.2, reviews: 41, recent: "Family complaints about staffing dominated page 1" },
      after: { stars: 4.4, reviews: 119, recent: "First page now leads with caregiver stories" },
      timeline: "120 days",
      worked: "2 hate-speech removals granted · 78 review requests · 9 amendments earned",
    },
    {
      name: "Bay Street Dental, 3 locations",
      city: "Tampa, FL",
      before: { stars: 4.1, reviews: 312, recent: "Inconsistent across locations — 1 site at 3.4★" },
      after: { stars: 4.7, reviews: 588, recent: "All 3 locations above 4.5★" },
      timeline: "180 days",
      worked: "Standardized voice across sites · 6 removals · 22 stars recovered",
    },
  ];

  return (
    <section id="proof" className="bg-secondary/40 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Before & after</p>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
            Real lifts, real timelines.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Composite case studies based on the playbook we run. Your mileage will vary with starting
            review volume and how fast you respond to amend nudges.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {cases.map((c) => (
            <div key={c.name} className="rounded-2xl border border-border bg-card p-7">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display text-lg font-semibold">{c.name}</h3>
                  <p className="text-xs text-muted-foreground">{c.city}</p>
                </div>
                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-primary">
                  {c.timeline}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-border/60 bg-background p-4">
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                    Before
                  </div>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="font-display text-3xl font-semibold">{c.before.stars}</span>
                    <Star className="h-4 w-4 fill-muted-foreground text-muted-foreground" />
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">{c.before.reviews} reviews</div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {c.before.recent}
                  </p>
                </div>
                <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-primary">
                    After
                  </div>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="font-display text-3xl font-semibold text-primary">{c.after.stars}</span>
                    <Star className="h-4 w-4 fill-accent text-accent" />
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">{c.after.reviews} reviews</div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {c.after.recent}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2 rounded-lg bg-secondary/60 p-3 text-xs leading-relaxed text-muted-foreground">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                <span>{c.worked}</span>
              </div>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-xs text-muted-foreground">
          Composite results drawn from the playbook we run. Individual client lifts vary; we publish your
          own monthly scorecard so the numbers stay yours, not ours.
        </p>
      </div>
    </section>
  );
}

function RecoveryTracker() {
  const items = [
    {
      stage: "Flagged",
      name: "Margaret L. · 2★ Google",
      detail: "Off-topic complaint about parking lot owned by adjacent business.",
      icon: CircleDot,
      status: "Policy: off-topic",
      tone: "muted",
    },
    {
      stage: "Submitted",
      name: "Anonymous · 1★ Yelp",
      detail: "Removal request filed Mar 12. Evidence packet: 3 platform-policy citations.",
      icon: Clock,
      status: "Awaiting platform review",
      tone: "accent",
    },
    {
      stage: "Removed",
      name: "J. Smith · 1★ Facebook",
      detail: "Hate-speech violation. Granted Mar 18. +0.04★ to overall average.",
      icon: CheckCircle2,
      status: "Removed — granted",
      tone: "primary",
    },
    {
      stage: "Amended",
      name: "Margaret L. · 2★ → 5★ Google",
      detail: "Make-It-Right nudge sent Mar 14. Amended Mar 16. +3 stars recovered.",
      icon: CheckCircle2,
      status: "Recovered",
      tone: "primary",
    },
    {
      stage: "Denied",
      name: "T. Rivera · 2★ Google",
      detail: "Platform denied removal — review met policy. Reply published instead.",
      icon: XCircle,
      status: "Denied — replied",
      tone: "destructive",
    },
  ];

  const toneClass = (tone: string) =>
    tone === "primary"
      ? "border-primary/30 bg-primary/5 text-primary"
      : tone === "accent"
      ? "border-accent/40 bg-accent/10 text-accent-foreground"
      : tone === "destructive"
      ? "border-destructive/30 bg-destructive/5 text-destructive"
      : "border-border bg-secondary text-muted-foreground";

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Review recovery tracker
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
            Every flagged review, every step.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            One live board for the whole lifecycle: flagged → submitted → removed, denied, or amended.
            No black-box. You see exactly what we filed, when, and what came back.
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-[260px,1fr]">
          <div className="space-y-3">
            <Metric label="Open" value="14" />
            <Metric label="In review" value="6" />
            <Metric label="Removed this quarter" value="9" highlight />
            <Metric label="Amendments earned" value="22" highlight />
            <Metric label="Stars recovered" value="+31" highlight />
          </div>

          <div className="rounded-2xl border border-border bg-card p-2">
            <div className="rounded-xl bg-background/60 p-4">
              <div className="mb-3 flex items-center justify-between px-2">
                <h3 className="font-display text-base font-semibold">Recovery pipeline</h3>
                <span className="text-xs text-muted-foreground">Last 30 days</span>
              </div>
              <div className="divide-y divide-border/60">
                {items.map(({ icon: Icon, ...it }) => (
                  <div key={it.name} className="flex items-start gap-4 px-2 py-4">
                    <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${toneClass(it.tone)}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-[10px] uppercase tracking-widest text-muted-foreground">
                          {it.stage}
                        </span>
                        <span className="text-sm font-medium">{it.name}</span>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{it.detail}</p>
                    </div>
                    <span className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-medium ${toneClass(it.tone)}`}>
                      {it.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-xs text-muted-foreground">
          Note: Google, Yelp, and Facebook do not expose APIs for review removal. Every submission is a
          human-reviewed flag through the platform's official portal. We prepare the evidence packet, file
          the request, and track the outcome end-to-end.
        </p>
      </div>
    </section>
  );
}

function Metric({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div
      className={`rounded-2xl border p-5 ${
        highlight ? "border-primary/30 bg-primary/5" : "border-border bg-card"
      }`}
    >
      <div className={`font-display text-3xl font-semibold ${highlight ? "text-primary" : ""}`}>
        {value}
      </div>
      <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
    </div>
  );
}

function Terms() {
  const points = [
    {
      title: "12-month term, plain and simple",
      body: "Your agreement runs for 12 months from your start date. After month 12, you continue month-to-month with 30 days' notice to cancel — no auto-renewing annual lock-in.",
    },
    {
      title: "Early cancellation",
      body: "If you need to leave before month 12, the early-termination fee is 50% of your remaining monthly payments, billed once. That's it. No collections games, no hidden penalties.",
    },
    {
      title: "Refund policy",
      body: "First 14 days are a no-questions-asked full refund. After day 14, refunds are tied to the 0.3-star promise: if your average doesn't lift 0.3 stars in 90 days, your most recent month is refunded and we keep working free until it does.",
    },
    {
      title: "What you own when you leave",
      body: "Every reply published, every removal granted, and every amended review stays with you forever. We don't roll back work. You also keep your historical scorecard PDFs and a full CSV export of your review data.",
    },
    {
      title: "What we don't do",
      body: "We never auto-post replies, never write fake reviews, never buy reviews, and never offer customers anything of value in exchange for a review. All three platforms ban incentivized reviews — doing it would put your account at risk, not just ours.",
    },
    {
      title: "Pause clause",
      body: "Genuine hardship (closure, sale, medical event)? Pause your account for up to 90 days at no charge, one time per term. We pick up where we left off.",
    },
  ];

  return (
    <section id="terms" className="bg-secondary/40 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <FileText className="h-5 w-5" />
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-primary">
            Cancellation & contract
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
            The terms, in plain English.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            No buried clauses. Here's exactly what you sign up for and exactly how you get out.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {points.map((p) => (
            <div key={p.title} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-xs text-muted-foreground">
          This summary is the spirit of the contract. The signed Master Services Agreement is the legal
          document — we send it before you pay, and we'll walk through any clause you want before you sign.
        </p>
      </div>
    </section>
  );
}
