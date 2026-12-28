export interface WorkflowStage {
  slug: string;
  stepNumber: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  department: string;
  typicalTime: string;
  requiredPhotos: number;
  checkpoints: string[];
  screenshot: string;
  benefits: string[];
  metrics: { label: string; value: string }[];
}

export interface PlatformTool {
  slug: string;
  title: string;
  desc: string;
  iconName: string;
  targetRole: string;
  screenshot?: string;
  highlights?: string[];
}

export interface PlatformPillar {
  number: string;
  title: string;
  description: string;
  tools: PlatformTool[];
}

export interface RoleDetail {
  slug: string;
  roleName: string;
  title: string;
  badge: string;
  subtitle: string;
  overview: string;
  screenshot: string;
  keyResponsibilities: string[];
  dailyWorkflow: string[];
  painPointsSolved: string[];
  metrics: { label: string; value: string }[];
}

export interface ToolItem {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  description: string;
  formulaDescription: string;
  inputs: { name: string; label: string; defaultValue: number; unit: string }[];
  outputLabel: string;
  outputUnit: string;
}

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    slug: "storefront-intake",
    stepNumber: "01",
    title: "Storefront, estimator & lead capture",
    shortDesc: "Launch your public site, instant quote matrix & inbound lead capture",
    fullDesc:
      "Every workspace includes a visual multi-page website builder on your own subdomain or verified custom domain. Publish your capabilities, completed order portfolio, verified Google customer reviews, and a category pricing matrix that captures inbound RFQs and Contact Us inquiries straight into your CRM.",
    department: "Storefront & Marketing",
    typicalTime: "Live on day 1",
    requiredPhotos: 0,
    checkpoints: [
      "Visual website builder with 6 hero layouts, 12 curated themes & 8-token color controls",
      "Custom domain connection with automated domain verification",
      "Dynamic category pricing estimator & public RFQ intake modal",
      "Live Google Business Profile & verified customer reviews sync",
    ],
    screenshot: "/assets/veave/admin/website_builder.png",
    benefits: [
      "Replaces disconnected agency websites with a storefront wired directly to your CRM",
      "Captures buyer inquiries and RFQ specs automatically into the Leads pipeline",
      "Showcases real completed orders saved directly from your operations board",
    ],
    metrics: [
      { label: "Storefront themes", value: "12 presets" },
      { label: "Domain routing", value: "Custom domain" },
      { label: "Lead ingestion", value: "Real-time" },
    ],
  },
  {
    slug: "crm-deals",
    stepNumber: "02",
    title: "CRM pipeline, meetings & proposals",
    shortDesc: "Qualify leads, schedule video calls & negotiate opportunities",
    fullDesc:
      "Manage every buyer relationship from first inquiry to signed deal. Assign leads to sales representatives, maintain a complete customer directory with communication logs, schedule Google Calendar & Google Meet calls with automatic calendar invites, and send counter-proposals with advance payment terms.",
    department: "CRM & Sales",
    typicalTime: "Continuous pipeline",
    requiredPhotos: 1,
    checkpoints: [
      "Inbound leads board with status filtering (Open, Won, Lost, Dormant) and source tracking",
      "Buyer & customer directory with full order history and communication logs",
      "Integrated Google Calendar & Google Meet scheduling with automatic email invites",
      "Opportunities pipeline with counter-proposal negotiation, advance terms & 1-click order conversion",
    ],
    screenshot: "/assets/veave/admin/opportunities.png",
    benefits: [
      "One continuous record from initial website inquiry to opportunity and active order",
      "Built-in video meeting links and calendar synchronization without leaving Veave",
      "Clients review counter-proposals and attach design documents from the mobile app",
    ],
    metrics: [
      { label: "Quote to order", value: "1-click convert" },
      { label: "Meetings", value: "Calendar sync" },
      { label: "Buyer history", value: "Unified ledger" },
    ],
  },
  {
    slug: "orders-operations",
    stepNumber: "03",
    title: "Orders, floor plan & stage gates",
    shortDesc: "Route orders across configurable departments, kanban tasks & quality gates",
    fullDesc:
      "When an opportunity closes, convert it into an active order in one click. Configure custom department workflows, track every batch on the visual business and floor plan board, assign team Kanban tasks, and optionally enforce sequential operational checkpoints, photographic proof, and client approvals.",
    department: "Operations & Fulfillment",
    typicalTime: "Configurable per order",
    requiredPhotos: 3,
    checkpoints: [
      "Configurable department routing and operation templates per product or service type",
      "Visual business & floor plan pipeline tracking leads, opportunities, active orders & completed runs",
      "Team Kanban tasks board linked directly to orders and production milestones",
      "Sequential completion gates: optional quality inspection -> client mobile approval -> packing & paid gate",
    ],
    screenshot: "/assets/veave/admin/floor_plan.png",
    benefits: [
      "Adapts to any workflow—use simple order tracking or multi-department stage gates",
      "Gives teams clear visibility into active batches, tasks, and due dates",
      "Stores all media, tech packs, and delivery proof in your Private Document Vault",
    ],
    metrics: [
      { label: "Workflow stages", value: "100% custom" },
      { label: "File storage", value: "Private Vault" },
      { label: "Order tracking", value: "Live board" },
    ],
  },
  {
    slug: "financials-team",
    stepNumber: "04",
    title: "Financial records, team chat & private vault",
    shortDesc: "Track revenue, expenses, payroll, compliance documents & billing",
    fullDesc:
      "Keep your books, team communication, and compliance documents in the same workspace. Record order payments, advances, operating expenses, and staff payroll in the financial ledger; collaborate in real-time team chat; store sensitive records in your Private Document Vault; and manage your plan with built-in subscription billing.",
    department: "Finance, Team & Governance",
    typicalTime: "Real-time ledger",
    requiredPhotos: 0,
    checkpoints: [
      "Financial records ledger tracking order payments, advances, operating expenses & payroll",
      "Real-time team chat with colleague directory and instant notifications",
      "Encrypted Private Document Vault for trade licenses, tax certificates & compliance records",
      "Account security, two-step verification, immutable audit logs & automated subscription billing",
    ],
    screenshot: "/assets/veave/admin/revenue.png",
    benefits: [
      "Eliminates spreadsheet drift between sales quotes, active orders, and financial collections",
      "Keeps compliance documents and operational proof locked inside your private tenant vault",
      "Self-serve subscription billing with 14-day trials, regional pricing, and automated tax invoices",
    ],
    metrics: [
      { label: "Financial ledger", value: "Live cashflow" },
      { label: "Security", value: "Two-step + Audit" },
      { label: "Document storage", value: "Private Vault" },
    ],
  },
];

export const PLATFORM_PILLARS: PlatformPillar[] = [
  {
    number: "01",
    title: "Storefront, Brand & Buyer CRM",
    description:
      "Publish your commercial website, showcase verified customer reviews, estimate quotes automatically, and manage every lead and customer in one CRM.",
    tools: [
      {
        slug: "visual-website-builder",
        title: "Visual Storefront & Theme Builder",
        desc: "Multi-page visual website editor with 6 hero layouts, 12 curated themes, 8-token color palettes, profile copy generator, and portfolio publishing.",
        iconName: "Globe",
        targetRole: "Brand & Marketing",
        screenshot: "/assets/veave/admin/website_builder.png",
      },
      {
        slug: "custom-domains-seo",
        title: "Custom Domains & Automated Verification",
        desc: "Run on your free {company}.veave.systemic.pk address or connect your own custom domain with built-in domain verification and SEO controls.",
        iconName: "Link2",
        targetRole: "Brand & Domain",
        screenshot: "/assets/veave/admin/website_builder.png",
      },
      {
        slug: "instant-price-estimator",
        title: "Category Price Estimator & RFQ Intake",
        desc: "Configure base unit pricing and lead-time tiers so visiting buyers can estimate project costs and submit structured RFQs straight into your pipeline.",
        iconName: "Calculator",
        targetRole: "Sales & Quoting",
        screenshot: "/assets/veave/admin/leads.png",
      },
      {
        slug: "google-reviews-sync",
        title: "Google Business & Verified Reviews",
        desc: "Connect your Google Business Profile to display verified Google Maps ratings and customer testimonials directly on your storefront.",
        iconName: "Star",
        targetRole: "Storefront Trust",
        screenshot: "/assets/veave/admin/reviews.png",
      },
      {
        slug: "crm-inbound-leads",
        title: "Inbound Leads & Outreach Pipeline",
        desc: "Centralize Contact Us inquiries, public RFQs, and direct buyer outreach with status tabs (Open, Won, Lost, Dormant) and sales owner assignment.",
        iconName: "Filter",
        targetRole: "CRM & Sales",
        screenshot: "/assets/veave/admin/leads.png",
      },
      {
        slug: "customer-directory",
        title: "Customer Directory & Comms Log",
        desc: "Maintain a searchable buyer directory with brand details, location, linked deals, active orders, and timestamped client communication logs.",
        iconName: "Users",
        targetRole: "Account Management",
        screenshot: "/assets/veave/admin/customers.png",
      },
    ],
  },
  {
    number: "02",
    title: "Deals, Orders & Operations",
    description:
      "Schedule buyer meetings, negotiate opportunities, convert won deals into orders, and track execution across your floor and team.",
    tools: [
      {
        slug: "opportunities-proposals",
        title: "Sales Opportunities & Counter-Proposals",
        desc: "Track deal value, volume, payment terms, and advances. Dispatch counter-proposals to buyers and convert won opportunities into orders in one click.",
        iconName: "Briefcase",
        targetRole: "Sales Pipeline",
        screenshot: "/assets/veave/admin/opportunities.png",
      },
      {
        slug: "google-meet-appointments",
        title: "Video Meetings & Calendar Scheduling",
        desc: "Sync your calendar to generate live video meeting links, send automatic calendar email invites, and manage buyer appointments.",
        iconName: "Calendar",
        targetRole: "Meetings & Demos",
        screenshot: "/assets/veave/admin/appointments.png",
      },
      {
        slug: "orders-workflow-builder",
        title: "Order Management & Workflow Builder",
        desc: "Manage specifications, due dates, attachments, and custom department sequences for every order from intake through final delivery.",
        iconName: "ClipboardList",
        targetRole: "Order Operations",
        screenshot: "/assets/veave/admin/order_details.png",
      },
      {
        slug: "visual-floor-plan",
        title: "Visual Business & Floor Plan Pipeline",
        desc: "See the entire business pipeline (Leads -> Opportunities -> Active Floor Orders -> Completed) alongside live department and operation progress.",
        iconName: "LayoutGrid",
        targetRole: "Live Pipeline",
        screenshot: "/assets/veave/admin/floor_plan.png",
      },
      {
        slug: "kanban-tasks-board",
        title: "Team Kanban Tasks Board",
        desc: "Assign operational tasks linked to specific orders or leads, track due dates, and move work across To Do, In Progress, and Completed columns.",
        iconName: "CheckSquare",
        targetRole: "Task Management",
        screenshot: "/assets/veave/admin/tasks.png",
      },
      {
        slug: "checkpoints-qc-queue",
        title: "Sequential Stage Gates & Quality Verification",
        desc: "Optional sequential operation checkpoints and quality verification gates with photographic evidence and structured rework loops.",
        iconName: "ShieldCheck",
        targetRole: "Quality Verification",
        screenshot: "/assets/veave/qc/qc_dashboard.png",
      },
    ],
  },
  {
    number: "03",
    title: "Financials, Team & Private Vault",
    description:
      "Control company finances, real-time team messaging, private document storage, client mobile tracking, and subscription billing.",
    tools: [
      {
        slug: "financial-records-ledger",
        title: "Financial Records, Expenses & Payroll",
        desc: "Track order payments, advance collections, operating expenses, and staff payroll with 6-month revenue vs. expense analytics and CSV exports.",
        iconName: "DollarSign",
        targetRole: "Finance & Books",
        screenshot: "/assets/veave/admin/revenue.png",
      },
      {
        slug: "realtime-team-chat",
        title: "Real-Time Team Chat & Notifications",
        desc: "Built-in real-time team messaging with a searchable colleague directory, order-linked threads, and instant browser and mobile notifications.",
        iconName: "MessageSquare",
        targetRole: "Team Collaboration",
        screenshot: "/assets/veave/admin/teamchat.png",
      },
      {
        slug: "private-document-vault",
        title: "Private Document Vault",
        desc: "Store trade licenses, tax registrations, tech packs, and operational evidence in an encrypted, tenant-isolated Private Document Vault with live quota meters.",
        iconName: "HardDrive",
        targetRole: "Compliance & Storage",
        screenshot: "/assets/veave/admin/admin_dashboard.png",
      },
      {
        slug: "client-mobile-portal",
        title: "Dedicated Client Mobile App Portal",
        desc: "Buyers track live order milestones, negotiate counter-proposals, approve finished stages, and submit verified reviews from the mobile app.",
        iconName: "Smartphone",
        targetRole: "B2B Buyers & Clients",
        screenshot: "/assets/veave/admin/orders.png",
      },
      {
        slug: "security-audit-billing",
        title: "Account Security, Audit Logs & Subscription Billing",
        desc: "Protect accounts with two-step verification and recovery codes, inspect immutable activity audit trails, and manage 14-day trials, regional plans, and tax invoices.",
        iconName: "Lock",
        targetRole: "Security & Billing",
        screenshot: "/assets/veave/admin/admin_dashboard.png",
      },
    ],
  },
];

export const ROLE_DETAILS: Record<string, RoleDetail> = {
  admin: {
    slug: "admin",
    roleName: "Workspace Overview",
    title: "Executive CRM, Storefront & Operations Command Center",
    badge: "Full Workspace Control",
    subtitle:
      "Manage your public storefront, CRM deals, production orders, financial ledger, Private Document Vault, and subscription billing from one dashboard.",
    overview:
      "The Veave command center brings every commercial and operational record together. Launch your brand storefront, track inbound leads and video appointments, convert opportunities into orders, monitor the visual floor plan, and audit financial records.",
    screenshot: "/assets/veave/admin/admin_dashboard.png",
    keyResponsibilities: [
      "Storefront website builder, custom domain setup, Google Reviews & category price estimator configuration",
      "CRM oversight across inbound leads, customer accounts, video appointments & sales opportunities",
      "Order intake, custom department workflow routing, visual floor plan monitoring & final completion approval",
      "Financial records ledger (order payments, advances, expenses, payroll) & subscription billing management",
      "Team invitations, Private Document Vault compliance records & two-step account security policies",
    ],
    dailyWorkflow: [
      "09:00 AM: Review dashboard KPIs—monthly revenue, won opportunities, new website leads, and items needing attention",
      "10:15 AM: Join a scheduled video call from Appointments and send a counter-proposal on an open opportunity",
      "11:30 AM: Convert a won deal into an active order and assign tasks on the Kanban board",
      "02:30 PM: Check the visual floor plan pipeline and approve a completed order to publish to the storefront portfolio",
      "05:00 PM: Record received advance payments in Financial Records and review the workspace audit log",
    ],
    painPointsSolved: [
      "Replaces 5 separate tools (website builder, CRM, meeting scheduler, floor tracker, and accounting sheet) with one system",
      "Ensures every quote, order, customer communication, and payment reads from the same database record",
      "Protects company data with strict subdomain isolation, a Private Document Vault, and two-step verification",
    ],
    metrics: [
      { label: "Integrated modules", value: "17 tools" },
      { label: "Document storage", value: "Private Vault" },
      { label: "Trial period", value: "14 days" },
      { label: "Tenant isolation", value: "100% subdomain" },
    ],
  },
  "dept-head": {
    slug: "dept-head",
    roleName: "Operations & Fulfillment",
    title: "Department Operations & Floor Execution",
    badge: "Operations & Execution",
    subtitle:
      "Streamlined order tracking, stage progression, and team coordination across every department.",
    overview:
      "Operations leads manage active orders, update stage progress, attach evidence to the Private Document Vault, and coordinate tasks across the visual floor plan and Kanban board.",
    screenshot: "/assets/veave/dept_head/dept_head_dashboard.png",
    keyResponsibilities: [
      "Managing assigned orders and sequential operations across production stages",
      "Updating stage progress, attaching evidence files to the Private Document Vault, and logging operational notes",
      "Coordinating across the visual floor plan board and team Kanban task list",
      "Communicating with team members and quality leads in real-time team chat",
      "Resolving flagged rework items with full visibility into order specifications and due dates",
    ],
    dailyWorkflow: [
      "08:30 AM: Review active orders and operations routed to the department",
      "10:00 AM: Complete an operation checkpoint and upload evidence to the Private Document Vault",
      "01:00 PM: Receive an instant notification if an item requires adjustment, with clear review notes",
      "02:15 PM: Coordinate timeline updates with colleagues in Team Chat",
      "04:30 PM: Mark assigned Kanban tasks complete and advance the batch to the next stage",
    ],
    painPointsSolved: [
      "Eliminates scattered chat messages and paper job travelers",
      "Keeps every file attachment and status change permanently linked to the order record",
      "Provides live stage visibility across the entire floor plan",
    ],
    metrics: [
      { label: "Pipeline tracking", value: "Live floor plan" },
      { label: "File storage", value: "Private Vault" },
      { label: "Team messaging", value: "Real-time chat" },
      { label: "Task tracking", value: "Kanban board" },
    ],
  },
  qc: {
    slug: "qc",
    roleName: "Quality Verification",
    title: "Quality Assurance & Stage Verification",
    badge: "Independent Verification",
    subtitle:
      "Structured review workflow for verifying submitted checkpoints before client approval and dispatch.",
    overview:
      "For businesses that enable quality gates on their workflows, Veave provides an independent verification step. Inspectors review submitted checkpoints, preview high-resolution attachments from the Private Document Vault, and either approve the stage or request rework with structured notes.",
    screenshot: "/assets/veave/qc/qc_dashboard.png",
    keyResponsibilities: [
      "Reviewing pending checkpoint submissions across active orders",
      "Inspecting attached photos and specification documents in the built-in file previewer",
      "Approving verified stages to unlock client mobile approval and final packing gates",
      "Issuing structured rework requests with mandatory notes when tolerances are missed",
      "Tracking historical pass rates and inspection audit trails across departments",
    ],
    dailyWorkflow: [
      "09:00 AM: Filter pending checkpoint submissions by due date",
      "10:30 AM: Inspect uploaded proof against order specifications and approve compliant batches",
      "12:00 PM: Flag a non-conforming item with detailed defect notes, automatically alerting the department lead",
      "03:00 PM: Verify resubmitted rectification proof and clear the order for client approval",
      "04:45 PM: Review daily quality throughput on the floor plan pipeline",
    ],
    painPointsSolved: [
      "Prevents unverified work from reaching clients when quality gates are enabled",
      "Creates a timestamped audit trail of every approval and rework decision",
      "Connects directly to the sequential client approval and paid-order completion gates",
    ],
    metrics: [
      { label: "Evidence storage", value: "Private Vault" },
      { label: "Stage gating", value: "Sequential" },
      { label: "Audit trail", value: "Immutable" },
      { label: "Client sync", value: "Mobile portal" },
    ],
  },
};

export const FREE_TOOLS: ToolItem[] = [
  {
    slug: "fabric-consumption",
    title: "Material Consumption & Yield Calculator",
    tagline: "Calculate exact material required per batch based on dimensions, scrap %, and staging waste.",
    category: "Material & Yield",
    description:
      "Upcoming free tool: Determine exact linear meters, square footage, or raw stock required for bulk production orders based on component surface area, stock unit size, safety allowance, and process scrap.",
    formulaDescription: "Total Material Required = (Unit Area / Material Width) * Total Units * (1 + Scrap% + Wastage%)",
    inputs: [
      { name: "units", label: "Order Quantity (Pieces)", defaultValue: 500, unit: "pcs" },
      { name: "surfaceArea", label: "Estimated Pattern Area per Piece", defaultValue: 1.45, unit: "sq meters" },
      { name: "fabricWidth", label: "Usable Material Width / Size", defaultValue: 1.48, unit: "meters" },
      { name: "shrinkage", label: "Material Relaxation Allowance", defaultValue: 3.5, unit: "%" },
      { name: "wastage", label: "Staging Scrap & Cut Wastage", defaultValue: 7.0, unit: "%" },
    ],
    outputLabel: "Estimated Total Material Required",
    outputUnit: "meters",
  },
  {
    slug: "sam-calculator",
    title: "Production SAM (Standard Allowed Minute) & Cost Calculator",
    tagline: "Estimate line capacity, cycle times, and labor cost per unit.",
    category: "Operations & Costing",
    description:
      "Upcoming free tool: Standard Allowed Minute (SAM) measures the time needed for a qualified operator to complete an operation at standard performance with relaxation allowances.",
    formulaDescription: "SAM = Basic Minute * (1 + Rating / 100) * (1 + Allowance / 100)",
    inputs: [
      { name: "basicMinutes", label: "Observed Basic Cycle Time", defaultValue: 18.5, unit: "mins" },
      { name: "operatorRating", label: "Operator Performance Rating", defaultValue: 95, unit: "%" },
      { name: "allowance", label: "Fatigue & Machine Delay Allowance", defaultValue: 12, unit: "%" },
      { name: "hourlyRate", label: "Operator Hourly Wage", defaultValue: 4.5, unit: "$/hr" },
    ],
    outputLabel: "Calculated Production SAM",
    outputUnit: "minutes per unit",
  },
  {
    slug: "aql-calculator",
    title: "AQL 2.5 Sampling & Inspection Table Calculator",
    tagline: "Determine required sample sizes and acceptable defect limits per ISO 2859-1 standards.",
    category: "Quality Assurance",
    description:
      "Upcoming free tool: Acceptable Quality Limit (AQL) 2.5 Normal Level II dictates how many units an inspector examines and the maximum defects allowed before batch rework.",
    formulaDescription: "Calculated based on ISO 2859-1 / ANSI/ASQ Z1.4 sampling tables.",
    inputs: [
      { name: "batchSize", label: "Total Order Lot Size", defaultValue: 1200, unit: "units" },
      { name: "inspectionLevel", label: "Inspection Strictness Level (1: Low, 2: Normal, 3: Tight)", defaultValue: 2, unit: "level" },
    ],
    outputLabel: "Recommended Sample Inspection Size",
    outputUnit: "pieces to inspect (Max Acceptable Defects: 5)",
  },
  {
    slug: "line-balancing",
    title: "Line Balancing & Pitch Time Estimator",
    tagline: "Calculate staff distribution, pitch time, and throughput efficiency.",
    category: "Capacity Planning",
    description:
      "Upcoming free tool: Balance workstations by distributing operations evenly across staff to eliminate bottlenecks and idle time.",
    formulaDescription: "Pitch Time = Total Unit SAM / Number of Active Staff",
    inputs: [
      { name: "totalSam", label: "Total Unit SAM", defaultValue: 24.2, unit: "minutes" },
      { name: "operators", label: "Total Active Operators", defaultValue: 32, unit: "workers" },
      { name: "dailyHours", label: "Working Shift Duration", defaultValue: 8, unit: "hours" },
    ],
    outputLabel: "Target Pitch Time per Workstation",
    outputUnit: "minutes per piece",
  },
  {
    slug: "thread-consumption",
    title: "Quote Margin & Advance Payment Calculator",
    tagline: "Calculate unit selling price, gross margin, and required advance deposit.",
    category: "CRM & Deal Desking",
    description:
      "Upcoming free tool: Forecast order profitability and upfront advance payment requirements before sending a counter-proposal in Veave CRM.",
    formulaDescription: "Gross Total = (Units * Unit Cost) * (1 + Target Margin %)",
    inputs: [
      { name: "lockstitchSeam", label: "Material Cost per Unit", defaultValue: 12.5, unit: "$" },
      { name: "overlockSeam", label: "Labor & Overhead per Unit", defaultValue: 6.5, unit: "$" },
      { name: "threadWastage", label: "Target Profit Margin", defaultValue: 28, unit: "%" },
    ],
    outputLabel: "Recommended Quote Price Index",
    outputUnit: "index units",
  },
  {
    slug: "tolerance-checker",
    title: "Specification Tolerance Checker",
    tagline: "Validate measured dimensions against target specifications with pass/fail bounds.",
    category: "Specifications",
    description:
      "Upcoming free tool: Enter target dimensions and allowed tolerances to verify whether a sample meets client specifications.",
    formulaDescription: "Status = (Actual >= Target - Tolerance && Actual <= Target + Tolerance) ? PASS : REJECT",
    inputs: [
      { name: "targetMeasurement", label: "Specification Target Dimension", defaultValue: 54.0, unit: "mm/cm" },
      { name: "allowedTolerance", label: "Allowed Tolerance (+/-)", defaultValue: 1.0, unit: "mm/cm" },
      { name: "actualMeasurement", label: "Physical Measured Value", defaultValue: 54.4, unit: "mm/cm" },
    ],
    outputLabel: "Tolerance Deviation Status",
    outputUnit: "PASS (+0.4 within ±1.0 limit)",
  },
];

export const INTEGRATION_CATEGORIES = [
  {
    name: "Calendar & Video Meetings",
    description: "Native calendar connection for appointment scheduling, automatic video meeting links, and calendar email invites.",
    partners: ["Google Calendar Sync", "Google Meet Video Links", "Automated Calendar Invites", "Single Sign-On"],
  },
  {
    name: "Google Business & Storefront SEO",
    description: "Sync live Google Maps ratings and customer reviews directly onto your public Veave storefront.",
    partners: ["Google Places Reviews", "Google Business Profile", "Custom Domain Verification", "Search Engine Meta Controls"],
  },
  {
    name: "Subscription Billing & Global Tax Invoicing",
    description: "Automated subscription billing, 14-day card-authorized trials, regional pricing overrides, and tax-compliant invoices.",
    partners: ["14-Day Trial Authorization", "Localized Regional Pricing", "Automated Tax Invoicing", "Self-Serve Billing Portal"],
  },
  {
    name: "Private Document Vault",
    description: "Encrypted upload/download streams, immutable onboarding compliance vaults, and per-tenant storage quota enforcement.",
    partners: ["Encrypted Private Vault", "Signed Document Streaming", "Automated File Verification", "Per-Tier Quota Meters"],
  },
  {
    name: "Account Security & Multi-Tenant Governance",
    description: "Subdomain isolation, two-step authentication, recovery codes, and immutable activity audit trails.",
    partners: ["Authenticator App 2FA", "Email Verification + Recovery Codes", "Session Rotation", "Immutable Audit Logs"],
  },
  {
    name: "Real-Time Messaging & Mobile Client App",
    description: "Instant notifications for staff and a dedicated mobile app for buyers to track orders and approve proposals.",
    partners: ["Real-Time Team Chat", "Veave Mobile Client App", "Instant Push Notifications", "CSV Ledger Exports"],
  },
];

export const VEAVE_FAQS = [
  {
    id: 1,
    category: "Getting started",
    question: "Is Veave only for QC workflows, or is it a complete CRM and business platform?",
    answer:
      "Veave is a complete multi-tenant Business OS and CRM. It includes a public Storefront & Visual Website Builder, Inbound Leads, Customer Directory, Calendar & Video Meeting scheduling, Sales Opportunities & Counter-Proposals, Order Management, a Visual Floor Plan board, Kanban Tasks, Financial Records & Payroll, Real-Time Team Chat, a Private Document Vault, and optional quality checkpoints.",
  },
  {
    id: 2,
    category: "Getting started",
    question: "How does the self-serve onboarding and 14-day free trial work?",
    answer:
      "Click 'Start free trial' to complete our 4-step onboarding wizard: (1) claim your subdomain and create your admin account, (2) enter your business profile, employee count, location, and tax/registration details, (3) upload compliance documents to your Private Document Vault, and (4) choose your plan (Base, Professional, or Enterprise) and authorize your card for $0.00. Your 14-day trial activates immediately and converts to your chosen plan only after the trial ends.",
  },
  {
    id: 3,
    category: "Getting started",
    question: "How do existing team members log in to their workspace?",
    answer:
      "Click 'Log in' in the top navigation bar and enter your work email or workspace subdomain. Veave locates your isolated tenant portal (e.g. yourcompany.veave.systemic.pk) and routes you directly to your sign-in screen.",
  },
  {
    id: 4,
    category: "CRM & Storefront",
    question: "Is a public website and quote estimator included with my workspace?",
    answer:
      "Yes. Every workspace includes a multi-page storefront on your subdomain (plus custom domain support on Enterprise). You can customize 6 hero layouts, 12 visual themes, colors, business hours, live Google Reviews, and a category price estimator that feeds inquiries straight into your CRM Leads tab.",
  },
  {
    id: 5,
    category: "CRM & Storefront",
    question: "How do video appointments and sales opportunities work?",
    answer:
      "From any lead or customer record, you can schedule a meeting synced with your calendar that automatically generates a Google Meet link and emails a calendar invite. When you send a quote or counter-proposal under Opportunities, won deals convert into active orders in one click with advance payment terms tracked automatically.",
  },
  {
    id: 6,
    category: "Operations & Roles",
    question: "Can we customize workflows for different departments?",
    answer:
      "Yes. You define the exact departments and operations an order flows through, track batches on the visual floor plan board, and assign tasks on the team Kanban board.",
  },
  {
    id: 7,
    category: "Operations & Roles",
    question: "How do clients track orders and approve proposals?",
    answer:
      "Buyers receive access to the Veave Client Mobile App, where they can review counter-proposals, attach design specifications, track live order stage progress, approve completed milestones, and submit verified reviews after delivery.",
  },
  {
    id: 8,
    category: "Security & Billing",
    question: "How are our business documents and subscription billing handled?",
    answer:
      "Onboarding and compliance documents are stored in an encrypted, tenant-isolated Private Document Vault. Subscriptions support international cards, regional pricing overrides, automatic tax invoices, and 1-click plan upgrades, downgrades, or cancellation from your Billing tab.",
  },
];

export const PRICING_TIERS = [
  {
    id: "BASE",
    name: "Base",
    price: "$29",
    pkPrice: "$12",
    annualPrice: "$290",
    pkAnnualPrice: "$120",
    period: "per month",
    description: "Core CRM, storefront builder, order tracking, and financial records for growing businesses and workshops.",
    features: [
      "Up to 4 Production Departments & 1 Location",
      "Up to 10 Staff Accounts",
      "150 Active Orders & Full CRM Leads / Customers",
      "10 GB Private Document Vault Storage",
      "Visual Storefront Builder (3 Pages & 2 Themes)",
      "Real-Time Team Chat, Kanban Tasks & Financial Ledger",
      "14-day free trial ($0.00 due today)",
    ],
    ctaText: "Start 14-day free trial",
    popular: false,
  },
  {
    id: "PROFESSIONAL",
    name: "Professional",
    price: "$79",
    pkPrice: "$39",
    annualPrice: "$790",
    pkAnnualPrice: "$390",
    period: "per month",
    description: "Complete CRM, Calendar & Reviews integrations, and multi-line operations for scaling companies.",
    features: [
      "Up to 12 Departments & 3 Business Locations",
      "Up to 35 Staff Accounts",
      "1,000 Active Orders, Opportunities & Counter-Proposals",
      "50 GB Private Document Vault Storage",
      "Calendar, Video Meetings & Google Reviews Sync",
      "Visual Storefront Builder (5 Pages & 6 Curated Themes)",
      "Priority Chat & Email Support",
    ],
    ctaText: "Start 14-day free trial",
    popular: true,
  },
  {
    id: "ENTERPRISE",
    name: "Enterprise",
    price: "$249",
    pkPrice: "$129",
    annualPrice: "$2,490",
    pkAnnualPrice: "$1,290",
    period: "per month",
    description: "High-volume multi-site operations requiring custom domains, white-label branding, and maximum capacity.",
    features: [
      "Unlimited Departments, Staff Accounts & Active Orders",
      "Up to 10 Business Locations",
      "500 GB Private Document Vault Storage",
      "Custom Domain Connection & Custom Logo",
      "All 12+ Storefront Themes & Unlimited Pages",
      "Two-Step Account Security, Full Audit Logs & SLA Readiness",
      "Dedicated Account Lead",
    ],
    ctaText: "Start 14-day free trial",
    popular: false,
  },
];
