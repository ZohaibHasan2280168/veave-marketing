"use client";

import Image from "next/image";
import { Mail, Globe } from "lucide-react";

export default function Footer() {
  const productLinks = [
    { label: "Storefront & Website Builder", href: "/features/visual-website-builder" },
    { label: "Buyer CRM & Opportunities", href: "/features/opportunities-proposals" },
    { label: "Video Meetings & Reviews Sync", href: "/features/google-meet-appointments" },
    { label: "Orders & Visual Floor Plan", href: "/features/visual-floor-plan" },
    { label: "Financial Records & Payroll", href: "/features/financial-records-ledger" },
    { label: "Private Document Vault", href: "/features/private-document-vault" },
  ];

  const workspaceLinks = [
    { label: "Start 14-day free trial", href: "/signup" },
    { label: "Log in to workspace", href: "/login" },
    { label: "Pricing & subscription plans", href: "/pricing" },
    { label: "Account Security & Billing", href: "/features/security-audit-billing" },
    { label: "Client Mobile App Portal", href: "/features/client-mobile-portal" },
  ];

  const resourceLinks = [
    { label: "End-to-end lifecycle", href: "/workflows" },
    { label: "Platform capabilities", href: "/integrations" },
    { label: "Free tools (Upcoming)", href: "/tools" },
    { label: "Contact & support", href: "/contact" },
  ];

  return (
    <footer id="site-footer" className="bg-[#0f2330] text-[#c6d6e1] border-t border-white/[0.08]">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
          {/* Column 1 — Brand & Official Systemic Contact Emails */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <a href="/" className="inline-block" aria-label="Veave home">
              <Image
                src="/assets/veave/brand/veave-lockup-reversed.svg"
                alt="Veave"
                width={140}
                height={30}
                className="h-7 w-auto object-contain"
              />
            </a>

            <p className="text-xs text-[#8fa9bb] leading-relaxed max-w-sm">
              The complete multi-tenant CRM, storefront website builder, order pipeline, Private
              Document Vault, and financial ledger for modern manufacturing businesses and
              workshops.
            </p>

            <div className="inline-flex items-center gap-2 rounded-md border border-white/[0.08] bg-[#122a38] px-2.5 py-1 font-mono text-[11px] text-[#c6d6e1]">
              <span className="size-1.5 rounded-full bg-[#4cc38a]" />
              <span>veave.systemic.pk · Multi-tenant cloud</span>
            </div>

            <div className="flex flex-col gap-1.5 pt-1 text-xs text-[#8fa9bb]">
              <div className="flex items-center gap-2">
                <Mail className="size-3.5 stroke-[1.5] text-[#9cc4ff] shrink-0" />
                <span>General:</span>
                <a href="mailto:info@systemic.pk" className="text-white hover:underline">
                  info@systemic.pk
                </a>
                <span>·</span>
                <a href="mailto:contact@systemic.pk" className="text-white hover:underline">
                  contact@systemic.pk
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="size-3.5 stroke-[1.5] text-[#9cc4ff] shrink-0" />
                <span>Support:</span>
                <a href="mailto:support@systemic.pk" className="text-white hover:underline">
                  support@systemic.pk
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="size-3.5 stroke-[1.5] text-[#9cc4ff] shrink-0" />
                <span>Co-Founders:</span>
                <a href="mailto:arsalan@systemic.pk" className="text-white hover:underline">
                  arsalan@systemic.pk
                </a>
                <span>·</span>
                <a href="mailto:zohiab@systemic.pk" className="text-white hover:underline">
                  zohiab@systemic.pk
                </a>
              </div>
              <div className="flex items-center gap-2 pt-0.5">
                <Globe className="size-3.5 stroke-[1.5] text-[#9cc4ff] shrink-0" />
                <span>Subdomain &amp; custom domain isolation</span>
              </div>
            </div>
          </div>

          {/* Column 2 — Platform Modules */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-medium text-white text-xs">Platform modules</h3>
            <ul className="space-y-2.5 text-xs">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#8fa9bb] hover:text-white transition-colors block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Onboarding & Access */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-medium text-white text-xs">Onboarding &amp; workspaces</h3>
            <ul className="space-y-2.5 text-xs">
              {workspaceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#8fa9bb] hover:text-white transition-colors block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Resources */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-medium text-white text-xs">Resources</h3>
            <ul className="space-y-2.5 text-xs">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#8fa9bb] hover:text-white transition-colors block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.08] pt-6 mt-10 flex flex-col sm:flex-row justify-between items-center text-xs text-[#8fa9bb] gap-4">
          <p>&copy; 2026 Veave by Systemic. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="/login" className="hover:text-white transition-colors">
              Workspace login
            </a>
            <span>·</span>
            <a href="/signup" className="hover:text-white transition-colors">
              Start free trial
            </a>
            <span>·</span>
            <a href="/pricing" className="hover:text-white transition-colors">
              Subscription plans
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
