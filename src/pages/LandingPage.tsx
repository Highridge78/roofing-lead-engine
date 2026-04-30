import { useState } from "react";
import { Button } from "@/components/ui/button";
import { COMPANY_PHONE, SYSTEM_NAME } from "@/lib/constants";
import { RoiCalculator } from "@/components/RoiCalculator";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  BarChart3,
  Search,
  Star,
  MapPin,
  TrendingUp,
  Monitor,
  CloudLightning,
  ChevronDown,
  X,
  AlertTriangle,
  DollarSign,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════
   LANDING PAGE — V2 Revision
   Hero → System Preview → Why Marketing Fails → Pain →
   System Detail → Calculator → Process → Who It's For →
   Pricing → FAQ → Final CTA
   ═══════════════════════════════════════════════════════════════ */

export function LandingPage() {
  return (
    <div className="min-h-screen bg-brand-navy">
      <NavBar />
      <HeroSection />
      <SystemPreview />
      <WhyMarketingFails />
      <PainSection />
      <SystemSection />
      <div id="calculator">
        <RoiCalculator />
      </div>
      <ProcessSection />
      <WhoItsForSection />
      <PricingSection />
      <FaqSection />
      <FinalCtaSection />
      <Footer />
    </div>
  );
}

/* ─────────── NAV ─────────── */
function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-brand-navy/90 backdrop-blur-md border-b border-white/5">
      <div className="container flex items-center justify-between h-16">
        <a href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-brand-gold flex items-center justify-center">
            <TrendingUp className="h-4 w-4 text-brand-navy" />
          </div>
          <span className="font-extrabold text-white text-lg tracking-tight">
            High Ridge <span className="text-brand-gold">Web Design</span>
          </span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a href="#problem" className="text-sm text-white/60 hover:text-white transition">The Problem</a>
          <a href="#system" className="text-sm text-white/60 hover:text-white transition">The System</a>
          <a href="#pricing" className="text-sm text-white/60 hover:text-white transition">Pricing</a>
          <a href="#faq" className="text-sm text-white/60 hover:text-white transition">FAQ</a>
          <a href="/audit">
            <Button className="bg-brand-gold text-brand-navy font-bold hover:bg-brand-gold-light">
              Get My Roofing Lead Plan
            </Button>
          </a>
        </div>
        <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
          {mobileOpen ? <X className="h-6 w-6" /> : (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>
      {mobileOpen && (
        <div className="md:hidden bg-brand-navy-light border-t border-white/5 px-4 py-4 space-y-3">
          <a href="#problem" className="block text-white/70 text-sm" onClick={() => setMobileOpen(false)}>The Problem</a>
          <a href="#system" className="block text-white/70 text-sm" onClick={() => setMobileOpen(false)}>The System</a>
          <a href="#pricing" className="block text-white/70 text-sm" onClick={() => setMobileOpen(false)}>Pricing</a>
          <a href="#faq" className="block text-white/70 text-sm" onClick={() => setMobileOpen(false)}>FAQ</a>
          <a href="/audit" className="block">
            <Button className="w-full bg-brand-gold text-brand-navy font-bold">Get My Roofing Lead Plan</Button>
          </a>
        </div>
      )}
    </nav>
  );
}

/* ─────────── HERO ─────────── */
function HeroSection() {
  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden">
      {/* Background grid effect */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: `linear-gradient(rgba(200,156,74,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(200,156,74,0.3) 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
      }} />
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-brand-navy to-transparent" />

      <div className="container relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Eyebrow — system name above the fold */}
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-gold/30 bg-brand-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-light mb-8">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gold animate-pulse" />
            {SYSTEM_NAME}
          </div>

          {/* Headline — outcome-driven, mechanism + speed */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight text-white">
            Get Roofing Jobs From
            <span className="block text-gold-gradient">Google — Every Month,</span>
            On Autopilot.
          </h1>

          {/* Subhead — mechanism, specificity, no fluff */}
          <p className="mt-6 md:mt-8 max-w-2xl mx-auto text-lg md:text-xl text-white/60 leading-relaxed">
            The {SYSTEM_NAME} puts your company at the top of Google Search and Google Maps, 
            turns your website into a lead-generating machine, and builds a review engine 
            that closes deals before you pick up the phone.
          </p>

          {/* CTAs — outcome-driven */}
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <a href="/audit">
              <Button size="lg" className="bg-brand-gold text-brand-navy font-extrabold text-base px-8 py-6 hover:bg-brand-gold-light shadow-lg shadow-brand-gold/20 w-full sm:w-auto">
                See What's Costing You Jobs
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
            <a href={`tel:${COMPANY_PHONE.replace(/[^0-9]/g, "")}`}>
              <Button variant="outline" size="lg" className="border-white/20 text-white font-bold text-base px-8 py-6 hover:bg-white/5 w-full sm:w-auto">
                <Phone className="mr-2 h-5 w-5" />
                {COMPANY_PHONE}
              </Button>
            </a>
          </div>

          {/* Sub-proof — grounded, believable */}
          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-white/40">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-brand-gold" /> Free audit — 2 minutes to request</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-brand-gold" /> Built exclusively for roofers</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-brand-gold" /> One company per market</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────── SYSTEM PREVIEW (Above-the-fold mechanism) ─────────── */
function SystemPreview() {
  const pillars = [
    { icon: <Monitor className="h-5 w-5" />, label: "Conversion-Built Website", detail: "Designed to turn visitors into calls" },
    { icon: <MapPin className="h-5 w-5" />, label: "Google Maps Visibility", detail: "Own the local 3-pack" },
    { icon: <Search className="h-5 w-5" />, label: "SEO for Every Service + City", detail: "Rank for what your buyers search" },
    { icon: <Star className="h-5 w-5" />, label: "Automated Review Generation", detail: "5-star reputation on autopilot" },
  ];

  return (
    <section className="border-y border-brand-gold/10 bg-brand-navy-light py-10 md:py-14">
      <div className="container">
        <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-brand-gold mb-8">
          How the {SYSTEM_NAME} Works
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {pillars.map((p) => (
            <div key={p.label} className="text-center rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
              <div className="mx-auto mb-3 h-10 w-10 rounded-lg bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                {p.icon}
              </div>
              <h3 className="text-sm font-bold text-white mb-1">{p.label}</h3>
              <p className="text-xs text-white/40">{p.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── WHY MOST ROOFING MARKETING FAILS ─────────── */
function WhyMarketingFails() {
  const failures = [
    {
      title: "Generic Websites That Don't Convert",
      desc: "Most roofing sites are template brochures with no calls to action, no local relevance, and no reason for a visitor to pick up the phone. They look like every other contractor site on the internet.",
    },
    {
      title: "Zero Local SEO Structure",
      desc: "No service area pages. No city-specific content. No optimized Google Business Profile. If you're not showing up for \"roofer near me\" or \"roof repair [your city],\" you don't exist to the people searching right now.",
    },
    {
      title: "Renting Leads Instead of Owning Them",
      desc: "HomeAdvisor and Angi sell the same lead to 3–5 roofers, charge you regardless of quality, and you never build equity. You're funding their business, not yours.",
    },
    {
      title: "No Review System",
      desc: "Your best marketing asset is what past customers say about you. Without a system to request, collect, and respond to reviews, you're leaving your reputation to chance — and losing to competitors with more stars.",
    },
  ];

  return (
    <section id="problem" className="py-20 md:py-28 bg-brand-navy relative">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-gold mb-4">The Real Problem</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight">
            Why Most Roofing<br />
            <span className="text-brand-gold">Marketing Fails</span>
          </h2>
          <p className="mt-6 text-lg text-white/50 max-w-xl mx-auto">
            It's not because you're bad at marketing. It's because the tools you've been given don't work for local service businesses.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-5">
          {failures.map((f) => (
            <div key={f.title} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-8 w-8 rounded-lg bg-brand-red/10 flex items-center justify-center shrink-0">
                  <AlertTriangle className="h-4 w-4 text-brand-red" />
                </div>
                <h3 className="text-[15px] font-bold text-white">{f.title}</h3>
              </div>
              <p className="text-sm text-white/50 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 max-w-2xl mx-auto text-center rounded-xl border border-brand-gold/20 bg-brand-gold/[0.03] p-8">
          <p className="text-lg font-bold text-white mb-2">
            The {SYSTEM_NAME} fixes all of it.
          </p>
          <p className="text-sm text-white/50">
            One integrated system. Website, SEO, Maps, reviews, tracking — all built specifically for roofing companies that want a predictable pipeline of jobs from Google.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────── PAIN POINTS ─────────── */
function PainSection() {
  const pains = [
    "Your website hasn't generated a lead in months — or ever.",
    "You searched \"roofer near me\" and your competitor shows up first.",
    "You're spending $1,000+/month on Angi or HomeAdvisor and getting shared, low-quality leads.",
    "Your pipeline is unpredictable — feast or famine, month to month.",
    "You know you need to fix your online presence, but you don't know where to start.",
  ];
  return (
    <section className="py-20 md:py-28 bg-brand-navy-light relative noise-overlay">
      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-gold mb-4">Sound Familiar?</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight mb-14">
            If Any of This Is You,<br />
            <span className="text-brand-gold">You're Leaving Money on the Table.</span>
          </h2>
        </div>
        <div className="max-w-2xl mx-auto space-y-4">
          {pains.map((pain, i) => (
            <div key={i} className="flex items-start gap-4 rounded-xl bg-white/[0.03] border border-white/[0.06] p-5">
              <div className="shrink-0 mt-0.5 h-6 w-6 rounded-full bg-brand-red/20 flex items-center justify-center">
                <X className="h-3.5 w-3.5 text-brand-red" />
              </div>
              <p className="text-[15px] text-white/70 leading-relaxed">{pain}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <a href="/audit">
            <Button size="lg" className="bg-brand-gold text-brand-navy font-extrabold px-8 py-6 hover:bg-brand-gold-light shadow-lg shadow-brand-gold/20">
              See What's Costing You Jobs — Free Audit
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─────────── THE SYSTEM (Detail) ─────────── */
function SystemSection() {
  const components = [
    {
      icon: <Monitor className="h-6 w-6" />,
      title: "Conversion-Built Website",
      desc: "Not a brochure — a lead machine. Every page is designed around one goal: getting the visitor to call you or fill out a form. Built for how roofing customers actually buy.",
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Google Maps Domination",
      desc: "We optimize your Google Business Profile and build the signals that put you in the local 3-pack — where 42% of all local clicks go. When someone searches \"roofer near me,\" you show up.",
    },
    {
      icon: <Search className="h-6 w-6" />,
      title: "SEO for Every Service + City",
      desc: "Dedicated pages for every service you offer in every city you serve. \"Roof repair Asheville,\" \"storm damage Waynesville\" — we build the pages that rank, so you show up where the jobs are.",
    },
    {
      icon: <Star className="h-6 w-6" />,
      title: "Automated Review Engine",
      desc: "After every job, your customers get a simple review request. No manual follow-up. Your 5-star reputation compounds month over month and becomes your strongest sales tool.",
    },
    {
      icon: <CloudLightning className="h-6 w-6" />,
      title: "Storm Damage Response",
      desc: "When severe weather hits, we activate targeted landing pages and campaigns within hours. First to market after a storm wins the work. No other agency offers this.",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Lead Tracking Dashboard",
      desc: "Every call, every form fill, every lead — tracked and attributed. You'll know exactly where your jobs come from, what they cost, and what they're worth. No guessing.",
    },
  ];

  return (
    <section id="system" className="py-20 md:py-28 bg-brand-navy relative">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-gold mb-4">What's Inside</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight">
            The {SYSTEM_NAME}
          </h2>
          <p className="mt-6 text-lg text-white/50 max-w-xl mx-auto">
            Six integrated components. One goal: predictable roofing jobs from Google, month after month.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {components.map((comp) => (
            <div key={comp.title} className="group rounded-xl border border-white/[0.06] bg-white/[0.02] p-6 transition hover:border-brand-gold/30 hover:bg-white/[0.04]">
              <div className="h-12 w-12 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-5 transition group-hover:bg-brand-gold/20">
                {comp.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{comp.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{comp.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a href="/audit">
            <Button size="lg" className="bg-brand-gold text-brand-navy font-extrabold px-8 py-6 hover:bg-brand-gold-light shadow-lg shadow-brand-gold/20">
              Get My Roofing Lead Audit — Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─────────── PROCESS ─────────── */
function ProcessSection() {
  const steps = [
    {
      num: "01",
      title: "Free Lead Audit",
      desc: "We analyze your website, Google presence, reviews, and top competitors. You'll see exactly where your leads are leaking and what to fix first.",
    },
    {
      num: "02",
      title: "Custom System Build",
      desc: "We build your {SYSTEM_NAME} around your market, services, and growth goals. No templates. A system designed to win in your specific area.",
    },
    {
      num: "03",
      title: "Launch + Monthly Growth",
      desc: "Your system goes live. Leads start coming in. We optimize every month — more keywords, more reviews, more visibility — while you focus on roofing.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-brand-navy-light relative">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-gold mb-4">How It Works</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight">
            From Audit to Booked Jobs<br />
            <span className="text-brand-gold">in Three Steps</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.num} className="text-center">
              <div className="mx-auto mb-6 h-16 w-16 rounded-2xl bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center">
                <span className="text-2xl font-black text-brand-gold">{step.num}</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{step.desc.replace("{SYSTEM_NAME}", SYSTEM_NAME)}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a href="/audit">
            <Button size="lg" className="bg-brand-gold text-brand-navy font-extrabold px-8 py-6 hover:bg-brand-gold-light">
              Start With Step 1 — It's Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─────────── WHO IT'S FOR ─────────── */
function WhoItsForSection() {
  const forItems = [
    "Roofing companies doing $500K–$3M+ in annual revenue",
    "Owners who want a predictable pipeline — not random referrals",
    "Companies ready to stop renting leads and start owning them",
    "Roofers who can handle 20+ more leads per month",
    "Businesses that want a system that pays for itself within 60 days",
  ];
  const notForItems = [
    "Looking for the cheapest website on the internet",
    "Not willing to invest in a system that generates real ROI",
    "Can't handle more work right now",
    "Happy relying on word-of-mouth alone",
  ];

  return (
    <section className="py-20 md:py-28 bg-brand-navy relative">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-gold mb-4">Fit Check</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight">
            The {SYSTEM_NAME} Is Built<br />
            <span className="text-brand-gold">for Serious Roofing Companies.</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          {/* For */}
          <div className="rounded-xl border border-brand-green/20 bg-brand-green/[0.03] p-8">
            <h3 className="text-lg font-bold text-brand-green mb-6 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5" /> This Is For You If…
            </h3>
            <ul className="space-y-4">
              {forItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/70">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 text-brand-green shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {/* Not for */}
          <div className="rounded-xl border border-brand-red/20 bg-brand-red/[0.03] p-8">
            <h3 className="text-lg font-bold text-brand-red mb-6 flex items-center gap-2">
              <X className="h-5 w-5" /> Not the Right Fit If You're…
            </h3>
            <ul className="space-y-4">
              {notForItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/70">
                  <X className="h-4 w-4 mt-0.5 text-brand-red/70 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────── PRICING ─────────── */
function PricingSection() {
  const tiers = [
    {
      name: "Starter",
      price: "$1,500",
      setup: "$3,000 setup",
      who: "For roofers who need to start generating consistent leads from Google.",
      outcome: "Build a real online presence and start getting inbound calls instead of chasing referrals.",
      features: [
        "Conversion-focused 5-page website",
        "Google Business Profile optimization",
        "Monthly SEO — 10 target keywords",
        "Automated review request system",
        "Call tracking on every lead",
        "Monthly performance report",
      ],
      cta: "Get My Lead Plan",
      featured: false,
    },
    {
      name: "Growth",
      price: "$2,500",
      setup: "$5,000 setup",
      who: "For companies ready to generate 20–40+ qualified leads per month and dominate their local market.",
      outcome: "Replace HomeAdvisor/Angi spend with owned lead flow. Multiple job bookings every week.",
      features: [
        "Everything in Starter, plus:",
        "Storm damage landing pages",
        "10 service area city pages",
        "Google Ads management",
        "Lead scoring & priority alerts",
        "Bi-weekly optimization calls",
        "Competitor monitoring",
      ],
      cta: "Get My Lead Plan",
      featured: true,
    },
    {
      name: "Domination",
      price: "$4,000",
      setup: "$7,500 setup",
      who: "For companies that want to own every search in their entire service area.",
      outcome: "Full market control. Your name shows up everywhere a homeowner looks — search, maps, ads, reviews.",
      features: [
        "Everything in Growth, plus:",
        "20+ service area pages",
        "4 blog posts/month",
        "AI review response system",
        "Full reputation management",
        "Priority support",
        "AI instant quote widget",
        "Storm damage auto-activation",
      ],
      cta: "Get My Lead Plan",
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 md:py-28 bg-brand-navy-light relative">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-gold mb-4">Pricing</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight">
            Stop Renting Leads.<br />
            <span className="text-brand-gold">Own Your Pipeline.</span>
          </h2>
          <p className="mt-6 text-lg text-white/50 max-w-xl mx-auto">
            The average roofer spends $1,000–$3,000/month on HomeAdvisor, Angi, and Thumbtack — sharing every lead with 3–5 competitors. 
            Put that same spend into a system you own. Every lead goes exclusively to you, and the asset gets more valuable every month.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-8 flex flex-col ${
                tier.featured
                  ? "border-2 border-brand-gold bg-brand-gold/[0.05] relative"
                  : "border border-white/[0.06] bg-white/[0.02]"
              }`}
            >
              {tier.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-brand-gold text-brand-navy text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-bold text-white">{tier.name}</h3>
              <div className="mt-4">
                <span className="text-4xl font-black text-white">{tier.price}</span>
                <span className="text-white/40 text-sm">/month</span>
              </div>
              <p className="text-xs text-white/30 mt-1">{tier.setup}</p>

              {/* Who it's for */}
              <p className="mt-4 text-sm text-white/60 font-medium">{tier.who}</p>

              {/* Outcome */}
              <div className="mt-4 rounded-lg bg-brand-gold/[0.06] border border-brand-gold/10 p-3">
                <p className="text-xs font-bold text-brand-gold uppercase tracking-wider mb-1">Expected Outcome</p>
                <p className="text-sm text-white/60">{tier.outcome}</p>
              </div>

              <ul className="mt-6 space-y-3 flex-1">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-white/70">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-brand-gold shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>

              <a href="/audit" className="mt-8 block">
                <Button
                  className={`w-full font-bold py-5 ${
                    tier.featured
                      ? "bg-brand-gold text-brand-navy hover:bg-brand-gold-light"
                      : "bg-white/10 text-white hover:bg-white/15"
                  }`}
                >
                  {tier.cta} →
                </Button>
              </a>
            </div>
          ))}
        </div>

        {/* Cost comparison */}
        <div className="mt-14 max-w-3xl mx-auto">
          <div className="rounded-xl border border-brand-gold/20 bg-brand-gold/[0.03] overflow-hidden">
            <div className="p-6 md:p-8">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-gold mb-4 flex items-center gap-2">
                <DollarSign className="h-4 w-4" /> Cost Comparison: What You're Spending Now vs. This System
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                {/* Current spend */}
                <div className="rounded-lg bg-brand-red/[0.05] border border-brand-red/10 p-5">
                  <p className="text-sm font-bold text-brand-red mb-3">Typical Lead Platform Spend</p>
                  <ul className="space-y-2 text-sm text-white/60">
                    <li className="flex justify-between"><span>HomeAdvisor/Angi</span><span className="text-white/80">$1,000–$3,000/mo</span></li>
                    <li className="flex justify-between"><span>Shared with</span><span className="text-white/80">3–5 competitors</span></li>
                    <li className="flex justify-between"><span>Lead quality</span><span className="text-white/80">Low / unqualified</span></li>
                    <li className="flex justify-between"><span>Equity built</span><span className="text-brand-red">$0</span></li>
                  </ul>
                </div>
                {/* This system */}
                <div className="rounded-lg bg-brand-green/[0.05] border border-brand-green/10 p-5">
                  <p className="text-sm font-bold text-brand-green mb-3">{SYSTEM_NAME}</p>
                  <ul className="space-y-2 text-sm text-white/60">
                    <li className="flex justify-between"><span>Monthly investment</span><span className="text-white/80">$1,500–$4,000/mo</span></li>
                    <li className="flex justify-between"><span>Shared with</span><span className="text-white/80">No one — exclusive</span></li>
                    <li className="flex justify-between"><span>Lead quality</span><span className="text-white/80">High / pre-qualified</span></li>
                    <li className="flex justify-between"><span>Equity built</span><span className="text-brand-green">Compounds monthly</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ROI math */}
        <div className="mt-6 max-w-3xl mx-auto text-center rounded-xl border border-white/[0.06] bg-white/[0.02] p-6">
          <p className="text-white/70 text-sm leading-relaxed">
            <strong className="text-white">The math:</strong> Average roofing job = <strong className="text-white">$8,500</strong>. 
            The Growth plan delivers <strong className="text-white">20+ leads/month</strong>. 
            At a conservative 20% close rate, that's <strong className="text-white">4 new jobs</strong> worth 
            <strong className="text-brand-gold"> $34,000/month</strong> in revenue. 
            Your investment: $2,500. <strong className="text-white">That's a 13x return.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────── FAQ ─────────── */
function FaqSection() {
  const faqs = [
    {
      q: "I already have a website. Why do I need this?",
      a: "Having a website and having a lead generation system are two different things. Most roofing websites don't rank, don't convert, and don't generate calls. The " + SYSTEM_NAME + " is built from the ground up to do all three.",
    },
    {
      q: "How long until I see leads?",
      a: "Google Business Profile improvements start showing within 2–4 weeks. Organic search leads typically begin within 60–90 days. If your plan includes Google Ads, paid leads can start within the first week. We set clear timelines upfront and report on progress monthly.",
    },
    {
      q: "I tried SEO before and it didn't work.",
      a: "Most SEO agencies do generic work. They don't specialize in roofing, they don't understand your market, and they can't measure results. We build every page and keyword strategy around how roofing customers actually search and buy — that's the difference.",
    },
    {
      q: "I'm in a small market. Will this work?",
      a: "Small-market roofers have the biggest opportunity. Less competition means faster rankings, cheaper ads, and easier Google Maps dominance. Some of the best results come from markets with 50K–200K population.",
    },
    {
      q: "How is this different from HomeAdvisor or Angi?",
      a: "Those platforms sell the same lead to 3–5 roofers and charge you regardless of quality. You never build equity. With the " + SYSTEM_NAME + ", every lead goes exclusively to you, and the system you're building gets more valuable every month — it's an asset, not an expense.",
    },
    {
      q: "Do you lock me into a long contract?",
      a: "We recommend a 6-month minimum because SEO compounds over time. But we don't hold anyone hostage. If the system isn't delivering by month 3, we'll have a direct conversation about what to fix.",
    },
    {
      q: "Why only one company per market?",
      a: "We can't put you at the top of Google while also working for your competitor across town. Exclusivity is how we guarantee we're working for you, not against you. Once a market is taken, it's taken.",
    },
    {
      q: "What do you need from me to get started?",
      a: "About 30 minutes for a kickoff call, access to your Google Business Profile, and photos of your work. We handle everything else — copy, design, technical build, optimization, and ongoing management.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-28 bg-brand-navy relative">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-gold mb-4">Questions</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight">
            Straight Answers. No Runaround.
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/[0.06] bg-white/[0.02] overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-bold text-white text-[15px] pr-4">{faq.q}</span>
                <ChevronDown
                  className={`h-5 w-5 text-brand-gold shrink-0 transition-transform duration-200 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === i && (
                <div className="px-5 pb-5">
                  <p className="text-sm text-white/50 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── FINAL CTA ─────────── */
function FinalCtaSection() {
  return (
    <section className="py-20 md:py-28 bg-brand-navy-light relative overflow-hidden">
      {/* Gold accent line */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-brand-gold to-transparent" />

      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-gold mb-6">
            Every Day Without This System Is Revenue You Don't Get Back
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight">
            Your Competitors Are Booking<br />
            Jobs From Google Right Now.<br />
            <span className="text-brand-gold">You Should Be Too.</span>
          </h2>
          <p className="mt-6 text-lg text-white/50 max-w-xl mx-auto">
            Request your free lead audit. We'll show you exactly where your leads are leaking, 
            what your competitors are doing that you're not, and what to fix first. 
            Takes 2 minutes. No obligation. No pitch. Just clarity.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <a href="/audit">
              <Button size="lg" className="bg-brand-gold text-brand-navy font-extrabold text-base px-8 py-6 hover:bg-brand-gold-light shadow-lg shadow-brand-gold/20 w-full sm:w-auto">
                Get My Roofing Lead Audit
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
            <a href={`tel:${COMPANY_PHONE.replace(/[^0-9]/g, "")}`}>
              <Button variant="outline" size="lg" className="border-white/20 text-white font-bold text-base px-8 py-6 hover:bg-white/5 w-full sm:w-auto">
                <Phone className="mr-2 h-5 w-5" />
                Call Now — {COMPANY_PHONE}
              </Button>
            </a>
          </div>
          <p className="mt-8 text-sm text-white/40 font-medium">
            We only work with one roofing company per market. Check if yours is still available.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────── FOOTER ─────────── */
function Footer() {
  return (
    <footer className="border-t border-white/5 bg-brand-navy py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-md bg-brand-gold flex items-center justify-center">
              <TrendingUp className="h-3.5 w-3.5 text-brand-navy" />
            </div>
            <span className="font-bold text-white text-sm">
              High Ridge <span className="text-brand-gold">Web Design</span>
            </span>
          </div>
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} High Ridge Web Design · Sylva, NC · {COMPANY_PHONE}
          </p>
          <div className="flex items-center gap-6 text-xs text-white/30">
            <a href="#" className="hover:text-white/50 transition">Privacy</a>
            <a href="#" className="hover:text-white/50 transition">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
