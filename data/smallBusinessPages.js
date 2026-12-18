// Keyword landing pages for NNC Small Business CRM.
//
// 11-keyword plan approved 2026-12-14 (keywords #2-12 from the SEO brief;
// Primary keyword "CRM Software for Small Businesses" intentionally skipped
// per user decision, flagship /small-business-crm/ left untouched).
// Secondary focus keyword "Small Business CRM Software in India" lives on
// /small-business-crm-software-in-india/ and is the template for the other 10.
//
// Note on /sales-crm-for-small-businesses/ (keyword #10): intentionally
// framed as "Small Business CRM that has sales built in" to stay distinct
// from the Sales-first /sales-crm-software-for-small-businesses/ page in
// the Sales CRM keyword suite. User approved both pages coexisting with
// distinct angles on 2026-12-14.

/* ============================== SHARED PIECES ============================ */

const heroCtas = [
  { label: 'Book a Demo', href: '#start', trial: true },
  { label: 'See Pricing', href: '/pricing', variant: 'ghost' },
]

// Same video shell the flagship /small-business-crm/ uses.
const heroMedia = {
  type: 'video',
  src: '/videos/small-business.mp4?v=4',
  framed: true,
}

// Pricing mirrors the flagship so all pages stay in step.
const SHARED_PLANS = {
  type: 'plans',
  title: 'Affordable Small Business CRM Software Pricing for Your Team',
  lead: [
    'Choose a Small Business CRM plan that fits your team size, sales requirements and budget.',
    'Our CRM Software for Startups and Small Teams offers flexible monthly and annual billing without long-term contracts.',
  ],
  note: 'Prices are indicative, exclude 18% GST and are based on annual billing. Monthly billing is available at a premium. Final pricing is confirmed before launch.',
  plans: [
    {
      name: 'Starter',
      desc: 'For Small Teams Getting Started with CRM Software · Manage essential sales activities with Small Business CRM Software.',
      price: 'Rs. 2,999',
      per: '/ month',
      priceNote: 'Up to 5 Users · Billed Annually',
      cta: { label: 'Book a Demo', href: '#start', trial: true },
      featuresHeader: "What's Included",
      features: [
        'Centralized Enquiry Management',
        'Sales Pipeline with Stages and Owners',
        'WhatsApp Conversations Linked to Leads',
        'Basic Reports and Dashboards',
        'Email and Chat Support',
      ],
    },
    {
      name: 'Pro',
      desc: 'For Growing Small Businesses · Scale with advanced Sales Management CRM and Business Management CRM features.',
      badge: 'Most Popular',
      highlight: true,
      price: 'Rs. 5,999',
      per: '/ month',
      priceNote: 'Up to 10 Users · Billed Annually',
      cta: { label: 'Book a Demo', href: '#start', trial: true },
      featuresHeader: 'Everything in Starter, plus',
      features: [
        'Advanced Sales Reports and Forecasts',
        'Customer Segmentation and Tags',
        'GST Invoicing and Payment Tracking',
        'WhatsApp Campaigns and Templates',
        'Custom Fields and Workflow Automation',
        'Priority Support and Onboarding',
      ],
    },
  ],
}

const SHARED_GET_STARTED = {
  type: 'cards',
  title: 'Three Simple Ways to Get Started with Small Business CRM',
  lead: [
    "Explore NNC Digital's Small Business CRM through a personalized walkthrough, expert consultation or recorded product demonstration.",
    'Discover how our Small Business CRM Software supports lead capture, sales pipelines, WhatsApp follow-ups and GST invoicing.',
  ],
  items: [
    { icon: 'rocket', title: 'Book a Demo', body: 'Schedule a 30-minute walkthrough of our Small Business CRM using your workflow.', href: '#start' },
    { icon: 'phone', title: 'Talk to an Expert', body: 'Discuss your team size and pick the right Small Business CRM plan for your business.', href: '/company/contact' },
    { icon: 'help', title: 'Watch a Demo', body: 'Explore our Small Business CRM features: leads, pipeline, WhatsApp, invoicing.', href: '#demo' },
  ],
}

const SHARED_UPGRADE_SPLIT = {
  type: 'split',
  kicker: 'GROWING BEYOND A SMALL TEAM?',
  title: 'Scale Your Small Business CRM into the Full Platform',
  body: "Expand your Small Business CRM into NNC Digital's full Customer Relationship Management Software when your team adds service, invoicing or multi-branch operations. Our Scalable CRM Software keeps every lead, customer and sales record across the upgrade.",
  bullets: [
    'Carry leads, customers, WhatsApp history and workflows forward',
    'Add service, invoicing and multi-branch modules as you grow',
    'Keep existing team logins, permissions and workflows',
    'Upgrade on the same subscription without re-onboarding',
  ],
  media: { type: 'image', src: '/showcase.jpg', alt: 'Full NNC CRM platform preview after upgrading from Small Business CRM' },
  flip: true,
}

const breadcrumbFor = (label) => [
  { label: 'Home', href: '/' },
  { label: 'Products' },
  { label },
]

/* ============================== PAGES ==================================== */

export const smallBusinessPages = {
  // ------------------------------------------------------------------------
  // 1 · SECONDARY FOCUS · Small Business CRM Software in India (Very High)
  //     Reader: Indian SMB owner. GST, INR, WhatsApp Business, local support.
  //     Template page: unique copy fully written below.
  // ------------------------------------------------------------------------
  'small-business-crm-software-in-india': {
    keyword: 'small business crm software in india',
    angle: 'India-first — GST, INR, WhatsApp Business, local support',
    productName: 'NNC Small Business CRM Software in India',
    metaTitle: 'Small Business CRM Software in India — Built for Indian SMBs | NNC',
    metaDescription:
      "Small Business CRM Software built for Indian SMBs: GST invoicing, INR pricing, WhatsApp Business API and 1-day setup. Starts at Rs. 2,999/month with local support.",
    breadcrumb: breadcrumbFor('Small Business CRM Software in India'),

    hero: {
      eyebrow: 'Small Business CRM Software in India',
      title: 'Small Business CRM Software Built for Indian SMBs',
      lead: [
        "NNC Digital's Small Business CRM Software is built for Indian small businesses. GST invoicing, INR pricing, WhatsApp Business API and onboarding from a team based in India.",
        'Our India SMB CRM handles the specifics Indian businesses need: regional-language templates, state-wise tax, UPI payment links and multi-city support.',
        'Starts at Rs. 2,999 per month for up to 5 users. 30-day free trial. No credit card, no long-term contract.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },

    blocks: [
      SHARED_PLANS,

      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What Makes a Small Business CRM India-Ready',
        lead: "NNC Digital's Small Business CRM Software in India is built around the four things Indian SMBs need day-to-day: GST invoicing, WhatsApp Business bookings, Indian payment integration and India-based support.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'gst', label: 'GST Invoicing', title: 'GST-Ready Invoicing Built In', body: 'Every invoice splits CGST/SGST/IGST by state automatically. HSN codes, GSTIN and INR currency on every bill. GSTR-1-ready JSON export included on every plan.', bullets: ['CGST/SGST/IGST split by customer state', 'HSN codes and GSTIN on every invoice', 'GSTR-1-ready JSON export on all plans'], media: { src: '/img/product/sb-enquiries.mp4', alt: 'GST-compliant invoice from a small business CRM' } },
          { key: 'whatsapp', label: 'WhatsApp Business', title: 'WhatsApp Business API, Native', body: 'Direct connection to WhatsApp Business API, not a reseller. Every conversation logs against the lead or customer. Templates are pre-approved under WhatsApp Business policy. Broadcasts respect the 24-hour window automatically.', bullets: ['Direct WhatsApp Business API connection, no middleware', 'Pre-approved templates for leads, quotes and reminders', '24-hour conversation window handled automatically'], media: { src: '/img/product/sb-pipeline.mp4', alt: 'WhatsApp Business inbox inside a small business CRM' } },
          { key: 'payments', label: 'Indian Payments', title: 'UPI, Razorpay and Payment Links', body: 'Share payment links on WhatsApp from the invoice. Customers pay via UPI, net banking or card through Razorpay. Payment status updates the invoice automatically. No manual reconciliation.', bullets: ['UPI, net banking and card payments via Razorpay', 'Payment link shared on WhatsApp in one tap', 'Automatic reconciliation when the customer pays'], media: { src: '/img/product/sb-invoicing.mp4', alt: 'UPI payment link shared on WhatsApp from an invoice' } },
          { key: 'support', label: 'India Support', title: 'Support Team Based in India', body: 'Onboarding, chat and phone support from a team in Bengaluru, Mumbai, Mysuru and Hyderabad. Monday to Saturday, 10am to 7pm IST. Dedicated onboarding success manager for every new customer.', bullets: ['Teams in Bengaluru, Mumbai, Mysuru and Hyderabad', 'Phone, chat and email support in IST business hours', 'Dedicated onboarding success manager for every new signup'], media: { src: '/img/product/sb-reports.mp4', alt: 'India-based support team for small business CRM' } },
        ],
      },

      {
        type: 'featureGrid',
        flat: true,
        title: 'Why Indian SMBs Choose NNC Small Business CRM',
        lead: [
          'Three things every Indian SMB owner asks about: tax, chat and support.',
          'NNC Digital builds all three in from day one, with no add-on pricing.',
        ],
        items: [
          { icon: 'pricing', title: 'GST-Ready, INR-Native', body: 'Invoices split tax by state automatically. INR pricing with 18% GST shown separately. Starts at Rs. 2,999/month. No USD conversion or cross-border fees.', image: '/small-business-crm/images/card1-sm.webp', imageAlt: 'INR pricing and GST-ready invoice' },
          { icon: 'whatsapp', title: 'WhatsApp Business, Native', body: 'Direct WhatsApp Business API, not a reseller. Approved templates for leads, quotes and reminders in 8+ Indian languages.', image: '/small-business-crm/images/card2-sm.webp', imageAlt: 'WhatsApp Business integration for small businesses' },
          { icon: 'help', title: 'Support Team in India', body: 'Teams in Bengaluru, Mumbai, Mysuru and Hyderabad. Monday to Saturday, IST hours. Dedicated success manager for every new signup.', image: '/small-business-crm/images/card3-sm.webp', imageAlt: 'India-based CRM support team' },
        ],
      },

      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,

      {
        type: 'faq',
        title: 'Small Business CRM Software in India, Frequently Asked Questions',
        lead: "Questions Indian SMB owners ask before adopting a Small Business CRM. GST compliance, WhatsApp, payments, data hosting and support.",
        items: [
          { q: 'Is NNC Small Business CRM GST-compliant?', a: "Yes. NNC Digital generates GST-compliant invoices with CGST/SGST/IGST split automatically by state based on your customer's billing address. HSN codes, GSTIN and INR currency appear on every bill. GSTR-1-ready JSON export is included for your CA on every plan." },
          { q: 'Does NNC Small Business CRM use WhatsApp Business API in India?', a: 'Yes. NNC connects directly to WhatsApp Business API, not through a reseller. All template messages are pre-approved per WhatsApp Business policy. The 24-hour conversation window is respected automatically on broadcasts.' },
          { q: 'What payment gateways does NNC integrate with for Indian small businesses?', a: 'NNC integrates with Razorpay for UPI, net banking, cards and payment links. Share a payment link on WhatsApp from inside the invoice. When the customer pays, the invoice status updates automatically without manual reconciliation.' },
          { q: 'Where is my small business data hosted — in India or outside?', a: "Your NNC Small Business CRM data is hosted on servers inside India by default, with daily backups retained for 30 days. You own your data: one-click CSV and Excel export is available any time from the admin panel." },
          { q: 'Is NNC Digital support based in India?', a: 'Yes. Our teams are based in Bengaluru, Mumbai, Mysuru and Hyderabad. Phone, chat and email support are available Monday to Saturday, 10am to 7pm IST, with a dedicated India-based success manager for every new signup.' },
          { q: 'How is NNC pricing shown — in INR or USD?', a: 'All pricing is shown in INR with 18% GST displayed separately. Starter is Rs. 2,999/month for up to 5 users, Pro is Rs. 5,999/month for up to 10 users. NNC invoices in INR, accepts INR payments and supports annual or monthly billing. No USD conversion or cross-border payment fees.' },
        ],
      },
    ],

    cta: {
      title: 'Choose Small Business CRM Software Built for India',
      sub: [
        "NNC Digital's Small Business CRM Software is built for Indian SMBs: GST invoicing, WhatsApp Business API, Razorpay payments and support from a team in India.",
        'Start your 30-day free trial. INR pricing, no credit card, no USD conversion.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // ------------------------------------------------------------------------
  // The following 10 slugs are registered so their routes resolve. Each has
  // unique meta title / description / breadcrumb / hero, with shared body
  // blocks via the 'FROM_TEMPLATE' sentinel until unique copy is written.
  // ------------------------------------------------------------------------

  // 2 · Small Business CRM Software — generic small business buyer
  'small-business-crm-software': {
    keyword: 'small business crm software',
    angle: 'Generic SMB buyer — "what does Small Business CRM Software do?"',
    productName: 'NNC Small Business CRM Software',
    metaTitle: 'Small Business CRM Software — Features, Pricing & Demo | NNC',
    metaDescription:
      "Manage leads, sales pipelines, WhatsApp follow-ups and GST invoicing with NNC Digital's Small Business CRM Software. Transparent INR pricing, 1-day setup.",
    breadcrumb: breadcrumbFor('Small Business CRM Software'),
    hero: {
      eyebrow: 'Small Business CRM Software',
      title: 'Small Business CRM Software for Growing Teams',
      lead: [
        "NNC Digital's Small Business CRM Software captures leads, moves deals through a sales pipeline, logs every WhatsApp conversation and generates GST invoices, all on one platform.",
        'Our Small Business CRM is designed for teams of 2 to 10 users, with transparent INR pricing and no long-term contracts.',
        '1-day setup with CSV lead imports, pipeline configuration and WhatsApp connection in a single guided session.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What Small Business CRM Software Actually Does',
        lead: "NNC Digital's Small Business CRM Software covers the four jobs an SMB CRM needs to do: capture every lead, move every deal, run every WhatsApp conversation and bill every customer. All on one platform.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'leads', label: 'Lead Capture', title: 'Capture Every Lead, From Every Channel', body: 'WhatsApp, calls, web forms, Google Ads, JustDial and walk-ins flow into one inbox. Source tags attach automatically so you know what is working. The founder stops missing enquiries that arrived while they were in a meeting.', bullets: ['Multi-channel capture: WhatsApp, forms, calls, ads, walk-ins', 'Source attribution on every lead', 'Mobile push for new enquiries, 24/7'], media: { src: '/img/product/sb-enquiries.mp4', alt: 'Unified lead inbox for a small business' } },
          { key: 'pipeline', label: 'Sales Pipeline', title: 'Move Every Deal to Close', body: 'A visual sales pipeline shows every deal, every stage, every owner. Drag deals between stages. Spot deals closing this week and deals slipping, in one board. Weekly review runs from the pipeline, not a spreadsheet.', bullets: ['Drag-and-drop pipeline tailored to your sales motion', 'Weighted pipeline value by stage probability', 'Follow-up reminders per deal with mobile alerts'], media: { src: '/img/product/sb-pipeline.mp4', alt: 'Visual sales pipeline for an SMB' } },
          { key: 'whatsapp', label: 'WhatsApp Inbox', title: 'Every Conversation, Linked to a Lead', body: 'WhatsApp replies log against the lead or customer automatically. Reply from the lead card, not a separate app. Template library covers quotes, reminders and follow-ups. The next team member picks up the conversation without losing context.', bullets: ['WhatsApp Business API connection, not a reseller', 'Replies log against the lead and customer automatically', 'Pre-approved templates for every common scenario'], media: { src: '/img/product/sb-invoicing.mp4', alt: 'WhatsApp Business inbox inside the CRM' } },
          { key: 'billing', label: 'GST Billing', title: 'Invoices From Won Deals, One Click', body: "When a deal closes, generate the GST invoice from the deal in one click. CGST/SGST/IGST split by state. Share the invoice and UPI payment link on WhatsApp. Payment status syncs back when the customer pays.", bullets: ['One-click GST invoice from a won deal', 'CGST/SGST/IGST split by customer state', 'WhatsApp share of invoice + payment link in one tap'], media: { src: '/img/product/sb-reports.mp4', alt: 'GST invoice generated from a won sales deal' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Things NNC Small Business CRM Does Right',
        lead: [
          'Three jobs an SMB CRM needs to actually do: catch every lead, move every deal, keep every customer coming back.',
          'NNC Digital delivers all three on one platform, without needing an admin or IT team.',
        ],
        items: [
          { icon: 'pipeline', title: "Leads That Don't Get Lost", body: 'Every WhatsApp, call, form and walk-in lands in one inbox with source tagged. Mobile push alerts so the founder catches enquiries that arrived during meetings.', image: '/small-business-crm/images/card1-sm.webp', imageAlt: 'Lead capture across every channel' },
          { icon: 'rocket', title: 'Deals That Keep Moving', body: 'Visual pipeline, drag-and-drop stages, follow-up reminders per deal. Nothing sits silent for a week while the founder forgets to call back.', image: '/small-business-crm/images/card2-sm.webp', imageAlt: 'Active sales pipeline keeping deals moving' },
          { icon: 'whatsapp', title: 'Customers That Come Back', body: 'WhatsApp inbox linked to every customer record. Service history, payment history and conversation history all in one view. Repeat business becomes the easy sale.', image: '/small-business-crm/images/card3-sm.webp', imageAlt: 'Customer record with full service and WhatsApp history' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Small Business CRM Software, Frequently Asked Questions',
        lead: "Questions SMB owners ask before adopting a CRM. What it does, who it's for and how it differs from a spreadsheet.",
        items: [
          { q: 'What does Small Business CRM Software do?', a: "Small Business CRM Software captures leads, moves deals through a sales pipeline, logs every WhatsApp conversation and generates GST invoices. NNC Digital combines all four on one platform for Indian SMBs, with transparent INR pricing and no long-term contracts." },
          { q: "Who is NNC Small Business CRM Software for?", a: "NNC Digital's Small Business CRM is built for Indian small businesses with 2 to 25 team members. Founders, sales leads and customer-facing teams across services, retail, D2C, consulting, agency and B2B startups use the same platform to capture, close and keep customers." },
          { q: 'How does NNC differ from managing leads in a spreadsheet?', a: 'Spreadsheets do not capture WhatsApp replies, do not send follow-up reminders, do not generate GST invoices, do not alert you to new enquiries and do not get updated by five team members at once without conflicts. NNC does all of these as a core feature set.' },
          { q: 'What does setup take for a small business?', a: "Most small businesses go live in a single day. A 2-hour guided onboarding session covers CSV lead import, sales pipeline configuration, WhatsApp Business connection and team training. Teams up to 10 users usually finish setup inside the same afternoon." },
          { q: 'Does NNC Small Business CRM come with WhatsApp?', a: 'Yes. WhatsApp Business API connection is included on every plan from day one, not sold as an add-on. Pre-approved templates, two-way inbox and broadcast campaigns work out of the box.' },
          { q: 'Can I grow with NNC Small Business CRM?', a: "Yes. When your team crosses 10 users or your business adds service, invoicing or multi-branch operations, upgrade to the full NNC CRM platform on the same subscription. Leads, deals, WhatsApp history and workflows carry forward. No re-onboarding." },
        ],
      },
    ],
    cta: {
      title: 'Simple CRM Software for Growing Small Businesses',
      sub: [
        "NNC Digital's Small Business CRM Software captures every lead, moves every deal, logs every WhatsApp conversation and bills every customer.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 3 · Best CRM Software for Small Businesses — comparison shopper
  'best-crm-software-for-small-businesses': {
    keyword: 'best crm software for small businesses',
    angle: 'Comparison shopper — "best" searches are shortlist builders',
    productName: 'NNC Small Business CRM Software',
    metaTitle: 'Best CRM Software for Small Businesses in India | NNC Digital',
    metaDescription:
      "Looking for the best CRM for small businesses? Compare NNC Digital: lead management, sales pipelines, WhatsApp integration, GST billing and INR pricing in one platform.",
    breadcrumb: breadcrumbFor('Best CRM Software for Small Businesses'),
    hero: {
      eyebrow: 'Best CRM Software for Small Businesses',
      title: 'The Best CRM Software for Small Businesses in India',
      lead: [
        "NNC Digital's Small Business CRM ranks on what small businesses actually use day-to-day: WhatsApp follow-ups, simple pipelines, fast billing and no setup drama.",
        'Our Small Business CRM wins shortlists on 1-day setup, transparent INR pricing, no long-term contracts and support from a team in India.',
        'Compare features, pricing and onboarding on one page, then book a demo with your real workflow.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'Why NNC Lands on SMB Shortlists',
        lead: "A closer look at the four things that put NNC Digital on Small Business CRM shortlists: 1-day setup, transparent INR pricing, WhatsApp-native selling and a growth path that does not require migration.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'speed', label: '1-Day Setup', title: '1-Day Setup, Not a 6-Week Project', body: 'NNC Digital ships with pre-configured sales pipelines, lead sources and WhatsApp templates. Most SMBs complete CSV imports, pipeline tuning and team training in a single onboarding session. No implementation project, no consultant fees.', bullets: ['Pre-configured pipeline with editable stages', 'CSV lead and contact import in minutes', 'Team training in one guided 2-hour session'], media: { src: '/img/product/sb-enquiries.mp4', alt: 'NNC Small Business CRM onboarding in one day' } },
          { key: 'pricing', label: 'Transparent Pricing', title: 'Pricing on the Page, Not Behind a Sales Call', body: 'Starter at Rs. 2,999/month, Pro at Rs. 5,999/month, annual billing, 18% GST shown separately. No NDA to see the number. No sales call to get a quote. No per-feature upsell tacked on at renewal.', bullets: ['Pricing listed on the website, not quote-based', 'No long-term contract — leave any month', '30-day free trial, no credit card required'], media: { src: '/img/product/sb-pipeline.mp4', alt: 'Transparent published INR pricing for SMB CRM' } },
          { key: 'whatsapp', label: 'WhatsApp-Native', title: 'WhatsApp Included, Not an Add-On', body: 'Most SMB CRMs sell WhatsApp as a paid integration. NNC connects to WhatsApp Business API directly as a core feature on every plan. Every conversation lives on the lead, every template is pre-approved, every broadcast is logged.', bullets: ['Direct WhatsApp Business API connection, no middleware', 'WhatsApp included on Starter plan, not upsell', 'Replies log against leads and customers automatically'], media: { src: '/img/product/sb-invoicing.mp4', alt: 'WhatsApp-native selling inside NNC Small Business CRM' } },
          { key: 'scale', label: 'Scales With You', title: 'Grows From 5 Users to 500 on the Same Platform', body: 'Start with Starter plan. Add Pro features when you hit 10 users. Migrate to the full NNC CRM platform when you add branches or new modules. All on the same subscription with no data migration project in between.', bullets: ['Starter → Pro → Full NNC CRM path on same subscription', 'Leads, deals and workflows carry forward through upgrades', 'No migration project, no re-onboarding'], media: { src: '/img/product/sb-reports.mp4', alt: 'SMB CRM scaling from small team to full platform' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons NNC Is on Small Business Shortlists',
        lead: [
          'The three things that move NNC Digital from "shortlist candidate" to "chosen vendor" for Indian SMB buyers.',
          'Our Small Business CRM wins on what matters day-to-day, not on a feature-count race.',
        ],
        items: [
          { icon: 'rocket', title: 'Set Up in a Day', body: 'Your team is working in NNC inside the same week you signed up, not six weeks later after an implementation project.', image: '/small-business-crm/images/card1-sm.webp', imageAlt: 'SMB team going live on NNC in one day' },
          { icon: 'pricing', title: 'Priced for Real SMBs', body: 'The price is on the website. The GST is called out. There is no long-term contract. You know what you pay before you book the demo.', image: '/small-business-crm/images/card2-sm.webp', imageAlt: 'Transparent published SMB CRM pricing' },
          { icon: 'help', title: 'Built for India', body: 'WhatsApp Business API, GST invoicing, Razorpay payments and a support team in India. The specifics that matter to Indian SMBs are the defaults, not upgrades.', image: '/small-business-crm/images/card3-sm.webp', imageAlt: 'India-first SMB CRM with WhatsApp and GST built in' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Best CRM Software for Small Businesses, Frequently Asked Questions',
        lead: 'Questions SMB owners ask when building a CRM shortlist. How to evaluate, what to compare and how NNC stacks up.',
        items: [
          { q: 'What makes a CRM the best for a small business?', a: 'Speed to value, pricing transparency, WhatsApp support, GST billing and a product built around the way Indian SMBs actually sell. NNC Digital focuses on these five rather than a feature-count race against enterprise tools.' },
          { q: 'How should I evaluate CRM Software options for my small business?', a: "Set up a demo with your actual workflow, not a scripted vendor walk-through. Import 10-20 of your real leads, run a week of real work, measure how fast your team adopts it and how much admin time it saves. NNC Digital's 30-day free trial is built for exactly this." },
          { q: 'What should I watch out for when choosing a Small Business CRM?', a: 'Long-term contracts, quote-based pricing, per-feature upsells, overseas-only support and CRMs that charge extra for WhatsApp or GST billing. These are the hidden costs that turn a cheap-looking CRM into a budget problem by year two.' },
          { q: 'Why do Indian small businesses choose NNC CRM?', a: 'Three reasons: WhatsApp Business API is native (not an add-on), pricing is INR-first with GST called out, and support is from a team based in India. These are the three gaps in most Americanized CRM tools when used by Indian SMBs.' },
          { q: 'How long does it take to switch from my current Small Business CRM?', a: "Most teams switch inside a single week. CSV imports pull your existing leads, contacts and deals into NNC in a single onboarding session. Your old CRM stays available in read-only until you decide to cut over." },
          { q: 'Is there a free trial of NNC Small Business CRM?', a: 'Yes. 30 days free, full product, no credit card required. The trial includes onboarding support, sample data imports and a dedicated success manager so you can evaluate NNC against your shortlist with your actual workflow.' },
        ],
      },
    ],
    cta: {
      title: 'Add NNC to Your Small Business CRM Shortlist',
      sub: [
        'If you are evaluating CRM Software for your small business, start with the three things that matter day one: 1-day setup, transparent INR pricing and WhatsApp-native selling.',
        "NNC Digital's Small Business CRM combines all three with a 30-day free trial and no long-term contract.",
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 4 · Affordable CRM Software for Small Businesses — price-first
  'affordable-crm-software-for-small-businesses': {
    keyword: 'affordable crm software for small businesses',
    angle: 'Price-first — budget-conscious SMB owner comparing INR pricing',
    productName: 'NNC Affordable CRM Software for Small Businesses',
    metaTitle: 'Affordable CRM Software for Small Businesses in India | NNC',
    metaDescription:
      "Affordable CRM Software for small businesses starting at Rs. 2,999/month. No long contracts, no setup fees, full WhatsApp and GST billing included.",
    breadcrumb: breadcrumbFor('Affordable CRM Software for Small Businesses'),
    hero: {
      eyebrow: 'Affordable CRM Software for Small Businesses',
      title: 'Affordable CRM Software That Does Not Cut Corners',
      lead: [
        "NNC Digital's Affordable CRM Software for Small Businesses starts at Rs. 2,999 per month for up to 5 users. Full WhatsApp Business integration, GST invoicing and sales pipeline included on the Starter plan.",
        'Our Budget-Friendly SMB CRM skips the per-feature upsell. Everything your team needs to sell is on the first plan.',
        'No long-term contracts. No setup fees. 30-day free trial, no credit card required.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: "What's Actually Affordable About NNC",
        lead: "NNC Digital's Affordable CRM Software for Small Businesses is priced for teams on a real budget. Transparent INR pricing, every feature included on day one, no hidden costs and no lock-in contracts.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'starter', label: 'Starter Plan', title: 'Rs. 2,999/Month for 5 Users, Full Features', body: 'Starter plan includes lead management, sales pipeline, WhatsApp Business inbox, GST invoicing and dashboards. Not a trial version, not a locked-down tier — the same core product teams use at scale.', bullets: ['Rs. 2,999 per month for up to 5 users', 'Annual billing with 18% GST shown separately', 'Full feature set on the Starter plan, nothing hidden behind Pro'], media: { src: '/img/product/sb-enquiries.mp4', alt: 'Starter plan pricing page for NNC Small Business CRM' } },
          { key: 'included', label: 'Everything Included', title: 'No Per-Feature Upsells', body: 'WhatsApp Business API is included. GST invoicing is included. Sales pipeline is included. Reports are included. Most competing CRMs charge separately for each; NNC includes them on every plan from day one.', bullets: ['WhatsApp Business API on Starter plan', 'GST invoicing on Starter plan', 'Sales pipeline and reports on Starter plan'], media: { src: '/img/product/sb-pipeline.mp4', alt: 'All features included on the Starter plan' } },
          { key: 'monthly', label: 'Monthly Billing Option', title: 'Annual Not Required to Start', body: 'Annual billing is cheaper, but monthly billing is available at a modest premium. Teams uncertain about lock-in can start monthly, switch to annual once they trust the product. No contract term required either way.', bullets: ['Monthly billing option available', 'Annual billing option for lower effective price', 'No long-term contract required on either'], media: { src: '/img/product/sb-invoicing.mp4', alt: 'Monthly and annual billing options for small business CRM' } },
          { key: 'zero', label: 'Zero Hidden Costs', title: 'No Setup Fee, No Training Fee, No Sales Call Fee', body: 'Setup is included. Team training is included. Onboarding success manager is included. The monthly subscription is the cost — not the starting point of a quote-based sales conversation.', bullets: ['No setup or implementation fee', 'Team training included in onboarding', 'Dedicated success manager included on every plan'], media: { src: '/img/product/sb-reports.mp4', alt: 'Zero hidden costs for small business CRM' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons NNC Is Genuinely Affordable',
        lead: [
          "Affordable CRM Software often means 'cheap starting price plus expensive upgrades.' NNC Digital genuinely means affordable: the Starter plan is the full product.",
          'Our pricing is designed for Indian SMBs with real budgets, not US buyers converted to USD.',
        ],
        items: [
          { icon: 'pricing', title: 'All-In Monthly Price', body: 'Rs. 2,999/month covers up to 5 users with full features. No per-user escalators, no add-on modules, no "premium support" fee.', image: '/small-business-crm/images/card1-sm.webp', imageAlt: 'All-inclusive monthly SMB CRM pricing' },
          { icon: 'rocket', title: 'Every Feature on Every Plan', body: 'WhatsApp, GST billing, sales pipeline, reports — included on Starter. Pro plan adds scale and advanced features, not the basics.', image: '/small-business-crm/images/card2-sm.webp', imageAlt: 'All CRM features included on the starter plan' },
          { icon: 'help', title: 'No Hidden Costs', body: 'No setup fee, no training fee, no sales call to see the price. The subscription is the cost. The price on the website is the price you pay.', image: '/small-business-crm/images/card3-sm.webp', imageAlt: 'No hidden costs in NNC SMB CRM pricing' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Affordable CRM Software for Small Businesses, Frequently Asked Questions',
        lead: 'Questions price-conscious SMB owners ask before adopting an affordable CRM. Pricing, included features, cancellation and comparison to free options.',
        items: [
          { q: 'What is Affordable CRM Software for small businesses?', a: "Affordable CRM Software for small businesses is CRM priced within an SMB budget — typically under Rs. 5,000/month for a 5-person team with full features included. NNC Digital's Starter plan is Rs. 2,999/month for up to 5 users with no per-feature upsells." },
          { q: 'How much does NNC CRM cost per month?', a: 'Starter plan is Rs. 2,999 per month for up to 5 users; Pro plan is Rs. 5,999 per month for up to 10 users. Both annually billed with 18% GST shown separately. Monthly billing is available at a modest premium.' },
          { q: "What's included on the NNC Starter plan?", a: 'Centralized enquiry management, sales pipeline with stages and owners, WhatsApp Business API integration, GST invoicing, basic reports and dashboards, email and chat support. Full product, not a feature-limited trial tier.' },
          { q: 'Are there any hidden fees with NNC Small Business CRM?', a: 'No. Setup is included. Team training is included in the 2-hour onboarding session. A dedicated success manager is included on every plan. The subscription is the cost — no setup fee, no implementation fee, no training charge.' },
          { q: "Can I cancel if NNC doesn't work for my small business?", a: "Yes. There is no long-term contract. You can cancel any month on monthly billing, or at renewal on annual billing. The 30-day free trial gives you a full product evaluation before you pay anything. If you cancel, your data exports to CSV or Excel in one click." },
          { q: 'How does NNC compare to free CRMs?', a: 'Free CRMs are typically free up to a small limit (contacts, users, emails) and charge for usage beyond. They also often lack WhatsApp Business, GST invoicing and India-based support. NNC Digital includes all three as paid defaults, which usually costs less overall than a free CRM once you add the integrations.' },
        ],
      },
    ],
    cta: {
      title: "Affordable CRM Software That Doesn't Compromise",
      sub: [
        "NNC Digital's Affordable CRM Software starts at Rs. 2,999 per month with WhatsApp Business, GST invoicing and sales pipeline included on day one.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 5 · Small Business Management Software — broader business management angle
  'small-business-management-software': {
    keyword: 'small business management software',
    angle: 'Broader business management — leads, sales, customers, invoicing, reports',
    productName: 'NNC Small Business Management Software',
    metaTitle: 'Small Business Management Software for Growing Teams | NNC',
    metaDescription:
      "Run your small business on one platform: leads, sales, customers, invoicing and reports. NNC Digital's Small Business Management Software for Indian SMBs.",
    breadcrumb: breadcrumbFor('Small Business Management Software'),
    hero: {
      eyebrow: 'Small Business Management Software',
      title: 'Small Business Management Software for Growing Teams',
      lead: [
        "NNC Digital's Small Business Management Software runs the business side of a small company: leads, sales pipeline, customer records, GST invoicing, payment tracking and daily reports.",
        'Our Business Management CRM for Small Teams replaces five separate tools with one platform, so the owner stops switching apps and starts running the business.',
        'Built for Indian small businesses from 2-person startups to 25-person growing teams.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What NNC Manages in a Small Business',
        lead: "NNC Digital's Small Business Management Software goes beyond a CRM. Leads and sales, customers and repeat business, invoicing and payments, daily reports and the owner dashboard — all on one login.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'sales', label: 'Leads & Sales', title: 'Capture, Close, Convert', body: 'Leads arrive from WhatsApp, calls, forms, Google Ads and walk-ins into one inbox. Deals move through a visual pipeline with follow-up reminders and WhatsApp replies linked. The full capture-to-close flow sits on one platform.', bullets: ['Multi-channel lead capture into one inbox', 'Visual sales pipeline with drag-and-drop stages', 'Follow-up reminders and WhatsApp replies per deal'], media: { src: '/img/product/sb-enquiries.mp4', alt: 'Lead capture and sales pipeline for an SMB' } },
          { key: 'customers', label: 'Customers & Repeat', title: 'Keep Customers Coming Back', body: 'Every customer record tracks purchase history, WhatsApp conversations, payment history and next-service reminders. Repeat business becomes the easy sale because the context is already there when they return.', bullets: ['Customer records with purchase and payment history', 'WhatsApp conversation thread per customer', 'Automated follow-up reminders for repeat sales'], media: { src: '/img/product/sb-pipeline.mp4', alt: 'Customer record with full history for repeat business' } },
          { key: 'billing', label: 'Invoices & Payments', title: 'GST Invoices, Payment Tracking', body: 'Generate GST-compliant invoices from won deals in one click with CGST/SGST/IGST split by state. Share payment links on WhatsApp. Track pending collections. Reconcile branch petty cash if you have multiple locations.', bullets: ['One-click GST invoice generation', 'UPI payment links shared on WhatsApp', 'Pending collections tracker with automatic reminders'], media: { src: '/img/product/sb-invoicing.mp4', alt: 'GST invoicing and payment tracking' } },
          { key: 'reports', label: 'Reports & Dashboard', title: 'Daily Numbers, Owner View', body: 'Daily dashboard shows revenue, pipeline, pending collections and top deals. Weekly owner summary emails to WhatsApp. Monthly reports export to Excel. The business runs on numbers, not on memory.', bullets: ['Live daily dashboard for revenue and pipeline', 'Weekly owner summary delivered to WhatsApp', 'Monthly reports exportable to Excel'], media: { src: '/img/product/sb-reports.mp4', alt: 'Daily business dashboard with revenue and pipeline numbers' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons SMB Owners Pick a Management Platform',
        lead: [
          'Running a small business on five separate tools means five subscriptions, five interfaces, five logins and five sources of truth.',
          "NNC Digital's Small Business Management Software replaces all five with one integrated platform where every module shares the same data.",
        ],
        items: [
          { icon: 'rocket', title: 'One Platform, Five Tools Replaced', body: 'CRM, WhatsApp tool, invoicing app, payment tracker and reporting spreadsheet — all replaced by one NNC login. No more subscription sprawl.', image: '/small-business-crm/images/card1-sm.webp', imageAlt: 'One platform replacing five tools for SMBs' },
          { icon: 'reports', title: 'Numbers the Owner Needs', body: 'Revenue today, pipeline this week, pending collections, top deals, top customers. The numbers that go in the weekly review are the same ones on the daily dashboard.', image: '/small-business-crm/images/card2-sm.webp', imageAlt: 'Owner dashboard with weekly review numbers' },
          { icon: 'pipeline', title: 'Runs the Day, Reports the Week', body: 'Operations module runs the day. Reporting module summarizes the week. The two share the same data so the owner summary matches what actually happened.', image: '/small-business-crm/images/card3-sm.webp', imageAlt: 'Integrated operations and reporting for SMBs' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Small Business Management Software, Frequently Asked Questions',
        lead: "Questions SMB owners ask before adopting a business management platform. Scope, tool replacement, reporting and growth path.",
        items: [
          { q: 'What is Small Business Management Software?', a: "Small Business Management Software is end-to-end software for running a small business: leads, sales pipeline, customer records, GST invoicing, payment tracking and daily reports. NNC Digital combines all of these on one platform so SMB owners stop juggling multiple tools." },
          { q: 'What business functions does NNC Small Business Management cover?', a: 'Lead capture across channels, sales pipeline, WhatsApp customer conversations, GST-compliant invoicing, payment tracking, pending collections, daily business dashboard and weekly owner reporting. All on one login with shared data across modules.' },
          { q: 'How is Small Business Management Software different from a CRM?', a: 'A CRM focuses on customer relationships: leads, pipelines, conversations. Small Business Management Software adds the business operations layer: invoicing, payments, reporting, dashboards. NNC Digital includes both because SMBs need to run the business, not just manage the customers.' },
          { q: 'Does NNC Small Business Management replace Tally or Vyapar?', a: "NNC Digital handles the sales-side invoicing and payment collection: GST invoices from won deals, UPI payment links, pending collections tracking. For full accounting (ledger entries, journal, P&L), teams typically continue to use Tally or similar — NNC exports GSTR-1-ready data and Excel to feed into them cleanly." },
          { q: 'Can I get daily reports from NNC?', a: 'Yes. The daily dashboard shows revenue, pipeline, pending collections and top deals live. Weekly owner summaries deliver to WhatsApp automatically. Monthly reports export to Excel for board or investor updates.' },
          { q: 'Does NNC scale as my small business grows?', a: 'Yes. Starter plan is for 5 users. Pro plan is for 10 users. Beyond that, upgrade to the full NNC CRM platform with multi-branch support, service management and advanced reporting. Same subscription path, no migration project required.' },
        ],
      },
    ],
    cta: {
      title: 'Run Your Small Business on One Platform',
      sub: [
        "NNC Digital's Small Business Management Software replaces 5 tools with one login: leads, sales, customers, invoicing and reports.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 6 · Customer Management Software for Small Businesses — customer-first
  'customer-management-software-for-small-businesses': {
    keyword: 'customer management software for small businesses',
    angle: 'Customer-first — relationships, repeat business, retention',
    productName: 'NNC Customer Management Software for Small Businesses',
    metaTitle: 'Customer Management Software for Small Businesses | NNC',
    metaDescription:
      "Keep every customer record, every WhatsApp conversation and every purchase in one place. NNC Digital's Customer Management Software for small businesses in India.",
    breadcrumb: breadcrumbFor('Customer Management Software for Small Businesses'),
    hero: {
      eyebrow: 'Customer Management Software for Small Businesses',
      title: 'Customer Management Software That Builds Repeat Business',
      lead: [
        "NNC Digital's Customer Management Software for Small Businesses keeps every customer record, every WhatsApp conversation, every purchase and every follow-up in one view.",
        'Our Customer Relationship Management Software for SMBs turns one-time buyers into repeat customers by making sure nobody falls through the cracks.',
        'Built for Indian small businesses that know keeping an existing customer is cheaper than winning a new one.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What Customer Management Software Looks Like in NNC',
        lead: "Customer Management Software is how small businesses stop losing customers to forgetfulness. NNC Digital keeps every record, every conversation, every purchase and every follow-up in one view so repeat business becomes the easy sale.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'record', label: 'Customer Record', title: 'One Customer, One Timeline', body: 'Every customer gets a single timeline: their first enquiry, their calls, their WhatsApp chats, their purchases, their invoices, their feedback. Any team member can open the customer record and have the full history in 10 seconds — no "hold on, let me check with my colleague" moment.', bullets: ['Single timeline per customer across all interactions', 'Purchase, call, WhatsApp and feedback history in one view', 'Any team member can pick up context instantly'], media: { src: '/img/product/sb-enquiries.mp4', alt: 'Single customer timeline in NNC Customer Management Software' } },
          { key: 'segment', label: 'Smart Segments', title: 'Group Customers Who Act Alike', body: 'Segment by last purchase date, total spend, product bought, city, enquiry source. Send a different WhatsApp campaign to high-spend repeat buyers than to one-time budget buyers. The segmentation drives the retention strategy.', bullets: ['Segment by last purchase, spend, product and city', 'Save segments and refresh them live', 'WhatsApp campaigns targeted per segment'], media: { src: '/img/product/sb-pipeline.mp4', alt: 'Customer segmentation for smart retention campaigns' } },
          { key: 'reengage', label: 'Re-engage Dormant', title: 'Win Back Customers Before They Forget You', body: "The customers most likely to buy again are the ones you have not talked to in 45-90 days. NNC flags them automatically and sends a pre-approved WhatsApp re-engagement template on your behalf. Repeat business you'd otherwise lose, recovered quietly in the background.", bullets: ['Auto-flag customers dormant for 45-90 days', 'Pre-approved WhatsApp re-engagement templates', 'Track which customers re-engage and buy again'], media: { src: '/img/product/sb-invoicing.mp4', alt: 'Automatic re-engagement of dormant customers' } },
          { key: 'ltv', label: 'Lifetime Value', title: 'Know Your Best Customers', body: 'Rank customers by lifetime value, not just last-month revenue. Protect the top 20% with personal attention. Upsell the middle 60% with targeted WhatsApp offers. Re-engage the bottom 20% systematically. Three strategies, one dashboard.', bullets: ['Customer lifetime value ranking', 'Top 20% get personal attention workflows', 'Middle 60% get WhatsApp upsell campaigns'], media: { src: '/img/product/sb-reports.mp4', alt: 'Customer lifetime value ranking and retention strategy' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Why SMBs Need Customer Management Software, Not Just a Sales CRM',
        lead: [
          'A sales CRM stops at the deal. Customer Management Software continues through the next purchase, the one after that, and the one after that.',
          'For most Indian SMBs, repeat business is the margin — not the first sale.',
        ],
        items: [
          { icon: 'rocket', title: 'Context in 10 Seconds', body: 'Any team member can open a customer record and see the full history — purchases, conversations, invoices, preferences. No handoff gaps, no "let me check with my colleague" delays.', image: '/small-business-crm/images/card1-sm.webp', imageAlt: 'Full customer context for every team member' },
          { icon: 'pricing', title: 'Repeat Business on Autopilot', body: 'Dormant customer flags, pre-approved WhatsApp templates and segment-based campaigns bring back customers who would otherwise quietly drift away. Repeat sales without a dedicated retention team.', image: '/small-business-crm/images/card2-sm.webp', imageAlt: 'Autopilot repeat business for small business' },
          { icon: 'help', title: 'Loyalty You Can Measure', body: 'Customer lifetime value ranks every customer. Repeat purchase rate tracks monthly. Churn flags appear in dashboards. Retention becomes a measurable number, not a vague feeling.', image: '/small-business-crm/images/card3-sm.webp', imageAlt: 'Measurable customer loyalty metrics for SMBs' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Customer Management Software for Small Businesses, Frequently Asked Questions',
        lead: 'Questions SMB owners ask when evaluating customer management software focused on retention and repeat business.',
        items: [
          { q: 'What is Customer Management Software for small businesses?', a: 'Customer Management Software for small businesses keeps every customer record, conversation, purchase and follow-up in one place — so repeat business becomes the default, not the exception. NNC Digital does this with WhatsApp Business, purchase history and automated re-engagement built in.' },
          { q: 'How is it different from a CRM?', a: 'A CRM is primarily about winning new deals. Customer Management Software is primarily about keeping customers you have already won. NNC Digital does both in one platform — the sales CRM side closes deals, the customer management side ensures they come back.' },
          { q: 'How does NNC help with repeat business?', a: "By auto-flagging dormant customers (45-90 days without contact), sending pre-approved WhatsApp re-engagement templates, segmenting customers by lifetime value and triggering different workflows for high, mid and low-value buyers. Repeat business happens by default, not by someone remembering to do it." },
          { q: 'Can my team see full customer history on every record?', a: "Yes. Every customer record is a single timeline with purchases, calls, WhatsApp chats, invoices and feedback in chronological order. Any team member can open the record and have 10-second context — no handoff gaps, no 'let me check with my colleague.'" },
          { q: 'Does NNC integrate with WhatsApp for customer conversations?', a: 'Yes. WhatsApp Business API is included on the Starter plan. Every WhatsApp conversation is logged on the customer record. Pre-approved templates handle re-engagement, offers and renewals. The CRM is WhatsApp-native, not WhatsApp-adjacent.' },
          { q: 'How much does NNC Customer Management Software cost?', a: 'Rs. 2,999 per month for the Starter plan with up to 5 users, Rs. 5,999 per month for Pro with up to 10 users. Both annually billed with 18% GST shown separately. Customer management, sales CRM and WhatsApp Business are included on both plans.' },
        ],
      },
    ],
    cta: {
      title: 'Turn One-Time Buyers Into Repeat Customers',
      sub: [
        "NNC Digital's Customer Management Software keeps every customer record, conversation and purchase in one place, so repeat business becomes the default.",
        'Start your 30-day free trial and see how retention becomes a system, not a scramble.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 7 · CRM Software for Startups — startup-specific angle
  'crm-software-for-startups': {
    keyword: 'crm software for startups',
    angle: 'Startup-specific — early-stage founders, fast setup, scales with growth',
    productName: 'NNC CRM Software for Startups',
    metaTitle: 'CRM Software for Startups — Fast Setup, Scales with You | NNC',
    metaDescription:
      "CRM Software built for Indian startups: 1-day setup, WhatsApp-native, no long contract and a clear upgrade path from 5 users to 50. Transparent INR pricing.",
    breadcrumb: breadcrumbFor('CRM Software for Startups'),
    hero: {
      eyebrow: 'CRM Software for Startups',
      title: 'CRM Software Built for Indian Startups',
      lead: [
        "NNC Digital's CRM Software for Startups is designed for the first 5 people and scales to the next 50. 1-day setup, WhatsApp-native and priced for pre-revenue teams.",
        'Our Startup CRM does not require a Series A to use. Everything a founding team needs to track leads, close deals and keep customers happy is in the Starter plan.',
        'Built for Indian startups across SaaS, D2C, services and creator businesses.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'Why NNC Fits a Startup, Not an Enterprise',
        lead: "Enterprise CRMs are priced for 100-person sales teams and take 3 months to deploy. NNC Digital's Startup CRM runs on day one, costs less than most SaaS tools and grows with the team — from the founding 3 to the first 50 hires.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'day1', label: 'Day 1 Setup', title: 'The CRM Is Working Before Lunch', body: 'Sign up in the morning, import leads from your Google Sheet, set up a pipeline, train the founding team, start closing deals. No implementation project, no onboarding consultant, no three-month deployment. The CRM is live before the end of day one.', bullets: ['Sign up and import leads in 15 minutes', 'Pipeline and WhatsApp live in 2 hours', 'Founding team trained in a 1-hour session'], media: { src: '/img/product/sb-enquiries.mp4', alt: 'Day-1 startup CRM setup in under 2 hours' } },
          { key: 'cheap', label: 'Pre-Revenue Pricing', title: 'Rs. 2,999 per Month for the First Five', body: 'Starter plan is Rs. 2,999 per month for up to 5 users — cheaper than most SaaS subscriptions a startup already pays for. No enterprise commitment, no annual contract required, no per-seat escalators that break the burn plan.', bullets: ['Rs. 2,999/month covers the founding team', 'Monthly billing option, no annual lock-in', 'No per-seat escalators as the team grows past 5'], media: { src: '/img/product/sb-pipeline.mp4', alt: 'Pre-revenue pricing for startup CRM' } },
          { key: 'scale', label: 'Scales to 50', title: 'The Same CRM When You Hire the 50th Rep', body: "When the Seed round closes and you hire a sales team, NNC does not need to be replaced. Add users on Pro plan, migrate to the full NNC CRM platform when you need branches or advanced workflows. Same subscription, same data, no migration project between fundraises.", bullets: ['Starter → Pro → Full NNC on same subscription', 'Leads and deals carry forward through every upgrade', 'No CRM replacement project after your Seed/Series A'], media: { src: '/img/product/sb-invoicing.mp4', alt: 'Startup CRM scaling from founding team to 50 users' } },
          { key: 'india', label: 'India-First', title: 'WhatsApp, UPI and GST From Day One', body: 'Most Startup CRMs from US vendors treat WhatsApp as an afterthought and GST as an unsupported edge case. NNC treats them as defaults. WhatsApp Business API, UPI collections via Razorpay and GST invoicing are included on the Starter plan.', bullets: ['WhatsApp Business API included on Starter', 'UPI payment collection via Razorpay', 'GST-compliant invoicing from day one'], media: { src: '/img/product/sb-reports.mp4', alt: 'India-first startup CRM with WhatsApp and GST built in' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Indian Startups Pick NNC',
        lead: [
          'Startups do not have time for enterprise CRM deployments, budget for enterprise CRM pricing, or patience for CRMs that fight Indian workflows.',
          'NNC Digital solves all three at once — fast, cheap, India-native.',
        ],
        items: [
          { icon: 'rocket', title: 'Live the Same Day', body: 'The CRM is working by lunch on day one. Leads imported, pipeline live, WhatsApp connected, team trained. No deployment project, no consultant fees.', image: '/small-business-crm/images/card1-sm.webp', imageAlt: 'Startup CRM live on day one' },
          { icon: 'pricing', title: 'Cheaper Than Your Other SaaS', body: 'Rs. 2,999 per month is less than most startup SaaS subscriptions — notion, slack, figma. No reason to delay the CRM decision for cost.', image: '/small-business-crm/images/card2-sm.webp', imageAlt: 'Startup CRM cheaper than other SaaS tools' },
          { icon: 'help', title: 'Built for How Indian Startups Sell', body: 'WhatsApp replies, UPI collections, GST invoices. The three things every Indian startup needs that most US-built CRMs cannot do well.', image: '/small-business-crm/images/card3-sm.webp', imageAlt: 'India-first workflow for startup CRM' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'CRM Software for Startups, Frequently Asked Questions',
        lead: 'Questions founders ask before picking a CRM. Cost, speed, scale and India-specific needs.',
        items: [
          { q: 'Why do startups need a CRM at all?', a: 'The first 10 deals can be managed on a Google Sheet. The next 100 cannot. A CRM gives founders a single source of truth on who is in the pipeline, what stage every deal is at and which customers need follow-up — before the lack of process starts costing deals.' },
          { q: 'When is the right time for a startup to adopt a CRM?', a: 'When the founding team has more than 10 active leads at any point, or when more than one person needs visibility into the pipeline. Before that, a spreadsheet is fine. After that, a CRM pays for itself in the first lost-deal it prevents.' },
          { q: 'How much does NNC CRM cost for a startup?', a: 'Rs. 2,999 per month for up to 5 users on Starter, Rs. 5,999 per month for up to 10 users on Pro. Monthly billing available. Less than most SaaS subscriptions a startup already pays for, with WhatsApp, GST and UPI collection included.' },
          { q: "Will the CRM still work when we hit Series A and hire 30 people?", a: 'Yes. Upgrade from Starter to Pro, then migrate to the full NNC CRM platform for advanced workflows and multi-branch support. Same subscription path, no data migration project, no CRM replacement after every fundraise.' },
          { q: 'What makes NNC different from US-built startup CRMs?', a: 'WhatsApp Business API, UPI payment collection via Razorpay, GST-compliant invoicing and support from a team based in India. These are defaults, not integrations. Most US-built CRMs treat them as paid add-ons or do not support them well.' },
          { q: 'Is there a free trial for startups?', a: 'Yes. 30 days free, full product, no credit card required. Includes onboarding support and a dedicated success manager so the founding team can evaluate NNC against your actual pipeline, not a demo script.' },
        ],
      },
    ],
    cta: {
      title: 'CRM Software Startups Actually Use',
      sub: [
        "NNC Digital's Startup CRM is live on day one, costs less than most SaaS subscriptions you already pay for and scales from 5 users to 50 on the same subscription.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 8 · Lead Management Software for Small Businesses — lead-first angle
  'lead-management-software-for-small-businesses': {
    keyword: 'lead management software for small businesses',
    angle: 'Lead-first — capture, qualify, assign, nurture for small teams',
    productName: 'NNC Lead Management Software for Small Businesses',
    metaTitle: 'Lead Management Software for Small Businesses in India | NNC',
    metaDescription:
      "Capture, qualify and nurture every lead with NNC Digital's Lead Management Software for Small Businesses. Multi-channel inbox, auto-assignment and WhatsApp follow-ups.",
    breadcrumb: breadcrumbFor('Lead Management Software for Small Businesses'),
    hero: {
      eyebrow: 'Lead Management Software for Small Businesses',
      title: 'Lead Management Software That Stops Losing Enquiries',
      lead: [
        "NNC Digital's Lead Management Software for Small Businesses captures every enquiry from WhatsApp, calls, forms, Google Ads and JustDial into one inbox.",
        'Our Small Business Lead CRM qualifies, routes and follows up automatically so the founder stops answering WhatsApp at midnight.',
        'Built for Indian small businesses that cannot afford to lose a lead to a slow response.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What Lead Management Looks Like in NNC',
        lead: "Lead Management Software for Small Businesses stops enquiries from falling through the cracks. NNC Digital captures every lead from every channel, qualifies them against your rules, routes them to the right rep and keeps follow-up on autopilot.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'capture', label: 'Multi-Channel Capture', title: 'Every Enquiry In One Inbox', body: "WhatsApp, calls, website forms, Google Ads, Facebook Lead Ads, JustDial and walk-ins — all land in one unified inbox. No more 'did you see the WhatsApp from the Noida lead?' on morning stand-ups. Every enquiry gets the same treatment regardless of channel.", bullets: ['WhatsApp Business API, Facebook Lead Ads and Google Ads connected', 'Website forms and JustDial auto-sync into the CRM', 'Walk-ins and calls captured by mobile app'], media: { src: '/img/product/sb-enquiries.mp4', alt: 'Multi-channel lead capture into one unified inbox' } },
          { key: 'qualify', label: 'Auto-Qualification', title: 'Hot Leads Rise to the Top', body: "Score leads automatically against your rules: budget signals, source quality, response time, keywords used. Hot leads surface in the 'Call Now' queue; cold ones drop into a nurture flow. The founder stops wasting time on tyre-kickers.", bullets: ['Rule-based lead scoring (source, keywords, response time)', 'Hot leads auto-flagged for immediate action', 'Cold leads drop into automated nurture sequences'], media: { src: '/img/product/sb-pipeline.mp4', alt: 'Automatic lead qualification for small business' } },
          { key: 'route', label: 'Smart Routing', title: 'Right Lead to the Right Rep', body: 'Route leads by product interest, geography, source or round-robin across available reps. Owners get leads instantly on mobile, reps work their queue through the day, nothing sits unassigned in the general inbox for a day and a half.', bullets: ['Rule-based routing (product, geography, source)', 'Round-robin assignment across available reps', 'Mobile push alerts for new high-priority leads'], media: { src: '/img/product/sb-invoicing.mp4', alt: 'Smart lead routing for small business sales team' } },
          { key: 'nurture', label: 'Auto Follow-Up', title: 'Follow-Up That Does Not Need Reminders', body: 'Pre-approved WhatsApp templates handle the first, third and seventh day follow-ups automatically. Missed-call sequences trigger within minutes. The founder sleeps; the CRM keeps the conversation alive until the lead is ready to buy.', bullets: ['Day 1, 3 and 7 WhatsApp follow-up templates', 'Missed-call auto-follow-up within minutes', 'Pause nurture when the lead replies'], media: { src: '/img/product/sb-reports.mp4', alt: 'Automated WhatsApp lead nurture for small businesses' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons SMBs Lose Leads Without NNC',
        lead: [
          'Most small business lead loss is not a sales skill problem. It is a capture, routing or follow-up problem.',
          'NNC Digital solves all three before sales skill even enters the picture.',
        ],
        items: [
          { icon: 'rocket', title: 'Nothing Slips Through Channels', body: 'Every enquiry from every channel — WhatsApp, forms, Ads, calls, JustDial — lands in the same inbox. Nothing hides in a rep\'s personal WhatsApp or a shared Gmail label.', image: '/small-business-crm/images/card1-sm.webp', imageAlt: 'All channels into one inbox for small business leads' },
          { icon: 'pricing', title: 'Response Time Stays Under 5 Minutes', body: 'Mobile alerts, auto-assignment and WhatsApp auto-reply templates mean every hot lead gets first contact in under five minutes — the threshold where conversion rates drop sharply.', image: '/small-business-crm/images/card2-sm.webp', imageAlt: 'Fast lead response time for small business' },
          { icon: 'help', title: 'Follow-Up Runs on Autopilot', body: 'Day 1, 3 and 7 WhatsApp templates fire automatically. Cold leads stay warm. Hot leads stay hot. The founder stops relying on memory and stays focused on closing.', image: '/small-business-crm/images/card3-sm.webp', imageAlt: 'Autopilot lead follow-up for small business' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Lead Management Software for Small Businesses, Frequently Asked Questions',
        lead: 'Questions SMB owners ask when evaluating lead management software — capture, routing, follow-up and ROI.',
        items: [
          { q: 'What is Lead Management Software for small businesses?', a: 'Lead Management Software for small businesses captures enquiries from every channel, qualifies them against your rules, routes them to the right salesperson and automates follow-up. NNC Digital does all four in one platform with WhatsApp Business built in.' },
          { q: 'Which lead sources does NNC capture automatically?', a: 'WhatsApp Business API, website forms, Google Ads, Facebook Lead Ads, JustDial, IndiaMART and inbound calls through CallerDesk/MyOperator. Walk-ins and offline leads can be added manually or via the NNC mobile app.' },
          { q: 'How fast does NNC route a new lead to a sales rep?', a: 'In seconds. Routing rules fire the moment the lead lands — by product interest, geography, source or round-robin. The assigned rep gets a mobile push notification within seconds and a WhatsApp alert within a minute.' },
          { q: 'Can NNC follow up with leads automatically on WhatsApp?', a: 'Yes. Pre-approved WhatsApp templates fire on day 1, 3 and 7 by default. Missed-call sequences trigger within minutes. Nurture sequences pause automatically when the lead replies, resume if the lead goes quiet again.' },
          { q: 'What happens to unqualified leads?', a: "Cold leads drop into automated nurture sequences and surface again if they re-engage — a click, a reply or a form visit. Nothing is thrown away; the CRM keeps them warm so a future surge in buying intent does not need a rediscovery cost." },
          { q: 'How much does NNC Lead Management Software cost?', a: 'Rs. 2,999 per month for Starter (up to 5 users), Rs. 5,999 per month for Pro (up to 10 users). Both include multi-channel capture, auto-routing, WhatsApp follow-up and lead scoring. Annual billing with 18% GST shown separately.' },
        ],
      },
    ],
    cta: {
      title: 'Stop Losing Leads to Slow Follow-Up',
      sub: [
        "NNC Digital's Lead Management Software captures every enquiry, routes it to the right rep in seconds and automates WhatsApp follow-up on day 1, 3 and 7.",
        'Start your 30-day free trial and stop losing leads to slow response.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 9 · Sales CRM for Small Businesses — SMB-first framing
  //     Coexists with /sales-crm-software-for-small-businesses/ in the Sales
  //     CRM suite. That page is Sales-first ("we're a Sales CRM, we also fit
  //     SMBs"). This page is SMB-first ("we're a Small Business CRM, we have
  //     sales built in"). Angle approved by user on 2026-12-14.
  'sales-crm-for-small-businesses': {
    keyword: 'sales crm for small businesses',
    angle: 'SMB-first with sales built in — different frame from Sales-first page',
    productName: 'NNC Sales CRM for Small Businesses',
    metaTitle: 'Sales CRM for Small Businesses — Simple Pipeline, WhatsApp | NNC',
    metaDescription:
      "Sales CRM built into a Small Business platform. NNC Digital runs lead capture, sales pipeline and WhatsApp follow-ups for small teams, without enterprise complexity.",
    breadcrumb: breadcrumbFor('Sales CRM for Small Businesses'),
    hero: {
      eyebrow: 'Sales CRM for Small Businesses',
      title: 'Sales CRM Inside a Small Business CRM, Not a Separate Tool',
      lead: [
        "NNC Digital is a Small Business CRM that has sales pipeline, lead management, WhatsApp follow-ups and GST billing built in. Not a separate Sales CRM with an SMB tier bolted on.",
        'Our Integrated SMB Sales CRM gives founders one platform for leads, deals, customers and invoices, with the same login across every function.',
        'Built for Indian small businesses that do not want five tools when one is enough.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'Sales CRM Inside a Small Business Platform',
        lead: "Most Sales CRMs are standalone tools that force SMBs to buy and integrate separately for billing, WhatsApp and reporting. NNC Digital's Sales CRM for Small Businesses is part of a full SMB platform — one login, one data set, one subscription.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'pipeline', label: 'Visual Pipeline', title: 'Drag-and-Drop Deals Through Stages', body: 'Visual Kanban pipeline with your actual sales stages — Enquiry, Qualified, Demo Booked, Quote Sent, Won. Drag deals through stages, see pipeline value by stage, filter by salesperson or product. The whole pipeline fits on one screen for the founder.', bullets: ['Kanban pipeline with configurable stages', 'Pipeline value by stage with win probability', 'Filter by salesperson, product or source'], media: { src: '/img/product/sb-enquiries.mp4', alt: 'Visual sales pipeline for small business CRM' } },
          { key: 'followup', label: 'WhatsApp Follow-Up', title: 'Reply, Quote and Nudge Inside the Deal', body: 'The deal record has WhatsApp built in. Reply to the customer, send a quote, share a payment link, nudge if they go quiet — all without leaving the CRM. Every message logs against the deal timeline automatically.', bullets: ['WhatsApp inbox embedded in the deal record', 'Send quotes and payment links from the deal', 'Automated nudge templates for quiet deals'], media: { src: '/img/product/sb-pipeline.mp4', alt: 'WhatsApp follow-up inside the deal record' } },
          { key: 'quote', label: 'Quote → Invoice', title: 'Close With a Click, Not a Handoff', body: 'When the deal is won, generate a GST-compliant invoice from the quote in one click. No handoff to the billing team, no re-entry of line items. The quote becomes the invoice becomes the payment link.', bullets: ['One-click conversion from quote to GST invoice', 'Line items carry forward automatically', 'Invoice and payment status link to the deal'], media: { src: '/img/product/sb-invoicing.mp4', alt: 'Quote to invoice in one click for SMB sales CRM' } },
          { key: 'owner', label: 'Owner View', title: 'The Founder Dashboard', body: 'Monthly forecast, win rate by salesperson, stuck deals, top customers, pipeline age. The founder dashboard shows the five numbers that actually drive the business, not a configurable grid of 50 widgets.', bullets: ['Monthly forecast with win probability', 'Win rate per salesperson and per product', 'Stuck-deal flags with suggested next action'], media: { src: '/img/product/sb-reports.mp4', alt: 'Founder dashboard for small business sales CRM' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons SMBs Pick an Integrated Sales CRM',
        lead: [
          'A standalone Sales CRM is great if your team only sells. SMBs also bill, collect and retain — on the same deal, often in the same week.',
          'NNC Digital is the integrated option for teams that do all four.',
        ],
        items: [
          { icon: 'rocket', title: 'Pipeline + Billing + WhatsApp, One Tool', body: 'Sales pipeline, GST invoicing and WhatsApp follow-up on one login — not three subscriptions stitched together with Zapier.', image: '/small-business-crm/images/card1-sm.webp', imageAlt: 'Integrated sales CRM for small business' },
          { icon: 'pricing', title: 'Priced for Small Teams, Not Enterprise', body: 'Rs. 2,999/month for 5 users. No per-feature upsells, no quote-based pricing, no annual enterprise contract.', image: '/small-business-crm/images/card2-sm.webp', imageAlt: 'Small team pricing for sales CRM' },
          { icon: 'help', title: 'Simple Enough for Day-One Adoption', body: 'Visual pipeline, WhatsApp-first workflow, India-native billing. A small-business salesperson is productive on NNC in an hour, not after a two-week training program.', image: '/small-business-crm/images/card3-sm.webp', imageAlt: 'Simple sales CRM with day-one adoption' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Sales CRM for Small Businesses, Frequently Asked Questions',
        lead: "Questions SMB owners ask when choosing between a standalone Sales CRM and an integrated Small Business CRM with sales built in.",
        items: [
          { q: 'What is a Sales CRM for small businesses?', a: 'A Sales CRM for small businesses manages the capture-to-close workflow for a small sales team: leads, pipeline, follow-up, quotes and win rate. NNC Digital adds GST invoicing, WhatsApp Business and customer retention on the same platform — a Sales CRM inside an SMB operating system.' },
          { q: 'How is this different from the Sales-first Sales CRM page?', a: 'This page is SMB-first: NNC is a Small Business CRM that has sales pipeline built in. The /sales-crm-software-for-small-businesses/ page is Sales-first: NNC is a Sales CRM that fits SMBs well. Same product, two framings for two search intents.' },
          { q: 'Does the Sales CRM work on mobile for field reps?', a: 'Yes. Native Android and iOS apps give field reps full access to deals, WhatsApp, voice-note logging and quote generation. Offline mode captures updates that sync when back online. Built for reps who work out of a car, not out of a desk.' },
          { q: 'Can I use NNC just for sales and not for billing?', a: 'Yes. Use the pipeline, WhatsApp and reporting modules only, if that is all your business needs. GST invoicing is included on the Starter plan but optional — you can leave it dormant or activate when you grow into it.' },
          { q: 'What does the pipeline cost per user?', a: 'Rs. 2,999 per month covers up to 5 users on the Starter plan with full pipeline and WhatsApp features. Rs. 5,999 per month covers up to 10 users on Pro. No per-user escalators within the plan tier.' },
          { q: 'Can I import my existing pipeline from another CRM?', a: 'Yes. CSV imports pull leads, deals, contacts and companies into NNC in a single onboarding session. Common imports from Zoho, HubSpot, Freshsales, Pipedrive and spreadsheets are supported. Your old CRM can remain available in read-only until you cut over.' },
        ],
      },
    ],
    cta: {
      title: 'Sales CRM Built Into a Small Business Platform',
      sub: [
        "NNC Digital gives you a sales pipeline, WhatsApp follow-up, GST invoicing and customer retention in one platform — not four separate tools bolted together.",
        'Start your 30-day free trial and run your sales team from one login.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 10 · All-in-One CRM Software for Small Businesses — integrated platform angle
  'all-in-one-crm-software-for-small-businesses': {
    keyword: 'all-in-one crm software for small businesses',
    angle: 'Integrated platform — one tool replaces many for a small team',
    productName: 'NNC All-in-One CRM Software for Small Businesses',
    metaTitle: 'All-in-One CRM Software for Small Businesses in India | NNC',
    metaDescription:
      "One platform for leads, sales, customers, WhatsApp, GST invoicing and reports. NNC Digital's All-in-One CRM Software for Indian small businesses.",
    breadcrumb: breadcrumbFor('All-in-One CRM Software for Small Businesses'),
    hero: {
      eyebrow: 'All-in-One CRM Software for Small Businesses',
      title: 'All-in-One CRM Software That Replaces Five Tools',
      lead: [
        "NNC Digital's All-in-One CRM Software for Small Businesses combines lead management, sales pipeline, WhatsApp inbox, GST billing and customer records on one login.",
        'Our Integrated SMB CRM Platform replaces the separate booking app, the separate pipeline app, the separate WhatsApp tool and the separate billing app, so every piece of data lives in one system.',
        'Built for Indian small businesses tired of paying for five subscriptions to run one business.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'The Five Subscriptions NNC Replaces',
        lead: "Most Indian SMBs run on five subscriptions: a CRM, a WhatsApp broadcaster, a billing tool, a payment collection app and a spreadsheet for reports. NNC Digital's All-in-One CRM Software for Small Businesses collapses all five into one login, one data set, one monthly invoice.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'crm', label: 'CRM + Pipeline', title: 'Replace Your Spreadsheet or Standalone CRM', body: 'The leads, pipeline, deals and customer records that normally live in a dedicated CRM or Google Sheet. Multi-channel capture, drag-and-drop pipeline, customer timeline — the core CRM layer that every other module shares.', bullets: ['Multi-channel lead capture (WhatsApp, Ads, forms, calls)', 'Drag-and-drop pipeline with configurable stages', 'Shared data layer feeds billing, WhatsApp, reports'], media: { src: '/img/product/sb-enquiries.mp4', alt: 'All-in-One SMB CRM core module' } },
          { key: 'whatsapp', label: 'WhatsApp Tool', title: 'Replace Your Standalone Broadcaster', body: 'Native WhatsApp Business API inside the CRM. Two-way inbox linked to every lead and customer, broadcast campaigns to segments, template library with 24-hour window tracking. No more paying Rs. 1,000+/month to a separate WhatsApp vendor.', bullets: ['Two-way WhatsApp inbox linked to CRM records', 'Broadcast campaigns to customer segments', 'Pre-approved template library with 24-hour tracking'], media: { src: '/img/product/sb-pipeline.mp4', alt: 'WhatsApp broadcaster replaced by NNC CRM' } },
          { key: 'billing', label: 'Billing Tool', title: 'Replace Your Vyapar or Billing Subscription', body: 'GST-compliant quotes and invoices generated from the deal. CGST/SGST/IGST auto-split by state. Invoices exportable to Tally, Zoho Books or GSTR-1. The billing module is included on the Starter plan — not a separate per-month subscription.', bullets: ['GST-compliant quotes and invoices from deals', 'CGST/SGST/IGST auto-split by customer state', 'Export to Tally, Zoho Books and GSTR-1 ready'], media: { src: '/img/product/sb-invoicing.mp4', alt: 'GST billing module included in All-in-One CRM' } },
          { key: 'payment', label: 'Payment Collection', title: 'Replace Your Razorpay Dashboard Logins', body: 'Payment links generated from invoices, shared on WhatsApp, collected via UPI, cards or netbanking through Razorpay. Payment status syncs back to the deal timeline. No separate dashboard to check for pending collections.', bullets: ['Razorpay payment links from invoices', 'Status syncs back to the deal timeline', 'Pending collections dashboard with WhatsApp reminders'], media: { src: '/img/product/sb-reports.mp4', alt: 'Payment collection module in All-in-One SMB CRM' } },
          { key: 'reports', label: 'Reports + Dashboard', title: 'Replace Your Spreadsheet Review', body: 'Daily revenue, pipeline value, pending collections, salesperson performance, customer growth. One dashboard, pre-configured for the SMB owner — not a BI tool that needs a consultant to set up.', bullets: ['Pre-configured owner dashboard (revenue, pipeline, collections)', 'Weekly WhatsApp summary to the owner', 'Monthly Excel exports for investor and board updates'], media: { src: '/img/product/sb-enquiries.mp4', alt: 'Owner reports replacing spreadsheet reviews' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Why All-in-One Beats Best-of-Breed for SMBs',
        lead: [
          'Best-of-breed tools win on individual features and lose on total cost, integration debt and data fragmentation. For a small business, the overhead of five best-of-breed tools outweighs the feature advantage.',
          "NNC Digital's All-in-One CRM is the pragmatic choice, not the compromise choice.",
        ],
        items: [
          { icon: 'rocket', title: 'One Data Set, Not Five', body: 'Every module reads and writes to the same database. The deal in the pipeline is the invoice in billing is the customer in WhatsApp — not three copies kept in sync by Zapier.', image: '/small-business-crm/images/card1-sm.webp', imageAlt: 'One shared data set across modules' },
          { icon: 'pricing', title: 'One Subscription, Not Five', body: 'Rs. 2,999/month covers the whole stack. Compare with Rs. 1,500 (CRM) + Rs. 1,000 (WhatsApp) + Rs. 500 (billing) + Razorpay transaction fees + spreadsheet labour — easily Rs. 4,000+ per month for best-of-breed.', image: '/small-business-crm/images/card2-sm.webp', imageAlt: 'One subscription replacing five for SMB' },
          { icon: 'help', title: 'Zero Integration Debt', body: 'No Zapier automations to maintain, no API drift when one vendor updates, no "which tool has the latest customer email?" question. The all-in-one approach has zero integration maintenance cost.', image: '/small-business-crm/images/card3-sm.webp', imageAlt: 'Zero integration debt with All-in-One CRM' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'All-in-One CRM Software for Small Businesses, Frequently Asked Questions',
        lead: 'Questions SMB owners ask when choosing between an integrated All-in-One CRM and a stack of best-of-breed tools.',
        items: [
          { q: 'What is an All-in-One CRM Software for small businesses?', a: "An All-in-One CRM Software for small businesses combines CRM, WhatsApp, billing, payment collection and reporting into one platform. NNC Digital's version includes all five on the Starter plan so SMBs do not need five separate subscriptions and five separate logins." },
          { q: 'Will an all-in-one give up features compared to best-of-breed?', a: "On individual feature depth, yes — a dedicated WhatsApp tool like Interakt or a dedicated billing tool like Zoho Books has more specialized features. But for 90% of SMBs, NNC's built-in modules cover what you actually use day to day. The 10% of edge features rarely justify managing five subscriptions and five integration points." },
          { q: 'How much do I save with an all-in-one instead of best-of-breed?', a: "Typical SMB stack: CRM Rs. 1,500, WhatsApp broadcaster Rs. 1,000, billing tool Rs. 500, labour for spreadsheet reports. Comes to Rs. 4,000+/month before integration maintenance. NNC Digital at Rs. 2,999/month for the whole stack typically saves [30-40%] plus eliminates integration debt." },
          { q: 'Can I still integrate with Tally for accounting?', a: 'Yes. NNC Digital exports GST-ready data for Tally, Zoho Books and Busy. The billing module replaces Vyapar-class sales billing; the accountant can still run full financial accounting in Tally with clean imports from NNC.' },
          { q: 'What if I outgrow one of the modules?', a: 'Upgrade from Starter to Pro for higher limits on the module you need. Beyond Pro, migrate to the full NNC CRM platform which has advanced modules (service, inventory, advanced reporting). Same subscription path, no data migration project.' },
          { q: 'Can my accountant still use Tally alongside NNC?', a: 'Yes. Your accountant continues using Tally for financial accounting (ledger, P&L, balance sheet). NNC handles sales-side operations (leads, pipeline, invoicing, payment collection, retention) and exports invoice data to Tally in the format your accountant already uses.' },
        ],
      },
    ],
    cta: {
      title: 'One Platform, Five Subscriptions Replaced',
      sub: [
        "NNC Digital's All-in-One CRM Software for Small Businesses combines CRM, WhatsApp, billing, payment collection and reporting on one login for Rs. 2,999/month.",
        'Start your 30-day free trial and consolidate five subscriptions into one.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 11 · Small Business CRM with WhatsApp Integration — WhatsApp-first
  'small-business-crm-with-whatsapp-integration': {
    keyword: 'small business crm with whatsapp integration',
    angle: 'WhatsApp-first — India-specific, buyer searches with "WhatsApp" explicitly',
    productName: 'NNC Small Business CRM with WhatsApp Integration',
    metaTitle: 'Small Business CRM with WhatsApp Integration | NNC Digital',
    metaDescription:
      "Small Business CRM with native WhatsApp Business API. Capture leads, run sales pipelines and collect payments on WhatsApp with NNC Digital's integrated CRM.",
    breadcrumb: breadcrumbFor('Small Business CRM with WhatsApp Integration'),
    hero: {
      eyebrow: 'Small Business CRM with WhatsApp Integration',
      title: 'Small Business CRM That Runs on WhatsApp',
      lead: [
        "NNC Digital's Small Business CRM with WhatsApp Integration connects directly to WhatsApp Business API. Every conversation, every quote, every follow-up and every payment link runs inside the CRM.",
        'Our WhatsApp-Integrated Small Business CRM replaces the standalone WhatsApp app with a two-way inbox linked to every lead and customer record.',
        'Built for Indian small businesses whose customers live on WhatsApp, not email.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What a WhatsApp-Native CRM Actually Does',
        lead: "Most CRMs with 'WhatsApp integration' bolt on a Chrome extension or a middleware service. NNC Digital's Small Business CRM with WhatsApp Integration connects directly to the WhatsApp Business API — every conversation, template, broadcast, quote and payment link runs inside the CRM.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'inbox', label: 'Two-Way Inbox', title: 'One Inbox For Every Lead and Customer Chat', body: 'Every WhatsApp conversation — inbound and outbound — lands in a shared team inbox. Assign chats to reps, reply from desktop or mobile, log context against the lead automatically. No more hunting through five personal phones to find the Noida customer thread.', bullets: ['Shared WhatsApp inbox with chat assignment', 'Reply from desktop or NNC mobile app', 'Every message auto-logs on the lead or customer record'], media: { src: '/img/product/sb-enquiries.mp4', alt: 'WhatsApp two-way inbox for small business CRM' } },
          { key: 'templates', label: 'Template Library', title: 'Pre-Approved Templates, Unlimited Sending', body: 'Build a library of Meta-approved WhatsApp templates for enquiry responses, quote follow-ups, payment reminders, delivery updates and festival greetings. Send outside the 24-hour window without compliance headaches. NNC handles the template submission process end-to-end.', bullets: ['Pre-approved template library (English, Hindi, regional)', 'Send outside 24-hour window compliantly', 'NNC submits and manages template approval process'], media: { src: '/img/product/sb-pipeline.mp4', alt: 'WhatsApp template library for small business' } },
          { key: 'broadcast', label: 'Broadcast Campaigns', title: 'Segment and Blast Without Getting Blocked', body: 'Broadcast offers, launches and reminders to customer segments — new buyers, repeat customers, dormant 60-day segment, product-specific audiences. Delivery and read rates reported per campaign. Opt-out handling built in to stay compliant with Meta policy.', bullets: ['Segment-targeted WhatsApp broadcast campaigns', 'Delivery, read and reply rates per campaign', 'Opt-out handling and frequency caps built in'], media: { src: '/img/product/sb-invoicing.mp4', alt: 'WhatsApp broadcast campaigns for SMB CRM' } },
          { key: 'commerce', label: 'Quote + Pay on WhatsApp', title: 'Sell End-to-End Inside the Chat', body: 'Send GST-compliant quotes as PDFs, generate Razorpay UPI payment links and share them in-chat, get paid, log the invoice — all without leaving WhatsApp. The customer pays in their chat window; the CRM tracks it against the deal.', bullets: ['Send PDF quotes and invoices inside WhatsApp', 'Razorpay payment links generated from quotes', 'Payment status syncs to the deal in real time'], media: { src: '/img/product/sb-reports.mp4', alt: 'End-to-end WhatsApp selling for small business' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Why WhatsApp-Native Beats WhatsApp-Added-On',
        lead: [
          'Every CRM claims WhatsApp integration. The difference is depth. A Chrome extension or a middleware service is not the same as a direct Meta API connection built into the data model.',
          'NNC Digital is WhatsApp-native. Three reasons that matters for Indian SMBs:',
        ],
        items: [
          { icon: 'rocket', title: 'Direct API, Not Middleware', body: "NNC connects to Meta's WhatsApp Business Cloud API directly. No middleware vendor between your CRM and WhatsApp, no reliability layer that goes down at 10pm the day before a sale.", image: '/small-business-crm/images/card1-sm.webp', imageAlt: 'Direct WhatsApp Business API connection' },
          { icon: 'pricing', title: 'Included, Not Upsell', body: 'WhatsApp Business API, template library, two-way inbox and broadcast — all on the Starter plan. Not a Rs. 1,000-plus/month add-on, not a per-conversation surcharge.', image: '/small-business-crm/images/card2-sm.webp', imageAlt: 'WhatsApp included on Starter plan' },
          { icon: 'help', title: 'Compliance Handled', body: 'Template submissions, opt-out tracking, 24-hour window rules and policy updates are all handled by NNC. You focus on sales; we handle the Meta compliance layer.', image: '/small-business-crm/images/card3-sm.webp', imageAlt: 'WhatsApp compliance handled by NNC' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Small Business CRM with WhatsApp Integration, Frequently Asked Questions',
        lead: 'Questions SMB owners ask when adopting a CRM with native WhatsApp Business API integration.',
        items: [
          { q: 'What is a Small Business CRM with WhatsApp Integration?', a: "A Small Business CRM with WhatsApp Integration connects a CRM to WhatsApp Business API so every conversation, template, broadcast and quote runs inside the CRM. NNC Digital's integration is native — a direct Meta API connection, not a Chrome extension or middleware service." },
          { q: 'Do I need a WhatsApp Business account to use NNC?', a: 'Yes. NNC Digital connects to WhatsApp Business API, which requires a verified WhatsApp Business account tied to a phone number. NNC handles the setup process including Meta business verification and phone number provisioning if you do not already have one.' },
          { q: 'Can my team share one WhatsApp number?', a: 'Yes. One WhatsApp Business number can be accessed by the entire team through the NNC shared inbox. Assign chats to reps, reply from desktop or mobile, keep a single number as the face of the business while scaling behind it.' },
          { q: 'How does NNC handle WhatsApp template approval?', a: "NNC submits templates to Meta on your behalf. Most templates are approved in 24-48 hours. You get a library of pre-approved templates for common use cases (enquiry reply, quote follow-up, payment reminder, delivery update, festival greeting) on day one of onboarding." },
          { q: 'Can I send broadcast campaigns on WhatsApp?', a: 'Yes. Segment your customer list by product, geography, last-purchase date or lifetime value and broadcast campaigns to each segment. Delivery, read and reply rates are reported per campaign. Opt-out handling is built in to stay compliant with Meta policy.' },
          { q: 'What does it cost to use WhatsApp with NNC?', a: 'Rs. 2,999/month covers the CRM with WhatsApp integration. Meta charges conversation fees separately per their India rate card (currently Rs. 0.30 to Rs. 2.70 per conversation depending on type). NNC does not add a surcharge on top of Meta charges.' },
        ],
      },
    ],
    cta: {
      title: 'Run Your Small Business on WhatsApp',
      sub: [
        "NNC Digital's Small Business CRM with WhatsApp Integration gives you a native WhatsApp Business API connection with two-way inbox, template library, broadcast campaigns and quote-to-payment inside the chat.",
        'Start your 30-day free trial and sell on WhatsApp the way your customers already shop.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },
}

/* ========= Resolve 'FROM_TEMPLATE' sentinels against the first entry ===== */
// Any variant that leaves `blocks` or `cta` as the string 'FROM_TEMPLATE' will
// borrow those pieces from the small-business-crm-software-in-india entry so
// it still renders. Replace a variant's 'FROM_TEMPLATE' with a real
// array/object the moment its unique content lands.
const TEMPLATE = smallBusinessPages['small-business-crm-software-in-india']
for (const key of Object.keys(smallBusinessPages)) {
  if (key === 'small-business-crm-software-in-india') continue
  const v = smallBusinessPages[key]
  if (v.blocks === 'FROM_TEMPLATE') v.blocks = TEMPLATE.blocks
  if (v.cta === 'FROM_TEMPLATE') v.cta = TEMPLATE.cta
}

export const smallBusinessPageSlugs = Object.keys(smallBusinessPages)
