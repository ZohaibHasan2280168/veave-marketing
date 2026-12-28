"use client";

import { useState, useEffect } from "react";
import { Mail, Check, ArrowRight, Clock, ShieldCheck, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  GLOBAL_COUNTRIES,
  detectCountryFromPhone,
  detectBrowserCountryAndLocation,
  getCountryByCode,
} from "@/lib/globalCountries";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [countryCode, setCountryCode] = useState("PK");
  const [autoRecognizedCountry, setAutoRecognizedCountry] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    email: "",
    phone: "+92 ",
    topic: "onboarding",
    message: "",
  });

  useEffect(() => {
    let mounted = true;
    detectBrowserCountryAndLocation().then(({ country }) => {
      if (!mounted) return;
      setCountryCode(country.code);
      setFormData((prev) => ({
        ...prev,
        phone: prev.phone.trim() === "+92" || !prev.phone.trim() ? `${country.dialCode} ` : prev.phone,
      }));
    });
    return () => {
      mounted = false;
    };
  }, []);

  const handlePhoneChange = (raw: string) => {
    setFormData((prev) => ({ ...prev, phone: raw }));
    const detected = detectCountryFromPhone(raw);
    if (detected && detected.code !== countryCode) {
      setCountryCode(detected.code);
      setAutoRecognizedCountry(detected.name);
    }
  };

  const handleCountrySelect = (newCode: string) => {
    setCountryCode(newCode);
    const country = getCountryByCode(newCode);
    setAutoRecognizedCountry("");
    setFormData((prev) => {
      const stripped = prev.phone.replace(/^\+\d+\s*/, "");
      return { ...prev, phone: `${country.dialCode} ${stripped}` };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-[#0e2230] text-white py-16 border-b border-white/[0.08]">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 text-center flex flex-col items-center gap-3">
            <span className="font-mono text-xs text-[#9cc4ff]">Support, general &amp; co-founder contact</span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] text-white leading-[1.12] max-w-3xl">
              Contact the Veave team at Systemic
            </h1>

            <p className="text-base text-[#c6d6e1] leading-relaxed max-w-2xl">
              Need help migrating existing CRM records, connecting a custom domain, or setting up a
              multi-location Enterprise plan? Reach out directly to our support team or co-founders.
            </p>
          </div>
        </section>

        {/* Contact Form & Direct Emails */}
        <section className="py-16 px-4 sm:px-6 bg-[#f4f7fa]">
          <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 rounded-2xl border border-[#e2e9ef] bg-white p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-center text-center gap-4 py-10">
                  <div className="size-12 rounded-xl bg-[#e4f3ea] text-[#16a34a] flex items-center justify-center">
                    <Check className="size-6 stroke-[1.5]" />
                  </div>
                  <h2 className="text-xl font-semibold text-[#132938]">Message received</h2>
                  <p className="text-sm text-[#556d7d] max-w-md leading-relaxed">
                    Thank you, {formData.name}. Our team at Systemic will reply to{" "}
                    <strong className="text-[#132938]">{formData.email}</strong> shortly.
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <a
                      href="/signup"
                      className="rounded-lg bg-[#0e6bfd] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#0b5ad9] transition-colors"
                    >
                      Start 14-day free trial
                    </a>
                    <a
                      href="/"
                      className="rounded-lg border border-[#d5dfe7] px-5 py-2.5 text-xs font-medium text-[#132938] hover:bg-[#f4f7fa] transition-colors"
                    >
                      Return home
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="border-b border-[#e2e9ef] pb-4">
                    <h2 className="text-lg font-semibold text-[#132938]">Send a message</h2>
                    <p className="text-xs text-[#556d7d] mt-1">
                      Want to start using Veave right away? Provision your workspace online in
                      minutes via{" "}
                      <a href="/signup" className="text-[#0e6bfd] hover:underline font-medium">
                        self-serve onboarding
                      </a>
                      .
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-medium text-[#132938]">Full name *</label>
                      <input
                        required
                        type="text"
                        placeholder="Tariq Mahmood"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="h-10 rounded-lg border border-[#e2e9ef] bg-[#f8fafc] px-3.5 text-sm text-[#132938] focus:border-[#0e6bfd] focus:bg-white focus:outline-hidden"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-medium text-[#132938]">Company name *</label>
                      <input
                        required
                        type="text"
                        placeholder="Crescent Mills Ltd."
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        className="h-10 rounded-lg border border-[#e2e9ef] bg-[#f8fafc] px-3.5 text-sm text-[#132938] focus:border-[#0e6bfd] focus:bg-white focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-medium text-[#132938]">Work email *</label>
                      <input
                        required
                        type="email"
                        placeholder="ops@crescentmills.pk"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="h-10 rounded-lg border border-[#e2e9ef] bg-[#f8fafc] px-3.5 text-sm text-[#132938] focus:border-[#0e6bfd] focus:bg-white focus:outline-hidden"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-medium text-[#132938]">Phone / WhatsApp</label>
                        {autoRecognizedCountry && (
                          <span className="font-mono text-[10px] text-[#16a34a]">
                            Auto-recognized: {autoRecognizedCountry}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center h-10 rounded-lg border border-[#e2e9ef] bg-[#f8fafc] focus-within:border-[#0e6bfd] focus-within:bg-white overflow-hidden">
                        <select
                          aria-label="Phone country code"
                          value={countryCode}
                          onChange={(e) => handleCountrySelect(e.target.value)}
                          className="h-full border-r border-[#e2e9ef] bg-transparent px-2 text-xs font-mono text-[#132938] focus:outline-hidden cursor-pointer"
                        >
                          {GLOBAL_COUNTRIES.map((c) => (
                            <option key={c.code} value={c.code}>
                              {c.code} ({c.dialCode})
                            </option>
                          ))}
                        </select>
                        <input
                          type="tel"
                          placeholder="+92 300 1234567"
                          value={formData.phone}
                          onChange={(e) => handlePhoneChange(e.target.value)}
                          className="w-full h-full bg-transparent px-3 text-sm text-[#132938] focus:outline-hidden"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-[#132938]">Topic</label>
                    <select
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="h-10 rounded-lg border border-[#e2e9ef] bg-[#f8fafc] px-3.5 text-sm text-[#132938] focus:border-[#0e6bfd] focus:bg-white focus:outline-hidden"
                    >
                      <option value="onboarding">Self-serve onboarding &amp; 14-day trial</option>
                      <option value="migration">CRM, customer &amp; order data migration</option>
                      <option value="enterprise">Enterprise plan, custom domain &amp; SLA</option>
                      <option value="billing">Subscription billing &amp; tax invoices</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-[#132938]">Message *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="How can we help your team?"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="rounded-lg border border-[#e2e9ef] bg-[#f8fafc] p-3.5 text-sm text-[#132938] focus:border-[#0e6bfd] focus:bg-white focus:outline-hidden resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0e6bfd] px-6 text-sm font-medium text-white hover:bg-[#0b5ad9] transition-colors cursor-pointer"
                  >
                    <span>Send message</span>
                    <ArrowRight className="size-4 stroke-[1.5]" />
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5">
              {/* Official Contact & Co-Founder Emails Card */}
              <div className="rounded-2xl border border-[#e2e9ef] bg-white p-6 flex flex-col gap-4">
                <h3 className="text-base font-semibold text-[#132938] border-b border-[#e2e9ef] pb-3">
                  Direct email channels
                </h3>

                <div className="space-y-3.5 text-xs text-[#556d7d]">
                  <div className="flex items-start gap-3">
                    <Mail className="size-4 stroke-[1.5] text-[#0e6bfd] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[#132938] block">
                        General &amp; Commercial Inquiries
                      </span>
                      <div className="flex flex-wrap items-center gap-2 mt-0.5 font-mono">
                        <a href="mailto:info@systemic.pk" className="text-[#0e6bfd] hover:underline">
                          info@systemic.pk
                        </a>
                        <span>·</span>
                        <a href="mailto:contact@systemic.pk" className="text-[#0e6bfd] hover:underline">
                          contact@systemic.pk
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldCheck className="size-4 stroke-[1.5] text-[#0e6bfd] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[#132938] block">
                        Customer &amp; Technical Support
                      </span>
                      <a
                        href="mailto:support@systemic.pk"
                        className="font-mono text-[#0e6bfd] hover:underline mt-0.5 inline-block"
                      >
                        support@systemic.pk
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-2 border-t border-[#edf2f7]">
                    <Users className="size-4 stroke-[1.5] text-[#0e6bfd] shrink-0 mt-0.5" />
                    <div className="space-y-1.5 w-full">
                      <span className="font-semibold text-[#132938] block">
                        Co-Founders Direct Contact
                      </span>
                      <div className="flex items-center justify-between rounded-lg bg-[#f4f7fa] border border-[#e2e9ef] px-3 py-2">
                        <span className="font-medium text-[#132938]">Arsalan (Co-Founder)</span>
                        <a
                          href="mailto:arsalan@systemic.pk"
                          className="font-mono text-[#0e6bfd] hover:underline"
                        >
                          arsalan@systemic.pk
                        </a>
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-[#f4f7fa] border border-[#e2e9ef] px-3 py-2">
                        <span className="font-medium text-[#132938]">Zohaib (Co-Founder)</span>
                        <a
                          href="mailto:zohiab@systemic.pk"
                          className="font-mono text-[#0e6bfd] hover:underline"
                        >
                          zohiab@systemic.pk
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-2 border-t border-[#edf2f7]">
                    <Clock className="size-4 stroke-[1.5] text-[#0e6bfd] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[#132938] block">Response SLA</span>
                      <span>Under 2 hours for active workspaces (Monday – Saturday)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instant Self-Serve Access Card */}
              <div className="rounded-2xl border border-[#e2e9ef] bg-white p-6 flex flex-col gap-4">
                <h3 className="text-base font-semibold text-[#132938] border-b border-[#e2e9ef] pb-3">
                  Instant self-serve access
                </h3>
                <p className="text-xs text-[#556d7d] leading-relaxed">
                  You don&apos;t need to wait for a call to launch Veave. Claim your subdomain,
                  upload compliance documents to your Private Document Vault, and start your 14-day
                  trial right now.
                </p>
                <div className="flex flex-col gap-2">
                  <a
                    href="/signup"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#0e6bfd] text-white text-xs font-medium hover:bg-[#0b5ad9] transition-colors"
                  >
                    <span>Start 14-day free trial</span>
                    <ArrowRight className="size-3.5 stroke-[1.5]" />
                  </a>
                  <a
                    href="/login"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#d5dfe7] bg-white text-[#132938] text-xs font-medium hover:bg-[#f4f7fa] transition-colors"
                  >
                    <span>Log in to existing workspace</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
