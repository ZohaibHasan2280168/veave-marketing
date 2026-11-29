export interface LegalSection {
  title: string;
  content?: string;
  bullets?: string[];
}

export const TERMS_OF_SERVICE_LAST_UPDATED = "April 22, 2026";
export const PRIVACY_POLICY_LAST_UPDATED = "April 22, 2026";

export const TERMS_OF_SERVICE_SECTIONS: LegalSection[] = [
  {
    title: "1. Acceptance of Terms",
    content:
      'By accessing or using Veave (the "Service"), our web workspace, or our client mobile applications, you agree to be bound by these Terms of Service. If you do not agree, please do not use the platform.',
  },
  {
    title: "2. Description of Service",
    content:
      "Veave provides a complete digital management and Business OS platform for tailoring, apparel manufacturing, and commerce businesses — including visual storefronts, buyer CRM, video appointments, order workflows, floor plan tracking, financial ledgers, and a Private Document Vault. We act solely as a software provider; we are not responsible for the quality of physical tailoring or manufacturing services, fabric handling, or commercial transactions between businesses and their clients.",
  },
  {
    title: "3. User Accounts & Workspace Subdomains",
    bullets: [
      "You must provide accurate and complete personal and business information during registration and verification.",
      "Direct workspace subdomain creation requires complete business details; incomplete applications are queued for Super Admin verification before provisioning.",
      "You are responsible for maintaining the security of your workspace account, password, and two-step verification credentials.",
      "Veave is not liable for any loss or damage arising from your failure to protect your login credentials.",
    ],
  },
  {
    title: "4. Payments, 14-Day Free Trial, Subscriptions & Refunds",
    bullets: [
      "New workspaces receive a 14-day free trial ($0.00 charged today upon card authorization). Unless canceled before Day 14, your subscription automatically converts to your selected monthly or annual plan.",
      "Plan upgrades are prorated immediately; downgrades and billing interval changes can be applied with prorated credit or scheduled for the next renewal cycle.",
      "You may update your saved payment card, download tax invoices, or request refund adjustments through your workspace Subscription Billing settings in accordance with applicable law.",
      "Failure to settle overdue subscription renewals after the grace period may result in temporary read-only restrictions or suspension of access.",
    ],
  },
  {
    title: "5. Prohibited Use",
    content: "You agree not to:",
    bullets: [
      "Use the Service for any illegal or unauthorized commercial activities.",
      "Attempt to hack, reverse-engineer, bypass tenant isolation, or disrupt the Service.",
      "Store sensitive or unlawful data in the Private Document Vault that violates the privacy of your customers without their consent.",
    ],
  },
  {
    title: "6. Limitation of Liability",
    content:
      'Veave is provided "as is." We are not liable for any business interruptions, indirect loss of customer data, or financial losses resulting from the use or inability to use the platform.',
  },
  {
    title: "7. Contact Information",
    content:
      "For questions regarding these Terms of Service, contact us at support@systemic.pk, info@systemic.pk, or contact@systemic.pk.",
  },
];

export const PRIVACY_POLICY_SECTIONS: LegalSection[] = [
  {
    title: "1. Data We Collect",
    bullets: [
      "Account & Business Data: Owner name, verified work email address, phone/WhatsApp number, business location, tax/registration identifiers, and billing details.",
      "Customer & Order Data: Names, phone numbers, measurements, order specifications, and appointment records of your clients.",
      "Private Document Vault Data: Compliance certificates, tech packs, and business documents uploaded to your isolated workspace vault.",
      "Usage Data: Information on how you interact with the platform and mobile app to help us improve reliability, security, and performance.",
    ],
  },
  {
    title: "2. How We Use Your Data",
    content: "We use the information collected to:",
    bullets: [
      "Enable core Business OS features (storefront builder, CRM leads, order tracking, measurement storage, financial ledgers, and Private Document Vault).",
      "Verify account ownership via 6-digit email OTP or Google Sign-In and provision your dedicated workspace subdomain.",
      "Send automated order notifications, appointment reminders, and billing receipts to you or your customers.",
      "Provide technical support, audit logging, and security updates.",
    ],
  },
  {
    title: "3. Data Storage and Security",
    content:
      "We implement industry-standard encryption, strict multi-tenant data isolation, immutable audit logs, and optional two-step account security to protect your workspace data and Private Document Vault. While we use commercially acceptable safeguards to protect your personal and business information, no method of electronic storage is 100% absolute.",
  },
  {
    title: "4. Third-Party Services",
    content:
      "We do not sell your data to third parties. We use trusted third-party infrastructure providers (such as cloud storage and authorized Merchant-of-Record subscription billing processors) strictly to facilitate our Service and process payments securely.",
  },
  {
    title: "5. Data Ownership and Deletion",
    bullets: [
      "You own your business and customer data. You may export or delete your customer records and vault documents at any time.",
      "Upon account deletion request, all personal data associated with your workspace will be permanently removed from our active databases within 30 days.",
    ],
  },
  {
    title: "6. Contact Us",
    content:
      "If you have any questions regarding this Privacy Policy or data protection, please contact us at support@systemic.pk, info@systemic.pk, or contact@systemic.pk (Co-Founders: arsalan@systemic.pk & zohiab@systemic.pk).",
  },
];
