import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  PRIVACY_POLICY_LAST_UPDATED,
  PRIVACY_POLICY_SECTIONS,
} from "@/lib/legalContent";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7fa] text-[#0e2230]">
      <Navbar />
      <main className="flex-1 py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-[#d5dfe7] p-8 sm:p-10 shadow-xs space-y-8">
          <div className="border-b border-[#e4ecf1] pb-6">
            <span className="inline-flex rounded-full bg-[#e8f2ff] px-3 py-1 font-mono text-xs text-[#0e6bfd]">
              VEAVE LEGAL · PRIVACY POLICY
            </span>
            <h1 className="text-3xl font-semibold tracking-tight text-[#0e2230] mt-3">
              Privacy Policy
            </h1>
            <p className="text-xs font-mono text-[#647b8c] mt-1">
              Last Updated: {PRIVACY_POLICY_LAST_UPDATED}
            </p>
          </div>

          <div className="space-y-6">
            {PRIVACY_POLICY_SECTIONS.map((sec) => (
              <section key={sec.title} className="space-y-2.5">
                <h2 className="text-lg font-semibold text-[#0e6bfd]">{sec.title}</h2>
                {sec.content && (
                  <p className="text-sm text-[#3b5263] leading-relaxed">{sec.content}</p>
                )}
                {sec.bullets && (
                  <ul className="space-y-2 pl-4">
                    {sec.bullets.map((b) => (
                      <li
                        key={b}
                        className="text-sm text-[#3b5263] leading-relaxed flex items-start gap-2.5"
                      >
                        <span className="text-[#0e6bfd] font-bold">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="pt-6 border-t border-[#e4ecf1] flex flex-wrap items-center justify-between gap-3 text-xs text-[#647b8c]">
            <span>Questions? Email support@systemic.pk or info@systemic.pk</span>
            <div className="flex items-center gap-4">
              <a href="/terms" className="text-[#0e6bfd] font-medium hover:underline">
                Terms of Service
              </a>
              <a href="/signup" className="text-[#0e6bfd] font-medium hover:underline">
                Back to Free Trial Signup
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
