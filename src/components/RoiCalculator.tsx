import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { ArrowRight, DollarSign, TrendingUp, Users } from "lucide-react";
export function RoiCalculator() {
  const [avgJobValue, setAvgJobValue] = useState(8500);
  const [leadsPerMonth, setLeadsPerMonth] = useState(20);
  const [closeRate, setCloseRate] = useState(20);

  const jobsPerMonth = Math.round((leadsPerMonth * closeRate) / 100);
  const monthlyRevenue = jobsPerMonth * avgJobValue;
  const annualRevenue = monthlyRevenue * 12;

  return (
    <section className="py-20 md:py-28 bg-brand-navy-light relative noise-overlay">
      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-gold mb-4">Run Your Numbers</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight">
            What Would 20 More Leads Per Month<br />
            <span className="text-brand-gold">Do for Your Roofing Business?</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto rounded-2xl border border-brand-gold/20 bg-brand-navy/80 overflow-hidden">
          <div className="grid md:grid-cols-2">
            {/* Sliders */}
            <div className="p-8 md:p-10 space-y-8 border-b md:border-b-0 md:border-r border-brand-gold/10">
              {/* Average Job Value */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <label className="text-sm font-bold text-white/70">Average Job Value</label>
                  <span className="text-lg font-black text-brand-gold">${avgJobValue.toLocaleString()}</span>
                </div>
                <Slider
                  value={[avgJobValue]}
                  onValueChange={(v) => setAvgJobValue(v[0])}
                  min={3000}
                  max={25000}
                  step={500}
                  className="[&_[role=slider]]:bg-brand-gold [&_[role=slider]]:border-brand-gold [&_.relative>.absolute]:bg-brand-gold"
                />
                <div className="flex justify-between mt-2 text-xs text-white/30">
                  <span>$3,000</span>
                  <span>$25,000</span>
                </div>
              </div>

              {/* Leads Per Month */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <label className="text-sm font-bold text-white/70">New Leads Per Month</label>
                  <span className="text-lg font-black text-brand-gold">{leadsPerMonth}</span>
                </div>
                <Slider
                  value={[leadsPerMonth]}
                  onValueChange={(v) => setLeadsPerMonth(v[0])}
                  min={5}
                  max={60}
                  step={1}
                  className="[&_[role=slider]]:bg-brand-gold [&_[role=slider]]:border-brand-gold [&_.relative>.absolute]:bg-brand-gold"
                />
                <div className="flex justify-between mt-2 text-xs text-white/30">
                  <span>5 leads</span>
                  <span>60 leads</span>
                </div>
              </div>

              {/* Close Rate */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <label className="text-sm font-bold text-white/70">Close Rate</label>
                  <span className="text-lg font-black text-brand-gold">{closeRate}%</span>
                </div>
                <Slider
                  value={[closeRate]}
                  onValueChange={(v) => setCloseRate(v[0])}
                  min={5}
                  max={50}
                  step={1}
                  className="[&_[role=slider]]:bg-brand-gold [&_[role=slider]]:border-brand-gold [&_.relative>.absolute]:bg-brand-gold"
                />
                <div className="flex justify-between mt-2 text-xs text-white/30">
                  <span>5%</span>
                  <span>50%</span>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/40 mb-8">Your Projected Revenue</p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-brand-gold/10 flex items-center justify-center shrink-0">
                    <Users className="h-6 w-6 text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-white/40">New Jobs Per Month</p>
                    <p className="text-2xl font-black text-white">{jobsPerMonth}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-brand-gold/10 flex items-center justify-center shrink-0">
                    <DollarSign className="h-6 w-6 text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-white/40">Monthly Revenue</p>
                    <p className="text-2xl font-black text-brand-gold">${monthlyRevenue.toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-brand-green/10 flex items-center justify-center shrink-0">
                    <TrendingUp className="h-6 w-6 text-brand-green" />
                  </div>
                  <div>
                    <p className="text-sm text-white/40">Annual Revenue</p>
                    <p className="text-3xl font-black text-brand-green">${annualRevenue.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <a href="/audit" className="mt-10 block">
                <Button className="w-full bg-brand-gold text-brand-navy font-extrabold py-5 hover:bg-brand-gold-light shadow-lg shadow-brand-gold/20">
                  See What's Costing You Jobs
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
              <p className="mt-3 text-xs text-white/30 text-center">Free audit — see how close you are to these numbers.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
