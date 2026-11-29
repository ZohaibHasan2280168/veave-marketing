import {
  ChevronRight,
  ArrowRight,
  Calculator,
  Sliders,
  Scissors,
  Ruler,
  ShieldCheck,
  Gauge,
  Clock,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FREE_TOOLS } from "@/data/veaveData";

const toolIcons = [Scissors, Gauge, ShieldCheck, Sliders, Ruler, Calculator];

export default function ToolsIndexPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-[#0e2230] text-white pt-16 pb-16 border-b border-white/10 relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" aria-hidden="true" />
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 relative">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#8ba5b8] mb-4">
              <a href="/" className="hover:text-white transition-colors">
                Home
              </a>
              <ChevronRight className="size-3.5" />
              <span className="text-white">Free Tools (Upcoming)</span>
            </div>

            <div className="max-w-3xl flex flex-col items-start gap-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0e6bfd]/40 bg-[#0e6bfd]/15 px-3.5 py-1 font-mono text-xs text-[#9cc4ff]">
                <Clock className="size-3.5 stroke-[1.5]" />
                <span>Upcoming Feature · Currently in development</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
                Free production &amp; commercial calculators (Coming soon)
              </h1>

              <p className="text-base sm:text-lg text-[#c6d6e1] leading-relaxed">
                We are building a suite of free standalone calculators for material consumption,
                production cycle costing, AQL 2.5 sampling, line balancing, and quote margin
                planning. While standalone public tools are upcoming, you can already use the
                Category Price Estimator inside your Veave workspace today.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="/signup"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0e6bfd] hover:bg-[#0b5ad9] px-5 text-sm font-medium text-white transition-colors"
                >
                  <span>Start 14-day workspace trial</span>
                  <ArrowRight className="size-4 stroke-[1.5]" />
                </a>
                <a
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 px-5 text-sm font-medium text-white transition-colors"
                >
                  <span>Request a custom calculator</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming Tools Roadmap Grid */}
        <section className="py-16 lg:py-20 px-4 sm:px-6 bg-[#f4f7fa]">
          <div className="mx-auto w-full max-w-7xl space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#e2e9ef] pb-5">
              <div>
                <div className="font-mono text-xs text-[#0e6bfd]">Public utility roadmap</div>
                <h2 className="text-2xl font-semibold text-[#132938] mt-1">
                  6 free calculators scheduled for public release
                </h2>
              </div>
              <span className="font-mono text-xs text-[#556d7d]">
                Status: Upcoming release · Embedded estimator live in workspaces
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FREE_TOOLS.map((tool, idx) => {
                const IconComponent = toolIcons[idx % toolIcons.length];
                return (
                  <a
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-[#e2e9ef] bg-white p-6 sm:p-7 hover:border-[#0e6bfd]/40 transition-all duration-200"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex size-11 items-center justify-center rounded-xl bg-[#f4f7fa] border border-[#e2e9ef] text-[#132938]">
                          <IconComponent className="size-5 stroke-[1.5]" />
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef5ff] border border-[#bfdbfe] px-2.5 py-1 font-mono text-[10px] font-medium text-[#0e6bfd]">
                          <Clock className="size-3" />
                          Upcoming
                        </span>
                      </div>

                      <div className="space-y-1">
                        <span className="font-mono text-[11px] text-[#556d7d]">
                          {tool.category}
                        </span>
                        <h3 className="text-lg font-semibold text-[#132938] group-hover:text-[#0e6bfd] transition-colors leading-snug">
                          {tool.title}
                        </h3>
                      </div>

                      <p className="text-xs sm:text-[13px] text-[#556d7d] leading-relaxed">
                        {tool.tagline}
                      </p>
                    </div>

                    <div className="pt-4 mt-6 border-t border-[#edf2f7] flex items-center justify-between text-xs font-medium text-[#556d7d] group-hover:text-[#0e6bfd]">
                      <span>View planned specification</span>
                      <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 sm:px-6 bg-[#0e2230] text-white">
          <div className="mx-auto w-full max-w-4xl text-center flex flex-col items-center gap-5">
            <h2 className="text-2xl sm:text-3xl font-semibold">
              Need automated price estimation on your storefront right now?
            </h2>
            <p className="text-sm text-[#c6d6e1] max-w-xl leading-relaxed">
              The Storefront Category Price Estimator and CRM Deal Desk are live today inside every
              Veave workspace. Start your 14-day free trial or email{" "}
              <a href="mailto:info@systemic.pk" className="text-[#9cc4ff] underline">
                info@systemic.pk
              </a>
              .
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="/signup"
                className="rounded-lg bg-[#0e6bfd] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0b5ad9] transition-colors"
              >
                Start 14-day free trial
              </a>
              <a
                href="/login"
                className="rounded-lg border border-white/20 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                Log in to workspace
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
