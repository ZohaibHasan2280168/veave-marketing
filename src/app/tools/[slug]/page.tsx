import { notFound } from "next/navigation";
import { ChevronRight, ArrowLeft, Clock, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FREE_TOOLS } from "@/data/veaveData";

export function generateStaticParams() {
  return FREE_TOOLS.map((t) => ({ slug: t.slug }));
}

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = FREE_TOOLS.find((t) => t.slug === slug);

  if (!tool) {
    notFound();
  }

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
              <a href="/tools" className="hover:text-white transition-colors">
                Free Tools (Upcoming)
              </a>
              <ChevronRight className="size-3.5" />
              <span className="text-white">{tool.title}</span>
            </div>

            <div className="max-w-3xl flex flex-col items-start gap-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0e6bfd]/20 border border-[#0e6bfd]/30 px-3.5 py-1 font-mono text-xs text-[#9cc4ff]">
                <Clock className="size-3.5" />
                <span>Upcoming Feature · {tool.category}</span>
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
                {tool.title}
              </h1>

              <p className="text-base sm:text-lg text-[#c6d6e1] leading-relaxed">
                {tool.description}
              </p>
            </div>
          </div>
        </section>

        {/* Upcoming Tool Specification Preview */}
        <section className="py-16 px-4 sm:px-6 bg-[#f4f7fa] border-b border-[#e2e9ef]">
          <div className="mx-auto w-full max-w-4xl rounded-2xl border border-[#e2e9ef] bg-white p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e2e9ef] pb-4">
              <div>
                <span className="font-mono text-xs text-[#0e6bfd]">Planned tool specification</span>
                <h2 className="text-xl font-semibold text-[#132938] mt-0.5">
                  This standalone calculator is currently in development
                </h2>
              </div>
              <span className="rounded-full bg-[#eef5ff] border border-[#bfdbfe] px-3 py-1 font-mono text-xs font-medium text-[#0e6bfd]">
                Coming Soon
              </span>
            </div>

            <p className="text-sm text-[#556d7d] leading-relaxed">
              We haven&apos;t launched the public standalone version of{" "}
              <strong className="text-[#132938]">{tool.title}</strong> yet. Here are the planned
              parameters and formula model it will include upon release:
            </p>

            <div className="rounded-xl bg-[#f4f7fa] border border-[#e2e9ef] p-4 font-mono text-xs text-[#132938]">
              Formula model: {tool.formulaDescription}
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#132938]">Planned input variables:</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {tool.inputs.map((inp) => (
                  <div
                    key={inp.name}
                    className="rounded-lg border border-[#e2e9ef] bg-[#f8fafc] px-3.5 py-2.5 flex items-center justify-between text-xs"
                  >
                    <span className="text-[#132938] font-medium">{inp.label}</span>
                    <span className="font-mono text-[#556d7d]">{inp.unit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#e2e9ef] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#556d7d]">
                Want early access or need custom quoting in your workspace today?
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="/signup"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0e6bfd] hover:bg-[#0b5ad9] px-5 text-xs font-medium text-white transition-colors"
                >
                  <span>Start 14-day free trial</span>
                  <ArrowRight className="size-3.5" />
                </a>
                <a
                  href="/contact"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#d5dfe7] bg-white hover:bg-[#f4f7fa] px-4 text-xs font-medium text-[#132938] transition-colors"
                >
                  <span>Contact info@systemic.pk</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Back Link */}
        <section className="py-8 px-4 sm:px-6 bg-white border-b border-[#e2e9ef]">
          <div className="mx-auto w-full max-w-7xl flex items-center justify-between text-xs font-semibold">
            <a
              href="/tools"
              className="inline-flex items-center gap-1.5 text-[#556d7d] hover:text-[#0e6bfd] transition-colors"
            >
              <ArrowLeft className="size-3.5" />
              <span>Back to all upcoming free tools</span>
            </a>
            <a href="/signup" className="text-[#0e6bfd] hover:underline">
              Launch your Veave workspace trial &rarr;
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
