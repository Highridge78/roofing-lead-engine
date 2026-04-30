import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { COMPANY_PHONE } from "@/lib/constants";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Globe,
  DollarSign,
  Wrench,
  User,
  TrendingUp,
  Shield,
  Clock,
  Loader2,
  CalendarCheck,
  Search,
  BarChart3,
} from "lucide-react";

const REVENUE_OPTIONS = [
  "Under $500K",
  "$500K–$1M",
  "$1M–$3M",
  "$3M+",
];

const SPEND_OPTIONS = [
  "Under $500/month",
  "$500–$2,000",
  "$2,000–$5,000",
  "$5,000+",
];

const SERVICE_OPTIONS = [
  "Residential Roofing",
  "Commercial Roofing",
  "Storm/Insurance Restoration",
  "Roof Repairs",
  "New Construction",
  "Gutters & Siding",
];

export function AuditPage() {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Form state
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [annualRevenue, setAnnualRevenue] = useState("");
  const [monthlySpend, setMonthlySpend] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [challenge, setChallenge] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const submitAudit = useMutation(api.leads.submitAudit);

  const totalSteps = 4;

  const toggleService = (service: string) => {
    setServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const canAdvance = () => {
    switch (step) {
      case 1:
        return websiteUrl.length > 3 && companyName.length > 1;
      case 2:
        return annualRevenue !== "";
      case 3:
        return services.length > 0;
      case 4:
        return name.length > 1 && email.includes("@") && phone.length > 6;
      default:
        return false;
    }
  };

  const handleSubmit = async () => {
    if (!canAdvance()) return;
    setSubmitting(true);
    try {
      await submitAudit({
        name,
        email,
        phone,
        companyName,
        websiteUrl,
        annualRevenue: annualRevenue || undefined,
        monthlyMarketingSpend: monthlySpend || undefined,
        primaryServices: services.length > 0 ? services : undefined,
        biggestChallenge: challenge || undefined,
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return <ThankYouView name={name} />;
  }

  return (
    <div className="min-h-screen bg-brand-navy flex flex-col">
      {/* Mini nav */}
      <nav className="border-b border-white/5 bg-brand-navy/95 backdrop-blur-md">
        <div className="container flex items-center justify-between h-14">
          <a href="/" className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-md bg-brand-gold flex items-center justify-center">
              <TrendingUp className="h-3.5 w-3.5 text-brand-navy" />
            </div>
            <span className="font-bold text-white text-sm">
              High Ridge <span className="text-brand-gold">Web Design</span>
            </span>
          </a>
          <a href={`tel:${COMPANY_PHONE.replace(/[^0-9]/g, "")}`} className="text-sm text-white/50 hover:text-white transition">
            {COMPANY_PHONE}
          </a>
        </div>
      </nav>

      <div className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-lg">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-white/40 uppercase tracking-wider">Step {step} of {totalSteps}</span>
              <span className="text-xs text-white/30">{Math.round((step / totalSteps) * 100)}% complete</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-brand-gold rounded-full transition-all duration-500"
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>
          </div>

          {/* Step content */}
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8">
            {step === 1 && (
              <StepContent
                icon={<Globe className="h-6 w-6 text-brand-gold" />}
                title="Let's find where your leads are leaking."
                subtitle="Enter your website and company name. We'll analyze your Google presence, SEO, reviews, and competitors."
              >
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Website URL</label>
                    <Input
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                      placeholder="www.yourcompany.com"
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/25 h-12"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Company Name</label>
                    <Input
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Your Roofing Company"
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/25 h-12"
                    />
                  </div>
                </div>
              </StepContent>
            )}

            {step === 2 && (
              <StepContent
                icon={<DollarSign className="h-6 w-6 text-brand-gold" />}
                title="Help us estimate your lead potential."
                subtitle="We use this to calculate how many leads you should be getting based on your market size and spend."
              >
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-3">Annual Revenue</label>
                    <div className="grid grid-cols-2 gap-3">
                      {REVENUE_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setAnnualRevenue(opt)}
                          className={`rounded-xl border p-4 text-sm font-bold text-left transition ${
                            annualRevenue === opt
                              ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                              : "border-white/10 text-white/50 hover:border-white/20 hover:bg-white/[0.03]"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    <p className="mt-2 text-xs text-white/30">Most clients we work with are in the $500K–$3M range.</p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-3">Monthly Marketing Spend</label>
                    <div className="grid grid-cols-2 gap-3">
                      {SPEND_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setMonthlySpend(opt)}
                          className={`rounded-xl border p-4 text-sm font-bold text-left transition ${
                            monthlySpend === opt
                              ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                              : "border-white/10 text-white/50 hover:border-white/20 hover:bg-white/[0.03]"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </StepContent>
            )}

            {step === 3 && (
              <StepContent
                icon={<Wrench className="h-6 w-6 text-brand-gold" />}
                title="Which services should we focus on?"
                subtitle="We tailor your audit around your highest-value services so the recommendations are specific, not generic."
              >
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-3">
                    {SERVICE_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => toggleService(opt)}
                        className={`rounded-xl border p-4 text-sm font-bold text-left transition flex items-center gap-2 ${
                          services.includes(opt)
                            ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                            : "border-white/10 text-white/50 hover:border-white/20 hover:bg-white/[0.03]"
                        }`}
                      >
                        {services.includes(opt) && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                        {opt}
                      </button>
                    ))}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">
                      Biggest Growth Challenge <span className="text-white/20">(optional)</span>
                    </label>
                    <textarea
                      value={challenge}
                      onChange={(e) => setChallenge(e.target.value)}
                      placeholder="e.g., 'I can't get enough leads from Google' or 'I'm getting outranked by newer companies'"
                      rows={3}
                      className="w-full rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/25 p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-gold/50"
                    />
                  </div>
                </div>
              </StepContent>
            )}

            {step === 4 && (
              <StepContent
                icon={<User className="h-6 w-6 text-brand-gold" />}
                title="Last step — where should we send your audit?"
                subtitle="We'll show you exactly where your leads are leaking and how to fix it."
              >
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Your Name</label>
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Smith"
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/25 h-12"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Email</label>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@yourcompany.com"
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/25 h-12"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Phone</label>
                    <Input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(828) 555-1234"
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/25 h-12"
                    />
                  </div>
                </div>
              </StepContent>
            )}

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between">
              {step > 1 ? (
                <button
                  onClick={() => setStep(step - 1)}
                  className="flex items-center gap-1.5 text-sm text-white/40 hover:text-white transition"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
              ) : (
                <div />
              )}

              {step < totalSteps ? (
                <Button
                  onClick={() => canAdvance() && setStep(step + 1)}
                  disabled={!canAdvance()}
                  className="bg-brand-gold text-brand-navy font-bold hover:bg-brand-gold-light disabled:opacity-30 disabled:cursor-not-allowed px-8"
                >
                  Continue <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={!canAdvance() || submitting}
                  className="bg-brand-gold text-brand-navy font-bold hover:bg-brand-gold-light disabled:opacity-30 px-8"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting…
                    </>
                  ) : (
                    <>
                      Get My Roofing Lead Audit <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>

          {/* Trust signals */}
          <div className="mt-6 flex flex-wrap justify-center gap-6 text-xs text-white/30">
            <span className="flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-brand-gold/50" /> No spam — ever</span>
            <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-brand-gold/50" /> Report in 48 hours</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-brand-gold/50" /> 100% free</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepContent({
  icon,
  title,
  subtitle,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-6">
        <div className="h-12 w-12 rounded-xl bg-brand-gold/10 flex items-center justify-center mb-4">
          {icon}
        </div>
        <h2 className="text-xl font-bold text-white">{title}</h2>
        <p className="mt-1 text-sm text-white/40">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

/* ─────────── THANK YOU VIEW — Rebuilt ─────────── */
function ThankYouView({ name }: { name: string }) {
  return (
    <div className="min-h-screen bg-brand-navy flex flex-col">
      <nav className="border-b border-white/5 bg-brand-navy/95 backdrop-blur-md">
        <div className="container flex items-center justify-between h-14">
          <a href="/" className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-md bg-brand-gold flex items-center justify-center">
              <TrendingUp className="h-3.5 w-3.5 text-brand-navy" />
            </div>
            <span className="font-bold text-white text-sm">
              High Ridge <span className="text-brand-gold">Web Design</span>
            </span>
          </a>
        </div>
      </nav>

      <div className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-lg text-center">
          <div className="mx-auto mb-8 h-20 w-20 rounded-full bg-brand-green/10 border border-brand-green/20 flex items-center justify-center">
            <CheckCircle2 className="h-10 w-10 text-brand-green" />
          </div>

          <h1 className="text-3xl md:text-4xl font-black text-white">
            Next Step: Review Your Audit<br />With Us, {name.split(" ")[0]}.
          </h1>
          <p className="mt-4 text-lg text-white/50 max-w-md mx-auto">
            Your audit is being prepared now. To get the most out of it, book a 15-minute strategy call 
            so we can walk through the findings together.
          </p>

          {/* What you'll get on the call */}
          <div className="mt-10 rounded-xl border border-brand-gold/20 bg-brand-gold/[0.03] p-6 max-w-sm mx-auto text-left">
            <p className="text-sm font-bold text-brand-gold mb-4 text-center">On the Call, You'll See:</p>
            <ul className="space-y-3">
              {[
                { icon: <Search className="h-4 w-4" />, text: "Exactly where your leads are leaking right now" },
                { icon: <BarChart3 className="h-4 w-4" />, text: "What your top competitors are doing that you're not" },
                { icon: <CheckCircle2 className="h-4 w-4" />, text: "Which fixes will have the biggest impact first" },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-3 text-sm text-white/60">
                  <span className="shrink-0 mt-0.5 text-brand-gold">{item.icon}</span>
                  {item.text}
                </li>
              ))}
            </ul>
          </div>

          {/* Primary CTA — book call */}
          <div className="mt-8 max-w-sm mx-auto">
            <a href={`tel:${COMPANY_PHONE.replace(/[^0-9]/g, "")}`}>
              <Button className="w-full bg-brand-gold text-brand-navy font-extrabold py-5 hover:bg-brand-gold-light shadow-lg shadow-brand-gold/20 text-base">
                <CalendarCheck className="mr-2 h-5 w-5" />
                Book My 15-Minute Strategy Call
              </Button>
            </a>
            <p className="mt-3 text-xs text-white/30">
              Or call directly: {COMPANY_PHONE}
            </p>
          </div>

          {/* Urgency / exclusivity */}
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-brand-gold/20 bg-brand-gold/[0.05] px-4 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gold animate-pulse" />
            <span className="text-xs font-bold text-brand-gold">We only work with one roofing company per market.</span>
          </div>

          {/* What happens next */}
          <div className="mt-10">
            <h3 className="text-sm font-bold text-white/40 uppercase tracking-wider mb-4">What Happens Next</h3>
            <div className="space-y-4 text-left max-w-sm mx-auto">
              {[
                { num: "1", text: "We analyze your website, Google presence, reviews, and top 3 competitors" },
                { num: "2", text: "You get a clear audit showing exactly what's broken and what to fix first" },
                { num: "3", text: "We walk through it on a call and build your custom lead plan" },
              ].map((item) => (
                <div key={item.num} className="flex items-start gap-3">
                  <span className="shrink-0 h-7 w-7 rounded-lg bg-brand-gold/10 flex items-center justify-center text-xs font-bold text-brand-gold">
                    {item.num}
                  </span>
                  <p className="text-sm text-white/50 pt-0.5">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <a href="/" className="inline-block mt-10 text-sm text-white/30 hover:text-white/50 transition">
            ← Back to home
          </a>
        </div>
      </div>
    </div>
  );
}
