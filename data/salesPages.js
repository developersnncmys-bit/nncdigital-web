// Keyword landing pages for NNC Sales CRM.
//
// 12-keyword plan approved 2026-12-14 — list sourced from NNC's SEO brief,
// prioritized by commercial search intent and the Indian target market.
// Primary focus keyword: "Sales CRM Software". Secondary: "Sales CRM Software
// in India".
//
// One page per keyword. Each page is written from a DIFFERENT reader angle so
// they don't cannibalize each other in search results. The `angle` field on
// each entry is the editorial brief for that page's voice.
//
// The flagship /sales-crm/ page uses its own inline PAGE object; these 12
// keyword variants render through components/sales/SalesKeywordPage.jsx on top
// of the shared MarketingPage block system. Shared pricing, "Get Started"
// cards and the upgrade split live in this file so every page stays in step.

/* ============================== SHARED PIECES ============================ */

const heroCtas = [
  { label: 'Book a Demo', href: '#start', trial: true },
  { label: "See What's Inside", href: '#inside', variant: 'ghost' },
]

const SHARED_PLANS = {
  type: 'plans',
  title: 'Affordable Sales CRM Software Pricing for Your Team',
  lead: [
    'Choose a Sales CRM plan designed for growing sales teams, inside sales units and multi-rep organizations.',
    'Our Sales Management CRM offers flexible monthly and annual billing options without long-term contracts.',
  ],
  note: 'Prices are indicative, exclude 18% GST and are based on annual billing. Monthly billing is available at a premium. Final pricing is confirmed before launch.',
  plans: [
    {
      name: 'Starter',
      desc: 'For Small Sales Teams Getting Started · Manage essential sales activities with Sales Pipeline CRM.',
      price: 'Rs. 2,999',
      per: '/ month',
      priceNote: 'Up to 5 Users · Billed Annually',
      cta: { label: 'Book a Demo', href: '#start', trial: true },
      featuresHeader: "What's Included",
      features: [
        'Lead Management with Source Tracking',
        'Visual Sales Pipeline with Deal Stages',
        'Follow-Up Reminders and Task Assignment',
        'WhatsApp Conversations Linked to Deals',
        'Basic Sales Reports and Dashboards',
        'Email and Chat Support',
      ],
    },
    {
      name: 'Pro',
      desc: 'For Growing Sales Teams · Scale with advanced Sales Forecasting CRM and Sales Performance Tracking features.',
      badge: 'Most Popular',
      highlight: true,
      price: 'Rs. 5,999',
      per: '/ month',
      priceNote: 'Up to 10 Users · Billed Annually',
      cta: { label: 'Book a Demo', href: '#start', trial: true },
      featuresHeader: 'Everything in Starter, plus',
      features: [
        'Sales Forecasting for 3, 6 and 12 Months',
        'Sales Performance and Team Scorecards',
        'Custom Fields, Tags and Deal Workflows',
        'Advanced Reports with Spreadsheet Export',
        'WhatsApp Campaigns and Broadcast Templates',
        'Priority Support and Onboarding',
      ],
    },
  ],
}

const SHARED_GET_STARTED = {
  type: 'cards',
  title: 'Three Simple Ways to Get Started with Sales CRM',
  lead: [
    "Explore NNC Digital's Sales CRM through a personalized walkthrough, expert consultation or recorded product demonstration.",
    'Discover how our Sales Pipeline CRM supports lead management, pipeline tracking, forecasting and WhatsApp selling.',
  ],
  items: [
    { icon: 'rocket', title: 'Book a Demo', body: 'Schedule a 30-minute walkthrough of our Sales Management CRM using your sales workflow.', href: '#start' },
    { icon: 'phone', title: 'Talk to an Expert', body: 'Discuss your team structure and find the right Sales CRM plan for lead management and pipeline tracking.', href: '/company/contact' },
    { icon: 'help', title: 'Watch a Demo', body: 'Explore our Sales Pipeline CRM features — lead capture, deal stages, forecasting and WhatsApp selling.', href: '#demo' },
  ],
}

const SHARED_UPGRADE_SPLIT = {
  type: 'split',
  kicker: 'GROWING BEYOND A SALES TEAM?',
  title: 'Scale Your Sales CRM into the Full Customer Platform',
  body: "Expand your Sales CRM into NNC Digital's full Customer Relationship Management Software when your business adds service, invoicing or multi-branch operations. Our Scalable CRM Software keeps every lead, deal and customer record across the upgrade.",
  bullets: [
    'Carry leads, deals, contacts and WhatsApp history forward',
    'Add invoicing, service and support modules as you grow',
    'Keep existing team logins, permissions and workflows',
    'Upgrade on the same subscription without re-onboarding',
  ],
  media: { type: 'image', src: '/showcase.jpg', alt: 'Full NNC CRM platform preview after upgrading from Sales CRM' },
  flip: true,
}

const breadcrumbFor = (label) => [
  { label: 'Home', href: '/' },
  { label: 'Products' },
  { label },
]

/* ============================== PAGES ==================================== */

export const salesPages = {
  // ------------------------------------------------------------------------
  // 1 · PRIMARY FOCUS KEYWORD · Sales CRM Software (Very High intent)
  //     Reader: buyer in evaluation mode. "Software" implies comparison
  //     search — transparent INR pricing, 1-day setup, India support,
  //     data ownership, no long contracts.
  // ------------------------------------------------------------------------
  'sales-crm-software': {
    keyword: 'sales crm software',
    angle: 'Buyer in evaluation mode — "software" implies comparison search',
    productName: 'NNC Sales CRM Software',
    metaTitle: 'Sales CRM Software in India — Features, Pricing & Demo | NNC',
    metaDescription:
      "Compare NNC Digital's Sales CRM Software for Indian teams. Lead management, sales pipelines, forecasting, WhatsApp integration, transparent INR pricing and 1-day setup.",
    breadcrumb: breadcrumbFor('Sales CRM Software'),

    hero: {
      eyebrow: 'Sales CRM Software',
      title: 'Sales CRM Software Built for Growing Teams in India',
      lead: [
        "Evaluate NNC Digital's Sales CRM Software with transparent pricing, 1-day setup and support from a team based in India. Compare features, security, integrations and billing on a single page.",
        'Our Sales Management Software combines Lead Management CRM, Sales Pipeline Software, Sales Forecasting Software and WhatsApp Sales CRM in one platform — with no long-term contracts.',
        'Backed by 10+ years of experience and 565+ delivered projects, our CRM Software for Sales is trusted by Indian businesses from 5-person startups to 200-person sales organizations.',
      ],
      ctas: heroCtas,
      media: { type: 'component', name: 'salesDashboardFlat', framed: true },
    },

    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What Buyers Compare in Sales CRM Software',
        lead: "A closer look inside NNC Digital's Sales CRM Software. Each module is designed around a question Indian sales teams ask before choosing a CRM — can it capture my leads, move my deals, forecast my revenue and work on WhatsApp?",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'leads', label: 'Lead Management', title: 'Does It Capture Every Lead?', body: "NNC Digital's Lead Management CRM pulls enquiries from WhatsApp, web forms, phone calls, paid ads and walk-ins into one inbox. Every lead has a source, an owner and a scheduled first follow-up — the groundwork most CRMs leave to the rep.", bullets: ['Multi-channel capture: WhatsApp, forms, calls, ads, walk-ins', 'Source attribution and lead-quality tagging', 'Auto-assign rules by territory, source or round-robin'], media: { type: 'component', name: 'salesLeadInbox' } },
          { key: 'pipeline', label: 'Sales Pipeline', title: 'Can It Move Deals the Way My Team Sells?', body: "NNC Digital's Sales Pipeline Management Software ships with configurable stages, drag-and-drop deal movement and weighted pipeline value. Change the sales motion without calling support — stages are yours to rename, reorder and automate.", bullets: ['Drag-and-drop deal stages tailored to your sales motion', 'Weighted pipeline value by stage probability', 'Deal owner, value and age visible at a glance'], media: { type: 'component', name: 'salesPipeline' } },
          { key: 'forecast', label: 'Forecasting', title: 'Will It Give Me a Real Revenue Forecast?', body: "NNC Digital's Sales Forecasting Software reads live pipeline data and projects revenue 3, 6 and 12 months out. Best-case, committed and worst-case views let sales managers plan hiring and cash with numbers the team actually works from — not a spreadsheet nobody trusts.", bullets: ['Live revenue forecasts updated from pipeline changes', 'Best-case, committed and worst-case scenario views', 'Team-level quota tracking against monthly targets'], media: { type: 'component', name: 'salesForecast' } },
          { key: 'whatsapp', label: 'WhatsApp Integration', title: 'Does It Work on WhatsApp — Where My Buyers Already Are?', body: "NNC Digital's WhatsApp Sales CRM logs every two-way conversation against the deal. Reply, broadcast, qualify and share quotes from inside the deal card. For Indian sales teams, WhatsApp is the primary channel — not an add-on.", bullets: ['Two-way WhatsApp inbox linked to every deal', 'Template replies, broadcast campaigns and quote sharing', 'Message history survives rep hand-offs — no lost context'], media: { type: 'component', name: 'salesWhatsApp' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Why Sales Teams Choose NNC Sales CRM Software',
        lead: [
          'Transparent INR pricing, 1-day setup and support from a team in India — the three things every CRM evaluator asks about.',
          'Our CRM Software for Sales is built around how growing Indian sales teams actually buy, deploy and run a CRM.',
        ],
        items: [
          { icon: 'pricing', title: 'Easy to Buy', body: 'Transparent INR pricing, 18% GST shown separately, monthly or annual billing — no quotes, no long-term contracts, no surprise invoices.', image: '/Sales/card1.png', imageAlt: 'Transparent pricing page for a growing Indian sales team' },
          { icon: 'rocket', title: 'Easy to Run', body: '1-day setup with CSV lead imports, pipeline configuration and team training in a single onboarding session — not a 6-week project.', image: '/Sales/card2.png', imageAlt: 'A growing sales team going live on NNC Sales CRM in a single day' },
          { icon: 'lock', title: 'Easy to Trust', body: 'Encrypted data, role-based access, daily backups and full data export — your sales records stay yours, with 10+ years of local support behind them.', image: '/Sales/card3.png', imageAlt: 'Secure, encrypted sales data with role-based access controls' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Sales CRM Software — Frequently Asked Questions',
        lead: "The most common questions from teams evaluating NNC Digital's Sales CRM Software. Covering pricing, setup time, data security, integrations and what happens after a trial.",
        items: [
          { q: 'How is NNC Sales CRM Software different from other sales CRMs?', a: "NNC Digital's Sales CRM Software combines Lead Management CRM, Sales Pipeline Software, Sales Forecasting Software and WhatsApp Sales CRM in one platform — with transparent INR pricing, 1-day setup and support from a team in India. Most competing products either skip WhatsApp, charge for forecasting as an add-on or require quote-based sales conversations." },
          { q: 'What does Sales CRM Software cost in India?', a: 'NNC Sales CRM pricing starts at Rs. 2,999 per month for the Starter plan (up to 5 users, annual billing) and Rs. 5,999 per month for the Pro plan (up to 10 users, annual billing). All prices exclude 18% GST. Monthly billing is available at a premium. No long-term contracts.' },
          { q: 'How long does it take to set up NNC Sales CRM Software?', a: 'Most teams go live in a single day. Our onboarding covers CSV lead imports, pipeline configuration, team training and WhatsApp connection in one guided session. Sales teams up to 25 reps usually finish setup inside the same working day.' },
          { q: 'Is my sales data secure with NNC Sales CRM Software?', a: 'Yes. Your data is encrypted at rest and in transit, access is role-based with per-user permissions, and daily backups are retained. You can export your sales records to spreadsheets at any time — your data stays yours, and the export takes under a minute.' },
          { q: 'Does NNC Sales CRM Software integrate with WhatsApp?', a: 'Yes. Our WhatsApp Sales CRM is built around the two-way WhatsApp Business inbox. Every conversation is logged against the lead or deal, template replies and quote-sharing work in a single tap, and broadcast campaigns support template messages compliant with WhatsApp Business API rules.' },
          { q: 'What happens after the 30-day trial?', a: 'All your pipeline, leads, deals, WhatsApp history and reports carry over automatically when you pick a plan. No re-onboarding, no data migration, no reset — just a billing choice. If you decide not to continue, you can export everything to spreadsheets before the trial ends.' },
        ],
      },
    ],

    cta: {
      title: 'Evaluate NNC Sales CRM Software for Your Team',
      sub: [
        "Compare NNC Digital's Sales CRM Software features, pricing and security against your current shortlist.",
        'Our Sales Management CRM combines Lead Management CRM, Sales Pipeline Software, Sales Forecasting Software and WhatsApp Sales CRM in one platform — no long-term contract, 30-day trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: "See What's Inside", href: '#inside' },
    },
  },

  // ------------------------------------------------------------------------
  // 2 · SECONDARY FOCUS · Sales CRM Software in India (Very High intent)
  //     Reader: India-first buyer. GST, INR, Hindi/regional support,
  //     WhatsApp Business API, local onboarding.
  // ------------------------------------------------------------------------
  'sales-crm-software-in-india': {
    keyword: 'sales crm software in india',
    angle: 'India-first — GST, INR, Hindi/regional, WhatsApp, local support',
    productName: 'NNC Sales CRM Software in India',
    metaTitle: 'Sales CRM Software in India — Built for Indian Teams | NNC',
    metaDescription:
      "Choose Sales CRM Software built for Indian businesses. NNC Digital's Sales CRM supports GST invoicing, INR pricing, WhatsApp Business API and local onboarding.",
    breadcrumb: breadcrumbFor('Sales CRM Software in India'),
    hero: {
      eyebrow: 'Sales CRM Software in India',
      title: 'Sales CRM Software in India Built for How Indian Teams Sell',
      lead: [
        "NNC Digital's Sales CRM Software is built for Indian businesses — GST invoicing, INR pricing, WhatsApp Business API and onboarding from a team in India.",
        'Our India CRM Software supports regional-language WhatsApp templates, state-wise sales territory tracking and integration with Indian payment and messaging tools.',
        'Trusted by 565+ Indian businesses across manufacturing, retail, services, healthcare and travel — backed by 10+ years of local CRM experience.',
      ],
      ctas: heroCtas,
      media: { type: 'component', name: 'salesDashboardFlat', framed: true },
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What Makes a Sales CRM India-Ready',
        lead: "NNC Digital's Sales CRM Software in India is built around the four things Indian sales teams need day-to-day — GST-ready invoicing, WhatsApp Business API, Indian payment integration and regional-language templates.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'gst', label: 'GST Invoicing', title: 'GST-Ready Invoicing Built In', body: "NNC Digital's Sales CRM generates GST-compliant invoices with CGST/SGST/IGST split by state, auto-filled HSN codes and your GSTIN on every bill. Export filings as JSON for GSTR-1 without reformatting.", bullets: ['GST-compliant invoice templates with CGST/SGST/IGST breakdown', 'Auto-calculated state-wise tax from the customer billing address', 'GSTR-1-ready JSON export for your CA or tax portal'], media: { type: 'component', name: 'salesGstInvoicing' } },
          { key: 'whatsapp', label: 'WhatsApp Business', title: 'Built on WhatsApp Business API', body: "NNC Digital's Sales CRM connects directly to WhatsApp Business API, not a reseller. Two-way messages are logged against the deal, templates are API-approved and broadcast sends respect the 24-hour window.", bullets: ['Direct WhatsApp Business API connection — no middleware reseller', 'Pre-approved template messages for quotes, reminders and follow-ups', '24-hour conversation window handled automatically'], media: { type: 'component', name: 'salesWhatsApp' } },
          { key: 'payments', label: 'Indian Payments', title: 'UPI, Razorpay and Indian Payment Links', body: "Share payment links on WhatsApp or email from inside the deal. NNC Sales CRM integrates with Razorpay for UPI, net banking and card collection — the payment status syncs back to the invoice automatically.", bullets: ['UPI, net banking and card collection via Razorpay integration', 'Payment links sent on WhatsApp or email from the deal card', 'Automatic reconciliation — paid status syncs to the invoice'], media: { type: 'component', name: 'salesIndianPayments' } },
          { key: 'regional', label: 'Regional Languages', title: 'Regional-Language WhatsApp Templates', body: "Approve and send WhatsApp templates in Hindi, Tamil, Telugu, Kannada, Malayalam, Marathi, Gujarati and Bengali. Customer replies arrive in the inbox regardless of language — your team sees the original and an auto-translated preview.", bullets: ['Approved templates in 8+ Indian languages', 'Auto-translated preview beside original replies', 'Same lead record — no language-specific pipeline split'], media: { type: 'component', name: 'salesTemplateLibrary' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Why Indian Teams Choose NNC Sales CRM Software in India',
        lead: [
          "Three things every Indian CRM buyer asks about — tax, chat and support. NNC Digital's Sales CRM is built around all three from day one.",
          'Our India Sales CRM is designed for how Indian businesses actually sell, bill and support — not an Americanized tool with a currency switch.',
        ],
        items: [
          { icon: 'pricing', title: 'GST-Ready, INR-Native', body: 'Invoices split CGST/SGST/IGST automatically by state, filings export to GSTR-1 JSON and pricing shows INR with 18% GST separated — no currency gymnastics.', image: '/Sales/card1.png', imageAlt: 'GST-compliant invoice with CGST/SGST/IGST split by state' },
          { icon: 'whatsapp', title: 'WhatsApp Business API, Native', body: 'Direct connection to WhatsApp Business API — not a reseller. Approved templates for sales, reminders and quotes in 8+ Indian languages, logged against every deal.', image: '/Sales/card2.png', imageAlt: 'WhatsApp Business messages logged against sales deals' },
          { icon: 'help', title: 'Support Team in India', body: 'Onboarding, chat and phone support from a team based in Bengaluru, Mumbai, Mysuru and Hyderabad — Monday to Saturday, 10am to 7pm IST. No night-shift ticket queues.', image: '/Sales/card3.png', imageAlt: 'NNC Digital support team based in India' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Sales CRM Software in India — Frequently Asked Questions',
        lead: "Questions Indian sales teams ask before choosing NNC Digital's Sales CRM. Covering GST, WhatsApp Business API, Indian payment integration, data residency and support.",
        items: [
          { q: 'Is NNC Sales CRM Software GST-compliant?', a: "Yes. NNC Digital generates GST-compliant invoices with CGST/SGST/IGST split by state based on your customer's billing address. HSN codes and GSTIN appear on every bill, and filings can be exported as GSTR-1-ready JSON for your CA or the GST portal." },
          { q: 'Does NNC Sales CRM use WhatsApp Business API in India?', a: 'Yes. NNC connects directly to WhatsApp Business API — not through a reseller. All template messages are pre-approved per WhatsApp Business policy, and the 24-hour conversation window is respected automatically on broadcasts.' },
          { q: 'What payment gateways does NNC Sales CRM integrate with?', a: 'NNC Sales CRM integrates with Razorpay for UPI, net banking, cards and payment links. You can share a payment link on WhatsApp from inside the deal, and when the customer pays, the invoice status updates automatically without manual reconciliation.' },
          { q: 'Where is my sales data hosted — in India or outside?', a: 'Your NNC Sales CRM data is hosted on servers inside India by default, with daily backups retained for 30 days. You own your data — export to CSV or Excel is available any time from your admin panel.' },
          { q: 'Is NNC Digital support based in India?', a: 'Yes. Our teams are based in Bengaluru, Mumbai, Mysuru and Hyderabad. Phone, chat and email support are available Monday to Saturday, 10am to 7pm IST, with onboarding from a dedicated India-based success manager.' },
          { q: 'How is the pricing shown — in USD or INR?', a: 'All pricing is shown in INR with 18% GST displayed separately. NNC Digital invoices in INR, accepts INR payments and supports annual or monthly billing — no USD conversion or cross-border payment fees.' },
        ],
      },
    ],
    cta: {
      title: 'Choose Sales CRM Software Built for India',
      sub: [
        "NNC Digital's Sales CRM Software in India combines GST invoicing, WhatsApp Business API, Indian payment integration and support from a team in India.",
        'Start your 30-day free trial — INR pricing, no credit card, no USD conversion.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: "See What's Inside", href: '#inside' },
    },
  },

  // ------------------------------------------------------------------------
  // 3 · Best Sales CRM Software (Very High intent)
  //     Reader: comparison-mode shopper. "Best" searches are shortlist
  //     builders. Lead with strong differentiators and proof.
  // ------------------------------------------------------------------------
  'best-sales-crm-software': {
    keyword: 'best sales crm software',
    angle: 'Comparison shopper — "best" searches are shortlist builders',
    productName: 'NNC Sales CRM Software',
    metaTitle: 'Best Sales CRM Software — Features, Pricing & Reviews | NNC',
    metaDescription:
      "Looking for the best Sales CRM Software? Compare NNC Digital's Sales CRM — lead management, sales pipelines, forecasting, WhatsApp integration and transparent INR pricing.",
    breadcrumb: breadcrumbFor('Best Sales CRM Software'),
    hero: {
      eyebrow: 'Best Sales CRM Software',
      title: 'The Best Sales CRM Software for Growing Teams',
      lead: [
        "NNC Digital's Sales CRM Software ranks on what sales teams actually use day-to-day — lead capture, pipeline movement, forecasting and WhatsApp follow-ups.",
        'Our Sales Management CRM wins shortlists on 1-day setup, transparent INR pricing, no long-term contracts and support from a team in India.',
        'Compare features, pricing and onboarding on one page — then book a demo with your real sales workflow.',
      ],
      ctas: heroCtas,
      media: { type: 'component', name: 'salesDashboardFlat', framed: true },
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'Why Sales Teams Shortlist NNC',
        lead: "A closer look at the four things that put NNC Digital on a Sales CRM shortlist — 1-day setup, transparent pricing, WhatsApp-native selling and a product built around how Indian sales teams actually work.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'speed', label: '1-Day Setup', title: '1-Day Setup — Not a 6-Week Project', body: "NNC Digital's Sales CRM ships with pre-configured pipelines, lead sources and WhatsApp templates. Most teams complete CSV imports, pipeline tuning and rep training in a single onboarding session — not a quarter-long project.", bullets: ['Pre-configured sales pipeline with editable stages', 'CSV lead and contact import in minutes', 'Guided team training in one 2-hour session'], media: { type: 'component', name: 'salesOnboardingSetup' } },
          { key: 'pricing', label: 'Transparent Pricing', title: 'Transparent Pricing — Not a Sales Call', body: 'Pricing is on the page — Rs. 2,999 per month Starter and Rs. 5,999 per month Pro, annual billing, 18% GST shown separately. No quotes, no NDA, no sales rep required to see the number.', bullets: ['Pricing listed on the website — no quote-based discovery', 'No long-term contract — leave any month', '30-day free trial, no credit card required'], media: { type: 'component', name: 'salesPricingPlans' } },
          { key: 'whatsapp', label: 'WhatsApp-Native', title: 'WhatsApp Selling, Built In', body: "Most CRMs treat WhatsApp as a third-party add-on. NNC Digital's Sales CRM connects directly to WhatsApp Business API — every conversation lives on the deal, every template is pre-approved and every broadcast is logged.", bullets: ['Direct WhatsApp Business API — no reseller middleware', 'Templates and broadcasts logged against the deal', 'Replies route to the deal owner automatically'], media: { type: 'component', name: 'salesWhatsApp' } },
          { key: 'india', label: 'India-First', title: 'Built for India — Not Localized From a US Tool', body: 'Pipeline stages, reports and workflows match how Indian sales teams actually sell. GST invoicing, INR pricing, Indian payment gateways and regional-language templates are built in, not bolted on.', bullets: ['GST-ready invoicing with CGST/SGST/IGST breakdown', 'Razorpay payments and UPI links from the deal card', 'Support team based in India — not an overseas ticket queue'], media: { type: 'component', name: 'salesGstInvoicing' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Sales Teams Call NNC the Best',
        lead: [
          'The three things that move NNC Digital from a shortlist candidate to a chosen vendor — speed to value, pricing honesty and local relevance.',
          'Our Sales CRM Software wins buyer shortlists on what matters day-to-day, not on a feature-count race.',
        ],
        items: [
          { icon: 'rocket', title: 'Fastest Time to Value', body: '1-day setup means your sales team is working in NNC inside the same week you signed up — not six weeks later after a long implementation.', image: '/Sales/card1.png', imageAlt: 'A sales team going live on NNC Sales CRM in one day' },
          { icon: 'pricing', title: 'Honest About Pricing', body: 'The price is on the website. The GST is called out. There is no long-term contract. You know what you pay before you book the demo.', image: '/Sales/card2.png', imageAlt: 'Transparent published pricing with GST called out' },
          { icon: 'help', title: 'Built for Indian Buyers', body: 'WhatsApp Business API, GST invoicing, Razorpay integration and a support team in India — the specifics that matter to Indian sales teams.', image: '/Sales/card3.png', imageAlt: 'Built-in India-specific features in NNC Sales CRM' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Best Sales CRM Software — Frequently Asked Questions',
        lead: 'Questions buyers ask when building a Sales CRM Software shortlist. How to evaluate, what to compare, what to watch out for and how NNC Digital stacks up.',
        items: [
          { q: 'What makes a Sales CRM the best for a growing business?', a: 'Speed to value, pricing transparency, WhatsApp support and a product built around the way your team actually sells. NNC Digital focuses on these four — 1-day setup, published INR pricing, native WhatsApp Business API and India-specific workflows — rather than a feature-count race.' },
          { q: 'How should I evaluate different Sales CRM Software options?', a: "Set up a demo with your actual sales workflow, not a sales-rep-driven scripted walk-through. Import 10-20 of your real leads, run a week of real work, measure how fast your reps adopt it and how much admin time it saves. NNC Digital's 30-day free trial is built for exactly this kind of hands-on evaluation." },
          { q: 'What should I watch out for when choosing a Sales CRM?', a: 'Long-term contracts, quote-based pricing, per-feature upsells and overseas-only support are the biggest hidden costs. Also watch out for CRMs that charge extra for WhatsApp or forecasting — in NNC Sales CRM both are built in.' },
          { q: 'Why do Indian sales teams choose NNC Sales CRM Software?', a: 'Three reasons — WhatsApp Business API support is native (not an add-on), pricing is INR-first with GST called out, and support is from a team based in India. These are the three gaps in most Americanized CRM tools.' },
          { q: 'How long does it take to switch from my current Sales CRM?', a: 'Most teams switch to NNC Sales CRM inside a single week. CSV imports pull your existing contacts, deals and WhatsApp history into NNC in a single onboarding session. Your old CRM stays available in read-only until you decide to cut over fully.' },
          { q: 'Is there a free trial of NNC Sales CRM Software?', a: 'Yes. 30 days free, full product, no credit card required. The trial includes onboarding support, sample data imports and a dedicated success manager — so you can evaluate NNC against your shortlist with your actual workflow.' },
        ],
      },
    ],
    cta: {
      title: 'Add NNC Sales CRM Software to Your Shortlist',
      sub: [
        'If you are evaluating Sales CRM Software, start with the three things that matter day one — 1-day setup, transparent INR pricing and WhatsApp-native selling.',
        "NNC Digital's Sales CRM Software combines all three with a 30-day free trial and no long-term contract.",
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: "See What's Inside", href: '#inside' },
    },
  },

  // ------------------------------------------------------------------------
  // 4 · Sales Management Software (Very High intent)
  //     Reader: sales leader / owner. Managing the whole sales function —
  //     dashboards, reports, team structure, review meetings.
  // ------------------------------------------------------------------------
  'sales-management-software': {
    keyword: 'sales management software',
    angle: 'Sales leader / owner — managing the whole function, review meetings',
    productName: 'NNC Sales Management Software',
    metaTitle: 'Sales Management Software for Sales Leaders | NNC Digital',
    metaDescription:
      "Manage sales teams, pipelines and performance with NNC Digital's Sales Management Software. Live dashboards, team scorecards, forecasting and WhatsApp selling in one platform.",
    breadcrumb: breadcrumbFor('Sales Management Software'),
    hero: {
      eyebrow: 'Sales Management Software',
      title: 'Sales Management Software That Runs Your Weekly Review',
      lead: [
        "NNC Digital's Sales Management Software gives sales leaders the dashboards, scorecards and pipeline view they need for weekly reviews — without chasing reps for updates.",
        'Our Sales Management CRM combines Sales Performance Tracking, Sales Pipeline Management Software and Sales Forecasting Software in one workspace.',
        'Built for sales owners who need to know what the team sold, what is slipping and what the next quarter looks like — in one place.',
      ],
      ctas: heroCtas,
      media: { type: 'component', name: 'salesDashboardFlat', framed: true },
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What Sales Management Looks Like in NNC',
        lead: "NNC Digital's Sales Management Software gives sales leaders the four views they ask for every week: a live dashboard, team scorecards, a weekly review workspace and a company-wide pipeline.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'dashboards', label: 'Live Dashboards', title: 'One Live Dashboard, Not Twelve Tabs', body: "NNC Digital's Live Dashboard opens with revenue booked this month, pipeline value this quarter and deals closing this week. Every number updates in real time from the underlying deals, so you never ask a rep for a number again.", bullets: ['Revenue, pipeline and conversion refreshed from every deal movement', 'Drill down from dashboard tile to individual deal in two clicks', 'Share a view URL with your team or board'], media: { type: 'component', name: 'salesForecast' } },
          { key: 'scorecards', label: 'Team Scorecards', title: 'See Who Sold, Who Called, Who Closed', body: 'Weekly scorecards show every rep against their monthly quota, calls logged, meetings booked and deals closed. Reps see themselves against the team average; managers see everyone against target.', bullets: ['Per-rep quota attainment updated daily', 'Activity counts (calls, meetings, demos, proposals) with trend', 'Rep-visible leaderboard builds friendly competition'], media: { type: 'component', name: 'salesTeamDashboard' } },
          { key: 'review', label: 'Weekly Review', title: 'Walk Into Monday Ready', body: 'The Weekly Review workspace pre-builds the deck for your Monday meeting: top 5 deals closing, top 5 at risk, team activity vs last week, forecast change vs last week. No prep work on Sunday night.', bullets: ['Top-5 closing and top-5 at-risk deals auto-surfaced', 'Weekly forecast delta: committed up or down vs last week', 'Export the review view to PDF for board or investor updates'], media: { type: 'component', name: 'salesActivityFeed' } },
          { key: 'company', label: 'Company Pipeline', title: 'See the Whole Pipeline on One Screen', body: 'Company Pipeline view shows every deal, every rep, every stage on one board. Filter by territory, product, deal size or source. Spot imbalances in the pipeline before they show up in the forecast.', bullets: ['Multi-rep visual pipeline on one screen', 'Filter by territory, product, source or deal size', 'Pipeline balance warnings: too many deals in one stage'], media: { type: 'component', name: 'salesPipeline' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Sales Leaders Choose NNC',
        lead: [
          'The three jobs sales leaders need software to do: show the number now, show who is making it happen and give the forecast owners can plan on.',
          'Our Sales Management CRM delivers all three on one platform, without a BI tool bolted on top.',
        ],
        items: [
          { icon: 'reports', title: 'One Dashboard for Monday Reviews', body: 'Revenue, pipeline, conversion and forecast on one live view. No Excel refresh, no rep nag, no manual aggregation.', image: '/Sales/card1.png', imageAlt: 'Monday-ready sales dashboard with revenue and forecast' },
          { icon: 'users', title: 'Scorecards Without Spreadsheet Chasing', body: 'Per-rep quota, activity and deal data update automatically. Reps see themselves on the leaderboard. Managers see gaps.', image: '/Sales/card2.png', imageAlt: 'Rep scorecards with quota attainment tracked live' },
          { icon: 'forecast', title: 'Forecast You Can Plan Hiring On', body: 'Committed, best-case and worst-case revenue projected 3, 6 and 12 months out from live pipeline data. Numbers the whole team works from.', image: '/Sales/card3.png', imageAlt: 'Live revenue forecast for sales planning' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Sales Management Software, Frequently Asked Questions',
        lead: "Questions sales leaders ask before adopting Sales Management Software. What it tracks, how it supports review meetings, and how it's different from a basic Sales CRM.",
        items: [
          { q: 'What does Sales Management Software actually do?', a: 'Sales Management Software gives sales leaders a single workspace for tracking revenue, pipeline, team performance and forecasts. NNC Digital combines a live dashboard, per-rep scorecards, a Weekly Review workspace and a company-wide pipeline view on one platform.' },
          { q: 'Can I run my weekly sales review directly from NNC?', a: 'Yes. The Weekly Review workspace pre-builds a meeting-ready view with top deals closing, top deals at risk, team activity vs last week and forecast change vs last week. Export the review to PDF for board or investor updates.' },
          { q: 'How does Sales Management Software help me spot underperformers?', a: 'Per-rep scorecards show quota attainment, calls, meetings and closed deals, updated daily. The rep-visible leaderboard builds friendly competition; manager-side filters surface reps slipping against target before the end of the month.' },
          { q: 'Does it show me a company-wide sales view?', a: 'Yes. The Company Pipeline view shows every deal across every rep and territory on one screen. Filter by product, source, deal size or state. Spot pipeline imbalances before they show up in the forecast.' },
          { q: 'Can I export sales data to Excel for board reporting?', a: 'Yes. Every dashboard, scorecard and pipeline report exports to CSV or Excel in one click. You can also export the Weekly Review workspace to PDF for board decks and investor updates.' },
          { q: 'How is Sales Management Software different from a Sales CRM?', a: 'A Sales CRM is built around individual rep workflows: capturing leads, moving deals, logging calls. Sales Management Software is built around the leader: the dashboards, scorecards and forecasts that run weekly reviews and quarterly planning. NNC Digital includes both in one platform.' },
        ],
      },
    ],
    cta: {
      title: 'Run Your Weekly Sales Review from NNC',
      sub: [
        "NNC Digital's Sales Management Software gives sales leaders the dashboards, scorecards and forecast views they need every week, without chasing reps for spreadsheet updates.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: "See What's Inside", href: '#inside' },
    },
  },

  // ------------------------------------------------------------------------
  // 5 · Sales Pipeline Management Software (Very High intent)
  //     Reader: pipeline-focused ops. Stages, velocity, deal flow, Kanban.
  // ------------------------------------------------------------------------
  'sales-pipeline-management-software': {
    keyword: 'sales pipeline management software',
    angle: 'Pipeline ops — stages, velocity, Kanban board, weighted forecast',
    productName: 'NNC Sales Pipeline Management Software',
    metaTitle: 'Sales Pipeline Management Software with Kanban | NNC Digital',
    metaDescription:
      "Manage sales stages, deal velocity and weighted pipeline value with NNC Digital's Sales Pipeline Management Software. Visual Kanban board for growing sales teams.",
    breadcrumb: breadcrumbFor('Sales Pipeline Management Software'),
    hero: {
      eyebrow: 'Sales Pipeline Management Software',
      title: 'Sales Pipeline Management Software Your Reps Actually Use',
      lead: [
        "NNC Digital's Sales Pipeline Management Software gives every rep a clear visual board of what to work next — and gives managers the weighted forecast underneath.",
        'Our Pipeline CRM Software supports configurable stages, drag-and-drop deal movement, probability-weighted values and age-based alerts for stalled deals.',
        'Change the sales motion without calling support — stages are yours to rename, reorder and automate.',
      ],
      ctas: heroCtas,
      media: { type: 'component', name: 'salesDashboardFlat', framed: true },
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'How NNC Runs Your Sales Pipeline',
        lead: "A visual Kanban board, configurable stages, deal velocity tracking and weighted pipeline value. The four pipeline capabilities NNC Digital's Sales Pipeline Management Software ships out of the box.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'kanban', label: 'Kanban Board', title: 'Drag-and-Drop Pipeline Board', body: 'The pipeline board is the rep home screen. Deals are cards, stages are columns, dragging moves stages. Deal owner, value, age and next action are visible without opening the card.', bullets: ['Deal cards show owner, value, age and next action at a glance', 'Drag deals between stages to log progress in one gesture', 'Color-coded deal temperature from hot to cold'], media: { type: 'component', name: 'salesPipeline' } },
          { key: 'stages', label: 'Configurable Stages', title: 'Pipeline Stages You Actually Use', body: 'Rename stages, reorder them, add new ones, retire old ones. Your sales motion drives the pipeline, not a pre-baked template. Admins change stages without calling support.', bullets: ['Create unlimited custom stages per pipeline', 'Multiple pipelines for inside sales, field sales and partner sales', 'Stage-level automation: trigger reminders and emails on stage change'], media: { type: 'component', name: 'salesAutomationRules' } },
          { key: 'velocity', label: 'Deal Velocity', title: 'See What Is Moving and What Is Stuck', body: 'Each deal shows its age in the current stage. Deals that sit past the stage target age get flagged. Managers see pipeline velocity trends by stage, product and rep.', bullets: ['Automatic alerts on deals stuck past the stage target age', 'Velocity report: average days per stage by rep and product', 'Stage conversion rates, stage by stage'], media: { type: 'component', name: 'salesActivityFeed' } },
          { key: 'weighted', label: 'Weighted Forecast', title: 'Weighted Pipeline Value, Not Just a Total', body: 'Every stage carries a probability weight. Pipeline value is weighted by stage probability so a Negotiation deal counts more than a New Lead. Owners see realistic revenue, not hopeful totals.', bullets: ['Per-stage close probability drives the weighted value', 'Best-case, committed and worst-case pipeline views', 'Historical close-rate learning per rep over time'], media: { type: 'component', name: 'salesForecastScenarios' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Things NNC Pipeline Software Does Better',
        lead: [
          'The three capabilities pipeline-focused buyers compare across vendors: configurability, velocity tracking and weighted forecasts.',
          'NNC Digital ships all three out of the box, with no add-on modules or quote-based upgrades.',
        ],
        items: [
          { icon: 'pipeline', title: 'Pipelines Admins Configure', body: 'Rename stages, reorder, retire, add new. Multiple pipelines for inside sales, field sales and partners. No support ticket, no professional services bill.', image: '/Sales/card1.png', imageAlt: 'Admins configuring sales pipeline stages without code' },
          { icon: 'help', title: 'Stuck Deal Alerts', body: 'Deals past their stage target age surface automatically. Managers see pipeline velocity trends; reps see which deals to call today. Nothing sits silently.', image: '/Sales/card2.png', imageAlt: 'Alert surfacing a stuck sales deal' },
          { icon: 'forecast', title: 'Weighted Pipeline Value', body: 'Weighted by stage probability from day one. Best-case, committed and worst-case forecasts update as deals move. Owners get real numbers, not totals.', image: '/Sales/card3.png', imageAlt: 'Weighted pipeline forecast across best/committed/worst cases' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Sales Pipeline Management Software, Frequently Asked Questions',
        lead: 'Questions sales teams ask before adopting a Sales Pipeline Management Software. What it does, how to configure it and how it compares to a full CRM.',
        items: [
          { q: 'What is a sales pipeline and why do I need software for it?', a: "A sales pipeline is the ordered set of stages every deal passes through, from first contact to close. Without software, teams manage pipelines in spreadsheets that go stale by Monday morning. NNC Digital's Sales Pipeline Management Software keeps every deal live, every stage visual and every forecast weighted." },
          { q: 'Can I customize the pipeline stages for my sales motion?', a: 'Yes. Rename, reorder, retire and add stages without a developer. Create multiple pipelines for inside sales, field sales and channel partners. Stage-level automation (reminders, emails, hand-offs) triggers on stage change.' },
          { q: 'How do I spot deals that are stuck in the pipeline?', a: 'Each stage has a target age; deals past that age surface automatically on a Stuck Deals list. Managers see pipeline velocity trends by rep, stage, product and source. Reps see which deals to call today, right on the pipeline board.' },
          { q: 'What is weighted pipeline value?', a: 'Weighted pipeline value multiplies each deal\'s amount by the close probability of its current stage. A deal worth Rs. 10 lakh in a 60% probability stage counts as Rs. 6 lakh in weighted value. Weighted value is a more honest pipeline number than raw total.' },
          { q: 'Can reps see the same pipeline as managers?', a: 'Yes. Reps see their own pipeline by default and can switch to the team pipeline view. Managers see every pipeline. Rep-visible leaderboards on the board create friendly competition without forcing reps into manager views.' },
          { q: 'How is Pipeline Management Software different from a full Sales CRM?', a: 'A full Sales CRM includes lead capture, WhatsApp messaging, forecasting, scorecards and reports. Pipeline Management Software focuses specifically on the deal pipeline. NNC Digital includes full Sales CRM capability on every plan: Pipeline Management is a core module, not a separate product.' },
        ],
      },
    ],
    cta: {
      title: 'Get Your Sales Pipeline Moving with NNC',
      sub: [
        "NNC Digital's Sales Pipeline Management Software gives every rep a visual Kanban board, every manager a weighted forecast and every admin configurable stages. All on one platform.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: "See What's Inside", href: '#inside' },
    },
  },

  // ------------------------------------------------------------------------
  // 6 · Sales Lead Management Software (High intent)
  //     Reader: lead-flow owner. Capture → qualify → assign → nurture.
  //     Heavy on sources, auto-routing, hot/warm/cold.
  // ------------------------------------------------------------------------
  'sales-lead-management-software': {
    keyword: 'sales lead management software',
    angle: 'Lead-flow owner — capture → qualify → assign → nurture',
    productName: 'NNC Sales Lead Management Software',
    metaTitle: 'Sales Lead Management Software in India | NNC Digital',
    metaDescription:
      "Capture, qualify and route every sales lead with NNC Digital's Sales Lead Management Software. Multi-channel inbox, auto-assignment and WhatsApp follow-ups.",
    breadcrumb: breadcrumbFor('Sales Lead Management Software'),
    hero: {
      eyebrow: 'Sales Lead Management Software',
      title: 'Sales Lead Management Software from Capture to Close',
      lead: [
        "NNC Digital's Sales Lead Management Software pulls every enquiry from WhatsApp, forms, phone calls and ads into one inbox — with sources, owners and follow-ups automated.",
        'Our Lead Tracking CRM organizes hot, warm and cold leads so sales teams respond faster and lose fewer opportunities.',
        'Built for Indian teams whose leads arrive on WhatsApp, Just Dial, Google Ads and phone calls — in parallel.',
      ],
      ctas: heroCtas,
      media: { type: 'component', name: 'salesDashboardFlat', framed: true },
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'How NNC Manages Your Sales Leads',
        lead: "NNC Digital's Sales Lead Management Software captures leads from every channel, qualifies them, auto-assigns them to the right rep and keeps the follow-up cadence running until the deal closes.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'capture', label: 'Multi-Channel Capture', title: 'Every Channel, One Inbox', body: 'Leads from WhatsApp Business, web forms, phone calls, Google Ads, JustDial, IndiaMART and walk-ins flow into one unified inbox. Source and campaign tags attach automatically so you know what is working.', bullets: ['WhatsApp Business inbox, web forms and call logs in one place', 'Automatic source attribution: ads, organic, JustDial, IndiaMART, referral', 'Walk-in leads captured by rep via the mobile app'], media: { type: 'component', name: 'salesLeadInbox' } },
          { key: 'qualify', label: 'Lead Qualification', title: 'Separate Hot from Warm from Cold', body: 'Tag leads as Hot, Warm or Cold with lead scoring based on source, response time and engagement. The reps work the hot list first; the nurture sequence works the warm list quietly.', bullets: ['Hot / Warm / Cold tags with per-tag SLA timers', 'Lead scoring from source, response, engagement signals', 'Cold leads enter a long-cycle nurture sequence automatically'], media: { type: 'component', name: 'salesLeadScoring' } },
          { key: 'assign', label: 'Auto-Assignment', title: 'Right Lead to the Right Rep', body: 'Auto-assignment rules route leads by territory, source, product interest or round-robin. A new lead from Bengaluru goes to the inside sales rep for Bengaluru, a WhatsApp enquiry on a specific product goes to that product owner.', bullets: ['Rules by territory, source, product or round-robin', 'SLA timers alert managers when a lead is unanswered', 'Escalation routes to backup rep after SLA breach'], media: { type: 'component', name: 'salesAutomationRules' } },
          { key: 'nurture', label: 'Lead Nurture', title: 'Follow-Ups That Actually Happen', body: 'Automated follow-up cadences on WhatsApp and email keep cold leads warm. Reps approve template sends, reply in two taps and watch nurture sequences bring leads back when they are ready.', bullets: ['Pre-built WhatsApp follow-up cadences for 7, 15, 30, 60 day lead ages', 'Template library for common scenarios: no-reply, quote shared, demo done', 'Cadence pauses automatically when the lead replies'], media: { type: 'component', name: 'salesNurtureCadence' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Sales Teams Stop Losing Leads',
        lead: [
          'The three failure modes of lead management: leads lost on arrival, leads sitting unanswered, leads going cold without nurture.',
          'NNC Digital addresses each one with capture, assignment and nurture working together on one platform.',
        ],
        items: [
          { icon: 'pipeline', title: 'Every Channel, One Inbox', body: 'WhatsApp, forms, calls, Google Ads, JustDial, IndiaMART and walk-ins all land in the same lead inbox with source tagged automatically.', image: '/Sales/card1.png', imageAlt: 'Unified lead inbox across every capture channel' },
          { icon: 'help', title: 'Nothing Falls Through the Cracks', body: 'Auto-assignment plus SLA timers mean every lead has an owner and a response clock. Unanswered leads escalate before they go cold.', image: '/Sales/card2.png', imageAlt: 'Lead SLA timer and escalation alert' },
          { icon: 'whatsapp', title: 'Cold Leads Warmed Automatically', body: 'WhatsApp and email nurture cadences run quietly in the background. When a cold lead replies, the cadence pauses and the rep gets alerted.', image: '/Sales/card3.png', imageAlt: 'Automated WhatsApp nurture sequence warming cold leads' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Sales Lead Management Software, Frequently Asked Questions',
        lead: 'Questions sales teams ask before adopting Sales Lead Management Software. Capture, qualification, assignment, nurture and how NNC Digital stacks up.',
        items: [
          { q: 'What is Sales Lead Management Software?', a: 'Sales Lead Management Software captures, qualifies, assigns and nurtures sales leads from first contact to the point they become a sales opportunity. NNC Digital combines a multi-channel inbox, lead scoring, auto-assignment and WhatsApp nurture cadences on one platform.' },
          { q: 'Which channels can NNC capture sales leads from?', a: 'WhatsApp Business, web forms, phone calls, Google Ads, Meta Ads, JustDial, IndiaMART, referral links and walk-ins captured via the rep mobile app. Source attribution tags every lead automatically so you know which channel is converting.' },
          { q: 'How does automatic sales lead assignment work?', a: 'You define rules once. Leads route by territory (state or city), source (WhatsApp, Ads, JustDial), product interest or round-robin. SLA timers alert managers when a lead is unanswered; after the SLA breach, the lead escalates to a backup rep.' },
          { q: 'What is lead scoring and does NNC do it?', a: 'Lead scoring assigns every lead a numeric score based on source quality, response time, engagement (opens, clicks, WhatsApp replies) and profile data. Higher-scoring leads surface first on the rep dashboard. NNC Digital includes rule-based lead scoring on every plan.' },
          { q: 'Can I set up automated follow-ups on WhatsApp?', a: 'Yes. Pre-built WhatsApp follow-up cadences target 7, 15, 30 and 60 day cold-lead ages with pre-approved WhatsApp Business templates. Reps approve sends in one tap. When the lead replies, the cadence pauses automatically.' },
          { q: 'How is Sales Lead Management Software different from a full Sales CRM?', a: 'Sales Lead Management Software focuses on the pre-opportunity phase: capture to qualified lead. A full Sales CRM adds pipeline, forecasting, quote-to-cash and post-sale service. NNC Digital includes full Sales CRM capability on every plan, with Lead Management as a core module.' },
        ],
      },
    ],
    cta: {
      title: 'Stop Losing Sales Leads with NNC',
      sub: [
        "NNC Digital's Sales Lead Management Software captures every enquiry, routes it to the right rep and keeps the follow-up running until the lead buys or opts out.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: "See What's Inside", href: '#inside' },
    },
  },

  // ------------------------------------------------------------------------
  // 7 · Sales Automation Software (High intent)
  //     Reader: workflow-focused buyer. Automate reminders, templates,
  //     stage hand-offs. "Stop doing the busywork."
  // ------------------------------------------------------------------------
  'sales-automation-software': {
    keyword: 'sales automation software',
    angle: 'Workflow buyer — automate reminders, templates, stage hand-offs',
    productName: 'NNC Sales Automation Software',
    metaTitle: 'Sales Automation Software with Workflows | NNC Digital',
    metaDescription:
      "Automate reminders, follow-ups and sales hand-offs with NNC Digital's Sales Automation Software. Rule-based workflows, WhatsApp templates and triggered alerts.",
    breadcrumb: breadcrumbFor('Sales Automation Software'),
    hero: {
      eyebrow: 'Sales Automation Software',
      title: 'Sales Automation Software to Cut the Busywork',
      lead: [
        "NNC Digital's Sales Automation Software triggers reminders, WhatsApp templates and stage hand-offs automatically — so reps spend more time selling and less time copy-pasting status updates.",
        'Our Workflow Automation CRM turns routine parts of your sales process into background rules the system runs for you.',
        'Set it up once in an afternoon. Save every rep an hour a day, every day.',
      ],
      ctas: heroCtas,
      media: { type: 'component', name: 'salesDashboardFlat', framed: true },
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What NNC Automates for Your Sales Team',
        lead: "NNC Digital's Sales Automation Software runs the routine parts of your sales process in the background: follow-up reminders, template sends, stage hand-offs and lead routing. Your reps focus on selling.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'reminders', label: 'Follow-Up Reminders', title: 'Never Forget to Follow Up', body: 'Every deal stage carries a follow-up SLA. Reps get a reminder on the mobile app before the SLA breaches; managers see a list of deals where the reminder was ignored.', bullets: ['SLA timers per pipeline stage', 'Mobile push alerts before the follow-up is due', 'Manager dashboard shows missed follow-ups for the day'], media: { type: 'component', name: 'salesNurtureCadence' } },
          { key: 'templates', label: 'Templates in One Tap', title: 'WhatsApp and Email in One Tap', body: 'A template library covers the common moments: first reply, quote shared, demo booked, follow-up ping, invoice reminder, thank you. Reps tap a template, personalize two fields, send.', bullets: ['WhatsApp Business templates pre-approved per API policy', 'Email templates with merge fields for name, company, deal value', 'Per-stage template suggestions that match the current deal state'], media: { type: 'component', name: 'salesTemplateLibrary' } },
          { key: 'handoffs', label: 'Stage Hand-Offs', title: 'Hand-Offs That Keep Context', body: 'When a deal moves between reps (inside sales to field sales, account exec to account manager), the full WhatsApp history, notes and attachments move with it. No context lost, no customer repeat.', bullets: ['Automatic hand-off on stage change or team move', 'WhatsApp history, call logs and notes travel with the deal', 'Welcome message auto-sent by the new owner, pre-approved'], media: { type: 'component', name: 'salesActivityFeed' } },
          { key: 'routing', label: 'Lead Routing Rules', title: 'Right Lead, Right Rep, Automatically', body: 'Set rules by territory, source, product or round-robin, change them from an admin screen without a developer. Leads route in real time; SLA timers alert when a rep sits on a new lead too long.', bullets: ['Routing rules changed by admins without code', 'Real-time lead assignment at capture', 'Backup assignment if the primary rep is out of office'], media: { type: 'component', name: 'salesAutomationRules' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Ways Sales Automation Saves Rep Time',
        lead: [
          'Reps waste hours each week on follow-ups, templates and hand-offs. NNC Digital automates the routine parts so reps spend more time selling.',
          'Our Workflow Automation CRM handles the busywork in the background, with reps only in the loop when a human decision is needed.',
        ],
        items: [
          { icon: 'help', title: 'Reminders That Nudge, Not Nag', body: 'SLA timers per stage, mobile push before follow-up is due, missed-follow-up alerts for managers. Reps always know the next move.', image: '/Sales/card1.png', imageAlt: 'SLA-driven follow-up reminders' },
          { icon: 'whatsapp', title: 'Templates In One Tap', body: 'WhatsApp Business and email templates for every stage. Reps tap, personalize two fields and send. Admin-approved, API-compliant.', image: '/Sales/card2.png', imageAlt: 'One-tap WhatsApp and email templates' },
          { icon: 'rocket', title: 'Hand-Offs With Context', body: 'Deals move between reps with full WhatsApp history, call logs and notes. The new owner starts with the full picture; the customer does not repeat the story.', image: '/Sales/card3.png', imageAlt: 'Context-preserving deal hand-off' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Sales Automation Software, Frequently Asked Questions',
        lead: 'Questions sales teams ask before adopting Sales Automation Software. What it automates, how to set it up, and how it avoids feeling robotic to customers.',
        items: [
          { q: 'What is Sales Automation Software?', a: 'Sales Automation Software automates the routine parts of the sales workflow: follow-up reminders, template sends, stage hand-offs, lead routing and reporting. NNC Digital runs all of these in the background, with reps only in the loop when a human decision is needed.' },
          { q: 'What can NNC Sales CRM automate for my team?', a: 'Follow-up SLA reminders, WhatsApp and email template sends, stage-change hand-offs with full context transfer, lead routing by territory or source, nurture cadences for cold leads and invoice reminders. All configured from an admin screen, no code required.' },
          { q: 'Do I need technical skills to set up sales automations?', a: 'No. Automations are configured through a visual admin screen: pick a trigger (stage change, SLA breach, lead captured), pick an action (send template, assign rep, create task), set conditions. Most workflows are set up by a sales ops lead in an afternoon.' },
          { q: 'Will sales automation annoy my customers?', a: 'Only if you let it. NNC Sales CRM pauses automated cadences the moment a customer replies, and every WhatsApp template is pre-approved under WhatsApp Business policy (which blocks spammy templates at the API level). Reps can also pause any cadence per deal.' },
          { q: 'Can I pause automations for specific deals?', a: 'Yes. Any deal can be set to Manual Mode, which pauses all automated reminders, template sends and nurture cadences for that one deal. Useful for high-touch enterprise deals or VIP accounts.' },
          { q: 'How is Sales Automation Software different from a full Sales CRM?', a: 'Sales Automation Software focuses on workflow rules and triggered actions. A full Sales CRM adds lead capture, pipeline management, forecasting, reporting and the underlying CRM database. NNC Digital includes full Sales CRM capability on every plan, with Automation as a built-in module.' },
        ],
      },
    ],
    cta: {
      title: 'Automate the Busywork and Sell More',
      sub: [
        "NNC Digital's Sales Automation Software runs follow-ups, templates, hand-offs and routing in the background. Your reps spend more time selling, less time copy-pasting.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: "See What's Inside", href: '#inside' },
    },
  },

  // ------------------------------------------------------------------------
  // 8 · Sales Tracking Software (High intent)
  //     Reader: manager / review-meeting view. Rep activity, scorecards,
  //     call and meeting logs.
  // ------------------------------------------------------------------------
  'sales-tracking-software': {
    keyword: 'sales tracking software',
    angle: 'Manager view — rep activity, scorecards, review meetings',
    productName: 'NNC Sales Tracking Software',
    metaTitle: 'Sales Tracking Software for Sales Managers | NNC Digital',
    metaDescription:
      "Track reps, deals and sales activities with NNC Digital's Sales Tracking Software. Live dashboards, team scorecards and call/meeting logs for weekly reviews.",
    breadcrumb: breadcrumbFor('Sales Tracking Software'),
    hero: {
      eyebrow: 'Sales Tracking Software',
      title: 'Sales Tracking Software for Teams That Report Weekly',
      lead: [
        "NNC Digital's Sales Tracking Software shows what each rep sold, called and closed — live, without chasing spreadsheets on Monday morning.",
        'Our Sales Performance Tracking CRM gives managers the review-meeting view and reps the self-service scoreboard in one place.',
        'Live dashboards update from every deal movement, call log and WhatsApp conversation — so the team meeting opens with facts, not finger-pointing.',
      ],
      ctas: heroCtas,
      media: { type: 'component', name: 'salesDashboardFlat', framed: true },
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What NNC Tracks for Sales Managers',
        lead: "NNC Digital's Sales Tracking Software gives managers visibility into what every rep does, without turning review meetings into interrogation. Activity, scorecards, deal progress and call logs update automatically.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'activity', label: 'Activity Tracking', title: 'See What Every Rep Did Today', body: 'NNC Sales CRM logs every call made, meeting attended, email sent, WhatsApp replied and demo delivered against the deal and the rep. Activity feeds update in real time from the mobile app and the WhatsApp Business inbox.', bullets: ['Calls, meetings, emails and WhatsApp replies tracked automatically', 'Field-sales check-ins logged from the mobile app with location', 'Activity by rep, by day, by stage filtered in one click'], media: { type: 'component', name: 'salesActivityFeed' } },
          { key: 'scorecards', label: 'Rep Scorecards', title: 'Scorecards That Reps See Too', body: 'Every rep gets a scorecard with quota attainment, win rate, average deal size, average sales cycle and activity volume. Reps see themselves against the team average; managers see everyone against target.', bullets: ['Quota attainment % updated daily', 'Win rate, average deal size, average sales cycle', 'Rep-visible leaderboard with friendly team competition'], media: { type: 'component', name: 'salesTeamDashboard' } },
          { key: 'deals', label: 'Deal Progress', title: 'Track Every Deal From New to Won', body: 'Every deal carries a timeline: stages moved through, dates of movement, activities logged, decisions made. Managers can replay the deal story without asking the rep for a status update.', bullets: ['Stage-change history per deal with dates and owners', 'Stuck-deal alerts when a deal sits past the stage target age', 'Deal timeline exportable as a narrative to a Word document'], media: { type: 'component', name: 'salesPipeline' } },
          { key: 'calls', label: 'Call & Meeting Logs', title: 'Calls and Meetings, Logged Without Ask', body: 'Phone calls logged from the dialer, meetings pulled from the calendar, outcomes captured in a two-tap note template. The log is the proof of activity without the overhead of logging.', bullets: ['Dialer integration logs calls to the deal automatically', 'Calendar sync pulls meetings into the deal timeline', 'Two-tap meeting outcome notes with pre-set templates'], media: { type: 'component', name: 'salesActivityFeed' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Sales Managers Choose NNC',
        lead: [
          'Managers need visibility, reps need trust, and both need review meetings that take 30 minutes not 3 hours.',
          'NNC Sales Tracking Software gives managers the dashboards and gives reps the control. Everyone walks into the review with the same numbers.',
        ],
        items: [
          { icon: 'help', title: 'Activity Visible, Not Micromanaged', body: 'Calls, meetings and WhatsApp replies log automatically from the mobile app and dialer. Managers see activity patterns, not keystroke counts.', image: '/Sales/card1.png', imageAlt: 'Visible but non-intrusive sales activity tracking' },
          { icon: 'users', title: 'Scorecards Build Competition', body: 'Reps see themselves on the leaderboard. Friendly competition beats quarterly pep talks. Managers see the gaps before quota is missed.', image: '/Sales/card2.png', imageAlt: 'Sales rep leaderboard with quota attainment' },
          { icon: 'rocket', title: '1:1s Prep Themselves', body: 'Scorecards, activity feeds and deal timelines populate automatically. Walk into the 1:1 with the data, spend the meeting on coaching.', image: '/Sales/card3.png', imageAlt: '1:1 meeting prep view from NNC Sales Tracking' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Sales Tracking Software, Frequently Asked Questions',
        lead: 'Questions sales managers ask before adopting Sales Tracking Software. What it tracks, how it respects reps and how it compares to a full CRM.',
        items: [
          { q: 'What is Sales Tracking Software?', a: 'Sales Tracking Software records sales activity, deal progress and rep performance, and surfaces it in managerial dashboards. NNC Digital tracks calls, meetings, emails, WhatsApp replies, demos, deal stage movements and quota attainment in real time, with scorecards and activity feeds for every rep.' },
          { q: 'What does NNC track automatically vs what do reps log manually?', a: 'Automatic: phone calls via dialer, calendar meetings, email sends, WhatsApp replies, deal stage changes and timestamps. Manual (one or two taps): meeting outcomes, call outcomes, deal notes, product interest tags. The logging overhead is deliberately low so reps actually do it.' },
          { q: 'Will my sales reps feel micromanaged?', a: 'NNC Sales Tracking is designed to be visible to reps too. Every rep sees their own scorecard, activity feed and leaderboard position. Managers see patterns across the team, not keystrokes. Reps who work consistently become visible; reps who do not, become visible too.' },
          { q: 'Can sales reps see their own scorecards?', a: 'Yes. Every rep has a personal scorecard with quota attainment, activity counts, win rate and deal size trends. The rep leaderboard surfaces top performers. Reps see the same numbers their manager sees.' },
          { q: 'Does NNC track field sales activity?', a: 'Yes. Field reps check in and out of customer visits from the mobile app, with location captured. Calls made from the mobile dialer log to the deal. Field activity is visible in the same manager dashboard as inside sales.' },
          { q: 'How is Sales Tracking Software different from a full Sales CRM?', a: 'Sales Tracking Software focuses on activity, performance and deal progress. A full Sales CRM adds lead capture, pipeline management, forecasting, quote-to-cash and support modules. NNC Digital includes full Sales CRM capability on every plan, with Tracking as a core module.' },
        ],
      },
    ],
    cta: {
      title: 'Track Sales Without Chasing Reps',
      sub: [
        "NNC Digital's Sales Tracking Software gives managers the activity feed, scorecards and deal timelines they need every week, without forcing reps to update spreadsheets on Sunday night.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: "See What's Inside", href: '#inside' },
    },
  },

  // ------------------------------------------------------------------------
  // 9 · CRM Software for Sales Teams (High intent)
  //     Reader: team lead / multi-rep coordinator. Shared pipeline,
  //     territories, hand-offs between reps.
  //     NOTE: Coexists with /industries/sales-teams/ — different intent
  //     layer (keyword landing vs industry landing).
  // ------------------------------------------------------------------------
  'crm-software-for-sales-teams': {
    keyword: 'crm software for sales teams',
    angle: 'Team lead — shared pipeline, territories, rep hand-offs',
    productName: 'NNC CRM Software for Sales Teams',
    metaTitle: 'CRM Software for Sales Teams — Shared Pipeline | NNC',
    metaDescription:
      "NNC Digital's CRM Software for Sales Teams — shared pipeline, territory assignments, rep hand-offs and team scorecards for growing Indian sales organizations.",
    breadcrumb: breadcrumbFor('CRM Software for Sales Teams'),
    hero: {
      eyebrow: 'CRM Software for Sales Teams',
      title: 'CRM Software That Works for Teams, Not Just Individual Reps',
      lead: [
        "NNC Digital's CRM Software for Sales Teams coordinates shared pipelines, territory-based lead assignment, rep hand-offs and team-level reporting in one platform.",
        'Our Team Sales CRM is built for growing Indian sales organizations with 5-50 reps split across inside sales, field sales and account management.',
        'Every lead has an owner. Every deal has an age. Every hand-off keeps the WhatsApp history intact.',
      ],
      ctas: heroCtas,
      media: { type: 'component', name: 'salesDashboardFlat', framed: true },
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'How NNC Coordinates Sales Teams',
        lead: "NNC Digital's CRM Software for Sales Teams gives multi-rep organizations four things single-user CRMs miss: shared pipelines, territory rules, team permissions and collaborative deal rooms.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'shared', label: 'Shared Pipeline', title: 'One Pipeline, Everyone on the Same Board', body: 'The team pipeline view shows every rep, every deal, every stage on one screen. Reps see their own column by default and switch to the team view in one tap. Managers always see the whole board.', bullets: ['Switch between my-deals and team-deals views in one tap', 'Color-coded by owner, value or stage', 'Comments and @mentions keep conversations on the deal'], media: { type: 'component', name: 'salesPipeline' } },
          { key: 'territory', label: 'Territory Rules', title: 'Territories That Reflect Reality', body: 'Define territories by state, city, product line, industry or key account. Incoming leads route by territory automatically. Reps own their patch, reporting rolls up to the regional lead.', bullets: ['Multi-dimensional territories: state + product + industry', 'Automatic lead routing on capture', 'Territory overlap rules for key accounts worked by multiple reps'], media: { type: 'component', name: 'salesAutomationRules' } },
          { key: 'permissions', label: 'Team Permissions', title: 'Right Access for Every Role', body: 'Rep sees their own deals and team leaderboard. Team lead sees their team\'s deals. Head of sales sees everything. Finance sees invoices and payments. Admin configures roles without a developer.', bullets: ['Role-based access: rep, team lead, head of sales, admin, finance', 'Per-record sharing rules for sensitive deals', 'Audit trail on who viewed, edited or exported what'], media: { type: 'component', name: 'salesTeamDashboard' } },
          { key: 'rooms', label: 'Deal Rooms', title: 'Collaborative Deal Rooms', body: 'Complex deals pull multiple reps, an SE, an account manager and a leader. Deal Rooms give each deal a shared workspace with files, chat, tasks and the full WhatsApp thread. Hand-offs stay in context.', bullets: ['Shared workspace per deal with files, tasks and chat', 'Full WhatsApp thread visible to the whole deal team', 'Hand-off checklist: context transferred in one review'], media: { type: 'component', name: 'salesActivityFeed' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Things Multi-Rep Teams Need in a CRM',
        lead: [
          'Single-user CRMs break down past the fifth rep. Shared data, territory ownership and clear hand-offs become the job.',
          'NNC Sales CRM is built for teams from day one: 5 reps today, 50 next year, same product, same workflows.',
        ],
        items: [
          { icon: 'pipeline', title: 'Shared Pipeline, Coordinated Team', body: 'One board, every rep, every deal. Reps switch between personal and team view in one tap. Managers see everything, always.', image: '/Sales/card1.png', imageAlt: 'Shared team pipeline for coordinated sales' },
          { icon: 'users', title: 'Territories Reflect the Real Patch', body: 'By state, city, product, industry or account. Automatic routing on lead capture. Overlap rules for key accounts.', image: '/Sales/card2.png', imageAlt: 'Territory-based lead routing for sales teams' },
          { icon: 'help', title: 'Hand-Offs That Keep Reps Together', body: 'Full WhatsApp history, notes and attachments move with the deal. The next rep starts ready; the customer never repeats.', image: '/Sales/card3.png', imageAlt: 'Context-preserving deal hand-offs between reps' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'CRM Software for Sales Teams, Frequently Asked Questions',
        lead: 'Questions sales leaders ask before adopting team-oriented CRM Software. How teams are structured, how territories work and how NNC scales from small to large.',
        items: [
          { q: 'What is CRM Software for Sales Teams?', a: 'CRM Software for Sales Teams coordinates multiple reps, multiple territories and multiple deal workflows on one platform. NNC Digital adds shared pipelines, territory routing, role-based permissions and collaborative deal rooms on top of standard Sales CRM capabilities.' },
          { q: 'How many sales reps can NNC Sales CRM support?', a: 'NNC Digital supports teams from 2 reps to 200+ reps on the same platform. The architecture scales from the Starter plan (up to 5 users) to enterprise deployments with regional structures, with per-user pricing all the way through.' },
          { q: 'Can I split my team into inside sales and field sales?', a: 'Yes. Create separate pipelines per team: inside sales uses one pipeline with its stages, field sales uses another with its own motions. Hand-off rules move a qualified lead from inside sales to field sales with full context intact.' },
          { q: 'How do territory assignments work?', a: 'Define territories by any combination of state, city, product line, industry or key account. Incoming leads route to the owning rep automatically. For key accounts worked by multiple reps, territory overlap rules give shared visibility and coordinated ownership.' },
          { q: 'Can multiple reps work on the same deal?', a: 'Yes. Deal Rooms give complex deals a shared workspace where multiple reps, an SE, an account manager and a leader all collaborate with files, chat, tasks and the WhatsApp thread visible to the whole team.' },
          { q: 'How is Team CRM different from a single-user CRM?', a: 'Single-user CRMs organize one person\'s work: contacts, tasks, notes. Team CRM organizes a group: shared pipelines, territory rules, role permissions, hand-off workflows and team-level reporting. NNC Digital is built as a Team CRM from day one, usable by solo reps on day zero.' },
        ],
      },
    ],
    cta: {
      title: 'Coordinate Your Sales Team on NNC',
      sub: [
        "NNC Digital's CRM Software for Sales Teams gives multi-rep organizations shared pipelines, territory routing, team permissions and collaborative deal rooms. Built for 5 reps today, ready for 50 tomorrow.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: "See What's Inside", href: '#inside' },
    },
  },

  // ------------------------------------------------------------------------
  // 10 · Sales Forecasting Software (High intent)
  //     Reader: owner / CFO view. Revenue predictability, 3/6/12-month
  //     projections, best/committed/worst cases.
  // ------------------------------------------------------------------------
  'sales-forecasting-software': {
    keyword: 'sales forecasting software',
    angle: 'Owner / CFO view — revenue predictability, 3/6/12-month projection',
    productName: 'NNC Sales Forecasting Software',
    metaTitle: 'Sales Forecasting Software for Revenue Planning | NNC Digital',
    metaDescription:
      "Project revenue 3, 6 and 12 months out with NNC Digital's Sales Forecasting Software. Best-case, committed and worst-case scenarios from your live sales pipeline.",
    breadcrumb: breadcrumbFor('Sales Forecasting Software'),
    hero: {
      eyebrow: 'Sales Forecasting Software',
      title: 'Sales Forecasting Software That Owners Actually Trust',
      lead: [
        "NNC Digital's Sales Forecasting Software reads your live sales pipeline and projects revenue 3, 6 and 12 months out — best-case, committed and worst-case.",
        'Our Revenue Forecasting CRM turns pipeline data into numbers owners use for hiring, cash flow and target-setting — not another spreadsheet nobody trusts.',
        'Forecasts update in real time as reps move deals. No weekly spreadsheet refresh. No manager-to-rep arguments about what is actually committed.',
      ],
      ctas: heroCtas,
      media: { type: 'component', name: 'salesDashboardFlat', framed: true },
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'How NNC Forecasts Sales Revenue',
        lead: "NNC Digital's Sales Forecasting Software reads the live pipeline and projects revenue 3, 6 and 12 months out. Four views cover every forecast conversation: live revenue, scenario splits, quota attainment and historical calibration.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'live', label: 'Live Revenue', title: 'Revenue That Updates From the Pipeline', body: 'Every deal movement updates the forecast in real time. When a deal moves from Proposal to Negotiation, the weighted contribution recalculates immediately. Owners see the number right now, not after Friday\'s pipeline review.', bullets: ['Live recalculation on every stage change or deal edit', 'Revenue breakdown by month, quarter, year', 'Drill from a forecast tile down to the contributing deals'], media: { type: 'component', name: 'salesForecast' } },
          { key: 'scenarios', label: 'Three Scenarios', title: 'Best, Committed, Worst Case Side by Side', body: 'Best case includes every open deal at full value. Committed includes deals rated 75%+ probability. Worst case includes only deals rated 90%+. Owners plan hiring from Committed, cash from Worst.', bullets: ['Best case for pipeline health and ambition', 'Committed case for planning and hiring', 'Worst case for cash runway and board reports'], media: { type: 'component', name: 'salesForecastScenarios' } },
          { key: 'quota', label: 'Quota Attainment', title: 'Quota Attainment per Rep and Team', body: 'Each rep carries a monthly quota; each team carries a quarterly target. The forecast rolls up individual rep attainment into team attainment and then into company revenue. Spot gaps 60 days before the end of the quarter.', bullets: ['Rep-level monthly quota attainment with trend', 'Team-level quarterly target vs committed pipeline', 'Early gap alerts: pipeline too thin to make quota'], media: { type: 'component', name: 'salesTeamDashboard' } },
          { key: 'history', label: 'Historical Learning', title: 'Close-Rate Calibration per Rep', body: 'The forecast learns from each rep\'s history. A rep who closes 80% of Negotiation deals gets a higher weighting than a rep who closes 40%. Over time, the forecast reflects actual team behavior, not generic probabilities.', bullets: ['Per-rep historical close rate by stage', 'Weighted contribution calibrated to actual performance', 'Confidence bands widen for reps with limited history'], media: { type: 'component', name: 'salesForecast' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Owners Trust NNC Forecasts',
        lead: [
          'Forecasts earn trust through three traits: they update themselves, they show the range, and they get more accurate over time.',
          'NNC Sales Forecasting Software delivers all three without a BI tool bolted on.',
        ],
        items: [
          { icon: 'rocket', title: 'Updates Themselves', body: 'No Monday morning spreadsheet refresh. Every deal movement, every stage change, every rep action updates the number in real time.', image: '/Sales/card1.png', imageAlt: 'Live-updating sales forecast' },
          { icon: 'reports', title: 'Three Views, Three Audiences', body: 'Best case for the board, committed for hiring, worst case for cash. One pipeline, three forecast views, no arguments about which number is right.', image: '/Sales/card2.png', imageAlt: 'Three sales forecast scenarios side by side' },
          { icon: 'forecast', title: 'Honest Numbers for Planning', body: 'Historical calibration per rep means the forecast reflects actual close rates, not generic probabilities. Owners plan hiring and cash from numbers they trust.', image: '/Sales/card3.png', imageAlt: 'Calibrated forecast for hiring and cash planning' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Sales Forecasting Software, Frequently Asked Questions',
        lead: 'Questions owners and sales leaders ask before adopting Sales Forecasting Software. How forecasts are built, what makes them accurate and how they support planning.',
        items: [
          { q: 'What is Sales Forecasting Software?', a: 'Sales Forecasting Software projects future revenue from current pipeline data. NNC Digital computes 3, 6 and 12-month revenue projections in three scenarios (best, committed, worst) with per-rep historical calibration, so the number reflects your actual team behavior.' },
          { q: 'How accurate is the NNC sales forecast?', a: 'Accuracy improves as the forecast learns from your team. In the first month, NNC uses rule-based stage probabilities. By month three, it calibrates to each rep\'s actual close rate per stage. By month six, most teams see committed-case accuracy within 10% of actual revenue.' },
          { q: 'What is the difference between best, committed and worst case?', a: 'Best case counts every open deal at full value. Committed case counts deals rated 75% probability or higher (typically Negotiation and Verbal Yes stages). Worst case counts only deals rated 90%+ (typically Verbal Yes with a date). Owners plan hiring from Committed, cash from Worst.' },
          { q: 'Can I forecast by product, territory or team?', a: 'Yes. The forecast rolls up from deal level through rep, team, territory and product line. Filter the forecast by any dimension: show revenue for a product line across all reps, or a team across all territories, or anything in between.' },
          { q: 'Does NNC Forecasting help with hiring and cash planning?', a: 'Yes. The Committed case is the planning number for hiring, the Worst case is the planning number for cash runway. Owners can export both to Excel for board decks or share a live URL to the finance team.' },
          { q: 'How is Forecasting Software different from pipeline reporting?', a: 'Pipeline reporting tells you what exists today. Forecasting projects what revenue will land next month, next quarter, next year. NNC Digital includes both: the pipeline report shows the current state, the forecast shows what the state means for revenue.' },
        ],
      },
    ],
    cta: {
      title: 'Forecast Revenue You Can Plan On',
      sub: [
        "NNC Digital's Sales Forecasting Software projects 3, 6 and 12-month revenue in three scenarios, calibrated to your team\'s actual close rates.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: "See What's Inside", href: '#inside' },
    },
  },

  // ------------------------------------------------------------------------
  // 11 · Sales CRM Software for Small Businesses (High intent)
  //     Reader: small-business owner. Price-conscious, few users,
  //     quick setup, no dedicated admin.
  //     NOTE: Coexists with /small-business-crm/ product page — this is
  //     the long-tail SEO landing, the product page is the destination.
  // ------------------------------------------------------------------------
  'sales-crm-software-for-small-businesses': {
    keyword: 'sales crm software for small businesses',
    angle: 'Small-business owner — price-conscious, few users, quick setup',
    productName: 'NNC Sales CRM Software for Small Businesses',
    metaTitle: 'Sales CRM Software for Small Businesses in India | NNC',
    metaDescription:
      "Affordable Sales CRM Software for small businesses. NNC Digital's Sales CRM starts at Rs. 2,999/month, deploys in a day and works on WhatsApp — no IT team required.",
    breadcrumb: breadcrumbFor('Sales CRM Software for Small Businesses'),
    hero: {
      eyebrow: 'Sales CRM Software for Small Businesses',
      title: 'Sales CRM Software Small Businesses Can Afford and Actually Run',
      lead: [
        "NNC Digital's Sales CRM Software for Small Businesses is priced for 2-10 rep teams, deploys in a single day and runs on WhatsApp — no IT team required.",
        'Our Small Business Sales CRM gives you lead capture, pipeline tracking, follow-ups and reports — without the per-user complexity of Salesforce or the overpricing of enterprise tools.',
        'Starts at Rs. 2,999 per month for up to 5 users. No long-term contracts. 30-day free trial.',
      ],
      ctas: heroCtas,
      media: { type: 'component', name: 'salesDashboardFlat', framed: true },
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'Sales CRM Small Businesses Actually Use',
        lead: "NNC Digital's Sales CRM for Small Businesses is designed for 2 to 10 rep teams on a budget. Starter pricing, 1-day setup, WhatsApp-first workflows and a clear upgrade path when you grow.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'pricing', label: 'Starter Pricing', title: 'Priced for Small Teams', body: 'Starter plan is Rs. 2,999 per month for up to 5 users (annual billing, 18% GST separate). No per-feature upsells. WhatsApp, pipeline, forecasting and reports are included on day one.', bullets: ['Starter at Rs. 2,999/month for up to 5 users', 'Pro at Rs. 5,999/month for up to 10 users', 'All core features included on the Starter plan'], media: { type: 'component', name: 'salesPricingPlans' } },
          { key: 'setup', label: '1-Day Setup', title: 'Live in One Working Day', body: 'A 2-hour onboarding session covers CSV lead import, pipeline configuration, WhatsApp Business connection and team training. Most small teams finish setup the same morning and work in NNC that afternoon.', bullets: ['Guided 2-hour onboarding session', 'CSV import of existing leads, contacts and deals', 'WhatsApp Business connection step-by-step'], media: { type: 'component', name: 'salesOnboardingSetup' } },
          { key: 'whatsapp', label: 'WhatsApp First', title: 'Where Your Customers Already Are', body: 'Small-business customers reply on WhatsApp, not email. NNC Sales CRM connects to WhatsApp Business API directly so every reply logs against the lead and the deal. No separate WhatsApp app to switch to.', bullets: ['Direct WhatsApp Business API connection', 'Pre-approved templates for sales, reminders and quotes', 'Reply from the deal card, not a separate app'], media: { type: 'component', name: 'salesWhatsApp' } },
          { key: 'growth', label: 'Grows With You', title: 'Clear Upgrade Path When You Grow', body: 'When your team crosses 10 reps or your business adds service, invoicing or multi-branch operations, upgrade to the full NNC CRM platform. Leads, deals, WhatsApp history and workflows carry forward. No re-onboarding.', bullets: ['Upgrade to full NNC CRM when team or business grows', 'All data carries forward: leads, deals, WhatsApp, workflows', 'Same subscription, no reset, no migration project'], media: { type: 'component', name: 'salesPricingPlans' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Small Businesses Choose NNC',
        lead: [
          'Small businesses need software that costs little, runs itself and does not require an IT team to configure.',
          'NNC Sales CRM is built for Indian SMBs: priced in INR, deployable in a day, runnable without a developer.',
        ],
        items: [
          { icon: 'pricing', title: 'Starts at Rs. 2,999 per Month', body: 'All core features included: lead management, pipeline, WhatsApp, forecasting, reports. No per-feature upsells, no quote-based pricing, no long contract.', image: '/Sales/card1.png', imageAlt: 'Transparent small-business pricing starting at Rs. 2,999' },
          { icon: 'rocket', title: 'Goes Live in One Day', body: 'A 2-hour onboarding session covers imports, setup, WhatsApp and training. Most small teams work in NNC the same afternoon they signed up.', image: '/Sales/card2.png', imageAlt: 'Small-business NNC Sales CRM going live in a day' },
          { icon: 'help', title: 'No IT Team Required', body: 'Configuration is visual, admin screens handle most changes, support is a chat away. Set up by a sales ops lead or the business owner, not a developer.', image: '/Sales/card3.png', imageAlt: 'No-IT small-business sales CRM setup' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Sales CRM Software for Small Businesses, Frequently Asked Questions',
        lead: 'Questions small-business owners ask before adopting a Sales CRM. Cost, setup time, technical skills needed, growth path and India-specific features.',
        items: [
          { q: 'What is Sales CRM Software for Small Businesses?', a: 'Sales CRM Software for Small Businesses is designed for 2 to 10 rep teams on a budget. It includes lead management, pipeline tracking, WhatsApp selling and reporting at a price smaller teams can afford. NNC Digital\'s Starter plan is Rs. 2,999 per month for up to 5 users.' },
          { q: 'How much does NNC Sales CRM cost for a small team?', a: 'Starter plan is Rs. 2,999 per month for up to 5 users; Pro plan is Rs. 5,999 per month for up to 10 users. Both with annual billing, 18% GST shown separately. Monthly billing is available at a premium. No long-term contract required.' },
          { q: 'Do I need technical skills to use NNC Sales CRM?', a: 'No. NNC is designed for non-technical users: visual admin screens, guided onboarding, chat support. Most small-business owners or sales leads set up NNC without a developer in a single afternoon.' },
          { q: 'Will NNC still work when my business grows?', a: 'Yes. When your team grows past 10 reps or your business adds service, invoicing or multi-branch operations, upgrade to the full NNC CRM platform on the same subscription. Leads, deals, WhatsApp history and workflows carry forward. No re-onboarding.' },
          { q: 'Does NNC handle GST invoicing for small businesses?', a: 'Yes. NNC generates GST-compliant invoices with CGST/SGST/IGST split by state, HSN codes and your GSTIN. GSTR-1-ready JSON export is included on both Starter and Pro plans, no add-on required.' },
          { q: 'How is Small Business CRM different from enterprise CRM?', a: 'Enterprise CRM assumes IT teams, dedicated admins and 6-week implementation projects. Small-business CRM assumes none of that: the business owner or a sales lead configures, deploys and runs the system. NNC is small-business CRM that scales to enterprise as you grow.' },
        ],
      },
    ],
    cta: {
      title: 'Sales CRM Priced for Small Businesses',
      sub: [
        "NNC Digital's Sales CRM Software for Small Businesses starts at Rs. 2,999 per month, deploys in a day and runs without an IT team.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: "See What's Inside", href: '#inside' },
    },
  },

  // ------------------------------------------------------------------------
  // 12 · Best Sales CRM Software in India (High intent)
  //     Reader: India-focused shortlist builder. Combines #3 ("best")
  //     and #2 ("in India") angles into one page.
  // ------------------------------------------------------------------------
  'best-sales-crm-software-in-india': {
    keyword: 'best sales crm software in india',
    angle: 'India-focused shortlist builder — merges "best" + "in India"',
    productName: 'NNC Sales CRM Software in India',
    metaTitle: 'Best Sales CRM Software in India — 2026 Buyers Guide | NNC',
    metaDescription:
      "Choosing the best Sales CRM Software in India? NNC Digital's Sales CRM is built for Indian teams — GST, INR, WhatsApp Business API, 1-day setup and local support.",
    breadcrumb: breadcrumbFor('Best Sales CRM Software in India'),
    hero: {
      eyebrow: 'Best Sales CRM Software in India',
      title: 'The Best Sales CRM Software in India for Growing Teams',
      lead: [
        "NNC Digital's Sales CRM Software is built for Indian businesses and wins shortlists on features Indian teams actually use — WhatsApp selling, GST-ready invoicing and INR pricing.",
        'Our India Sales CRM combines Lead Management CRM, Sales Pipeline Software, Sales Forecasting Software and WhatsApp Sales CRM — with onboarding from a team in India.',
        'Compare features, pricing and support side-by-side. Then book a demo with your actual sales workflow.',
      ],
      ctas: heroCtas,
      media: { type: 'component', name: 'salesDashboardFlat', framed: true },
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'Why Indian Buyers Shortlist NNC',
        lead: "A closer look at the four things that put NNC Digital on India CRM shortlists: WhatsApp Business API, GST-ready invoicing, India-hosted data and a support team based in India.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'whatsapp', label: 'WhatsApp Business', title: 'WhatsApp Business API, Native', body: 'Indian buyers reply on WhatsApp. NNC Digital connects to WhatsApp Business API directly, not through a reseller. Every conversation logs against the deal, every template is pre-approved, every broadcast respects the 24-hour window.', bullets: ['Direct WhatsApp Business API connection, no middleware', 'Approved templates in Hindi, Tamil, Telugu, Kannada and 4+ more', 'Two-way inbox linked to every deal'], media: { type: 'component', name: 'salesWhatsApp' } },
          { key: 'gst', label: 'GST Invoicing', title: 'GST-Ready Invoicing Built In', body: 'Invoices split CGST/SGST/IGST automatically by state. HSN codes and GSTIN appear on every bill. Export filings as GSTR-1 JSON for your CA or the GST portal. No add-on required.', bullets: ['CGST/SGST/IGST split by customer state', 'HSN codes and GSTIN on every invoice', 'GSTR-1-ready JSON export on all plans'], media: { type: 'component', name: 'salesGstInvoicing' } },
          { key: 'hosting', label: 'India-Hosted Data', title: 'Data Hosted in India', body: 'Your NNC Sales CRM data is hosted on servers in India with daily backups retained for 30 days. You own your data: CSV and Excel export is available any time from the admin panel.', bullets: ['Hosted on servers inside India by default', 'Daily backups retained for 30 days', 'One-click CSV and Excel export of all your data'], media: { type: 'component', name: 'salesIndianPayments' } },
          { key: 'support', label: 'India Support', title: 'Support Team Based in India', body: 'Onboarding, chat and phone support from a team in Bengaluru, Mumbai, Mysuru and Hyderabad. Monday to Saturday, 10am to 7pm IST. No overseas ticket queues, no night-shift waits.', bullets: ['Teams in Bengaluru, Mumbai, Mysuru and Hyderabad', 'Phone, chat and email support in IST business hours', 'Dedicated onboarding success manager for each new customer'], media: { type: 'component', name: 'salesTeamDashboard' },
          },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Indian Teams Pick NNC as the Best',
        lead: [
          'The three gaps in Americanized CRM tools when used by Indian sales teams: WhatsApp support, tax compliance and local relevance.',
          'NNC Digital addresses all three from day one, on every plan, with no add-ons.',
        ],
        items: [
          { icon: 'whatsapp', title: 'Built for India, Not Localized', body: 'WhatsApp Business, regional language templates, Indian payment integration. Native from day one, not retrofitted from a US product.', image: '/Sales/card1.png', imageAlt: 'India-first sales CRM, not a localized US tool' },
          { icon: 'pricing', title: 'Priced in INR, Billed with GST', body: 'All pricing shown in INR with 18% GST called out. No USD conversion, no cross-border payment fees. Invoiced in INR, accepted in INR.', image: '/Sales/card2.png', imageAlt: 'INR pricing with GST called out for Indian buyers' },
          { icon: 'help', title: 'Supported by a Team in India', body: 'Bengaluru, Mumbai, Mysuru and Hyderabad. Monday to Saturday, 10am to 7pm IST. Onboarding success manager for every customer.', image: '/Sales/card3.png', imageAlt: 'India-based support team with city offices' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Best Sales CRM Software in India, Frequently Asked Questions',
        lead: 'Questions Indian buyers ask when building a Sales CRM shortlist. What makes a CRM the best for India, how to compare and how NNC stacks up.',
        items: [
          { q: 'What makes NNC the best Sales CRM Software in India?', a: 'NNC Digital is built for Indian sales teams on three fronts: WhatsApp Business API as the primary selling channel, GST-ready invoicing with CGST/SGST/IGST and regional-language templates for sales outreach. Three capabilities most US-origin CRMs either skip or charge extra for.' },
          { q: 'How does NNC compare to other Indian CRM options?', a: 'NNC Digital\'s differentiators are transparent published INR pricing, 1-day setup and support from a team in India, with WhatsApp Business API and GST invoicing on every plan. We recommend setting up a demo with your actual workflow and running a 30-day trial side by side with your shortlist, rather than comparing on feature-count sheets.' },
          { q: 'Is NNC Sales CRM priced in INR with GST?', a: 'Yes. All pricing is published in INR with 18% GST shown separately. Starter is Rs. 2,999 per month (up to 5 users, annual billing), Pro is Rs. 5,999 per month (up to 10 users, annual billing). Monthly billing is available at a premium. No long-term contract required.' },
          { q: 'Does NNC support Indian languages on WhatsApp?', a: 'Yes. Approved WhatsApp Business templates are available in Hindi, Tamil, Telugu, Kannada, Malayalam, Marathi, Gujarati and Bengali. Replies arrive in the inbox in the original language with an auto-translated preview for your team.' },
          { q: 'Is my sales data hosted in India?', a: 'Yes. Your NNC Sales CRM data is hosted on servers inside India by default, with daily backups retained for 30 days. You own your data: one-click CSV and Excel export is available from the admin panel any time.' },
          { q: 'How quickly can an Indian team go live on NNC?', a: 'Most teams go live inside a single working day. A 2-hour onboarding session covers CSV imports, pipeline setup, WhatsApp Business connection and team training. Sales teams up to 25 reps usually finish setup inside the same afternoon.' },
        ],
      },
    ],
    cta: {
      title: 'Add NNC to Your India CRM Shortlist',
      sub: [
        "If you are evaluating Sales CRM Software in India, start with the three things that matter most: WhatsApp Business API, GST invoicing and a support team in India.",
        "NNC Digital's Sales CRM Software combines all three with transparent INR pricing, 1-day setup and a 30-day free trial.",
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: "See What's Inside", href: '#inside' },
    },
  },
}

/* ========= Resolve 'FROM_TEMPLATE' sentinels against the first entry ===== */
// Any variant that leaves `blocks` or `cta` as the string 'FROM_TEMPLATE' will
// borrow those pieces from the sales-crm-software entry so it still renders.
// This keeps the initial commit shippable while unique copy is being written
// per variant. Replace a variant's 'FROM_TEMPLATE' with a real array/object
// the moment its unique content lands.
const TEMPLATE = salesPages['sales-crm-software']
for (const key of Object.keys(salesPages)) {
  if (key === 'sales-crm-software') continue
  const v = salesPages[key]
  if (v.blocks === 'FROM_TEMPLATE') v.blocks = TEMPLATE.blocks
  if (v.cta === 'FROM_TEMPLATE') v.cta = TEMPLATE.cta
}
