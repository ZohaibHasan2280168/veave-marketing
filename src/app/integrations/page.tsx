import { CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { INTEGRATION_CATEGORIES } from "@/data/veaveData";

export default function IntegrationsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-[#0e2230] text-white pt-20 pb-20 border-b border-white/10 relative overflow-hidden">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 relative text-center flex flex-col items-center gap-4">
            <span className="font-mono text-xs text-[#9cc4ff]">
              Connected platform capabilities
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] text-white leading-[1.12] max-w-3xl">
              Built-in calendar sync, Private Document Vault &amp; subscription billing
            </h1>

            <p className="text-base text-[#c6d6e1] leading-relaxed max-w-2xl">
              Veave connects calendar &amp; video meetings, verified customer reviews, encrypted
              Private Document Vault storage, two-step account security, and automated subscription
              billing into one platform.
            </p>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-20 px-4 sm:px-6 bg-[#f3f6f8]">
          <div className="mx-auto w-full max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {INTEGRATION_CATEGORIES.map((cat, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#e3eaef] bg-white p-7 shadow-sm flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0e6bfd]">
                      Capability 0{idx + 1}
                    </span>
                    <h2 className="text-xl font-bold text-[#16303f]">{cat.name}</h2>
                    <p className="text-xs sm:text-[13px] text-[#587080] leading-relaxed">
                      {cat.description}
                    </p>

                    <div className="pt-4 border-t border-[#e3eaef] space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#16303f] block mb-2">
                        Included capabilities:
                      </span>
                      {cat.partners.map((p, pIdx) => (
                        <div key={pIdx} className="flex items-center gap-2 text-xs font-semibold text-[#16303f]">
                          <CheckCircle2 className="size-3.5 text-[#257a55]" />
                          <span>{p}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#e3eaef] text-xs font-semibold text-[#0e6bfd]">
                    Included in Every Workspace
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 sm:px-6 bg-[#0e2230] text-white">
          <div className="mx-auto w-full max-w-4xl text-center flex flex-col items-center gap-6">
            <h2 className="text-2xl sm:text-3xl font-semibold">
              Need help migrating your existing records?
            </h2>
            <p className="text-sm text-[#c6d6e1] max-w-xl">
              Start your 14-day free trial online or email{" "}
              <a href="mailto:info@systemic.pk" className="text-[#9cc4ff] underline">
                info@systemic.pk
              </a>{" "}
              for onboarding assistance.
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
