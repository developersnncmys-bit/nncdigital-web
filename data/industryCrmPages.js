// CRM-by-Industry keyword landing pages.
//
// 7 dedicated landing pages matching the "CRM by Industry" labels in the
// KeywordCloud footer. Travel and Tourism CRM + Training Institutes CRM
// are intentionally excluded — they already have flagship product pages
// at /travel-crm/ and /multi-center-training-institutes-crm/ respectively,
// which stay as the canonical destination for those labels.
//
// Primary page /manufacturing-crm/ carries the full template copy.
// The other 6 use the FROM_TEMPLATE sentinel for body/cta until unique
// copy is written, with their own unique hero, meta, breadcrumb.

/* ============================== SHARED PIECES ============================ */

const heroCtas = [
  { label: 'Book a Demo', href: '#start', trial: true },
  { label: 'See Pricing', href: '/pricing', variant: 'ghost' },
]

const heroMedia = {
  type: 'component',
  name: 'manufacturingDashboard',
  framed: true,
}

const SHARED_PLANS = {
  type: 'plans',
  title: 'Affordable Industry CRM Software Pricing',
  lead: [
    'Choose a CRM plan that fits your business size, team structure and workflow.',
    'Our Industry CRM Software offers flexible monthly and annual billing without long-term contracts.',
  ],
  note: 'Prices are indicative, exclude 18% GST and are based on annual billing. Monthly billing is available at a premium. Final pricing is confirmed before launch.',
  plans: [
    {
      name: 'Starter',
      desc: 'For Small Businesses Getting Started with Industry CRM Software · Manage enquiries, pipeline and billing with a purpose-built CRM.',
      price: 'Rs. 3,999',
      per: '/ month',
      priceNote: 'Up to 5 Users · Billed Annually',
      cta: { label: 'Book a Demo', href: '#start', trial: true },
      featuresHeader: "What's Included",
      features: [
        'Centralized Enquiry Management',
        'Sales Pipeline with Stages and Owners',
        'WhatsApp Conversations Linked to Records',
        'GST Invoicing and Payment Tracking',
        'Daily Reports and Dashboards',
        'Email and Chat Support',
      ],
    },
    {
      name: 'Pro',
      desc: 'For Growing Businesses · Scale with advanced reporting, multi-branch support and dedicated onboarding.',
      badge: 'Most Popular',
      highlight: true,
      price: 'Rs. 7,999',
      per: '/ month',
      priceNote: 'Up to 10 Users · Billed Annually',
      cta: { label: 'Book a Demo', href: '#start', trial: true },
      featuresHeader: 'Everything in Starter, plus',
      features: [
        'Advanced Sales Reports and Forecasts',
        'Multi-branch and Warehouse Support',
        'Customer Segmentation and Tags',
        'WhatsApp Campaigns and Templates',
        'Custom Fields and Workflow Automation',
        'Priority Support and Dedicated Onboarding',
      ],
    },
  ],
}

const SHARED_GET_STARTED = {
  type: 'cards',
  title: 'Three Simple Ways to Get Started',
  lead: [
    "Explore NNC Digital's Industry CRM through a personalized walkthrough, expert consultation or recorded product demonstration.",
    'Discover how our Industry CRM Software supports enquiry capture, sales pipelines, WhatsApp follow-ups and GST invoicing.',
  ],
  items: [
    { icon: 'rocket', title: 'Book a Demo', body: 'Schedule a 30-minute walkthrough of our Industry CRM using your workflow.', href: '#start' },
    { icon: 'phone', title: 'Talk to an Expert', body: 'Discuss your team size and pick the right Industry CRM plan for your business.', href: '/company/contact' },
    { icon: 'help', title: 'Watch a Demo', body: 'Explore our Industry CRM features: enquiries, pipeline, WhatsApp, invoicing.', href: '#demo' },
  ],
}

const SHARED_UPGRADE_SPLIT = {
  type: 'split',
  kicker: 'GROWING BEYOND A SINGLE LOCATION?',
  title: 'Scale Your Industry CRM into the Full NNC Platform',
  body: "Expand your Industry CRM into NNC Digital's full Customer Relationship Management Software when your business adds branches, service teams or advanced reporting needs. Our Scalable CRM Software keeps every enquiry, customer and transaction record across the upgrade.",
  bullets: [
    'Carry enquiries, customers, WhatsApp history and workflows forward',
    'Add branches, service, inventory and advanced reporting modules',
    'Keep existing team logins, permissions and workflows',
    'Upgrade on the same subscription without re-onboarding',
  ],
  media: { type: 'image', src: '/showcase.jpg', alt: 'Full NNC CRM platform preview after upgrading from Industry CRM' },
  flip: true,
}

const breadcrumbFor = (label) => [
  { label: 'Home', href: '/' },
  { label: 'Products' },
  { label },
]

/* ============================== PAGES ==================================== */

export const industryCrmPages = {
  // ------------------------------------------------------------------------
  // 1 · TEMPLATE PAGE · Manufacturing CRM
  //     Carries the full featureTabs + featureGrid + faq + cta copy that
  //     the other 6 entries inherit via the FROM_TEMPLATE sentinel until
  //     their own unique copy is written.
  // ------------------------------------------------------------------------
  'manufacturing-crm': {
    keyword: 'manufacturing crm',
    angle: 'Primary CRM-by-Industry — Manufacturing (template + fallback for other 6)',
    productName: 'NNC Manufacturing CRM',
    metaTitle: 'Manufacturing CRM for Factories and B2B Manufacturers | NNC',
    metaDescription:
      "Run enquiries, orders, dispatch and GST billing on one Manufacturing CRM. NNC Digital's CRM for Indian factories and B2B manufacturing businesses.",
    breadcrumb: breadcrumbFor('Manufacturing CRM'),
    hero: {
      eyebrow: 'Manufacturing CRM',
      title: 'Manufacturing CRM for Indian Factories and B2B Manufacturers',
      lead: [
        "NNC Digital's Manufacturing CRM tracks every enquiry, quotation, order, dispatch and payment in one platform. Built for Indian factories, SMB manufacturers and multi-branch industrial businesses.",
        'Our Factory CRM handles the full B2B sales cycle end-to-end: enquiry capture, quote generation, order approval, dispatch tracking, GST invoicing and payment collection.',
        'Starts at Rs. 3,999 per month for up to 5 users. 30-day free trial, no credit card, no long-term contract.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What Industry CRM Software Handles Day-to-Day',
        lead: "NNC Digital's Industry CRM is built around the four modules every business runs daily: enquiries, orders, dispatch/delivery and GST billing.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'enquiries', label: 'Enquiries & Quotes', title: 'Every Enquiry, Every Quote in One Pipeline', body: 'B2B enquiries from WhatsApp, forms, trade shows, IndiaMART and referrals land in one inbox. Every enquiry gets a quote with line items, taxes and payment terms — tracked by owner and follow-up date.', bullets: ['Multi-channel enquiry capture (WhatsApp, IndiaMART, forms, calls)', 'Quotation builder with line items, taxes and payment terms', 'Quote status: Sent, Viewed, Negotiating, Approved'], media: { type: 'component', name: 'manufacturingEnquiries' } },
          { key: 'orders', label: 'Order Management', title: 'Convert Quotes Into Orders, Track Fulfilment', body: 'Approved quotes convert to orders in one click. Each order tracks fulfilment stage, scheduled delivery date, pending balances and customer confirmations. The owner knows at a glance which orders are on time and which are slipping.', bullets: ['One-click quote-to-order conversion with all line items', 'Fulfilment stage tracking with scheduled delivery date', 'At-risk order flags for slipping deadlines'], media: { type: 'component', name: 'manufacturingOrders' } },
          { key: 'dispatch', label: 'Dispatch & Delivery', title: 'Dispatch, Delivery, Confirmation Logged', body: 'Every dispatch captures transporter, vehicle number, LR number and expected delivery date. WhatsApp updates go to the customer at each stage. Delivery confirmation and photos attach to the order record automatically.', bullets: ['Transporter, LR number and expected delivery tracked per dispatch', 'Automatic WhatsApp updates to customer at each stage', 'Delivery confirmation and photos attached to the order'], media: { type: 'component', name: 'manufacturingDispatch' } },
          { key: 'billing', label: 'GST Billing', title: 'GST Invoice From the Fulfilled Order', body: 'Generate GST-compliant invoices from the fulfilled order in one click. CGST/SGST/IGST split by customer state, HSN codes attached, GSTR-1-ready JSON export for your CA. Share invoice and payment link on WhatsApp.', bullets: ['One-click GST invoice from fulfilled order', 'CGST/SGST/IGST split by customer state', 'Payment link sent on WhatsApp, status syncs back'], media: { type: 'component', name: 'manufacturingBilling' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Businesses Choose NNC Industry CRM',
        lead: [
          'Industry-specific businesses have workflow needs that generic sales CRMs do not handle: complex quotations, fulfilment logistics and GST invoicing.',
          'NNC Digital builds all three in from day one.',
        ],
        items: [
          { icon: 'pipeline', title: 'Quote-to-Collection on One Platform', body: 'Enquiry, quote, order, fulfilment, dispatch and invoice all live on one record. No handoff gaps between sales, operations and billing teams.', image: '/case-studies-images/manufacturing-hero.jpg', imageAlt: 'End-to-end workflow on one platform' },
          { icon: 'invoice', title: 'GST-Compliant Billing Built In', body: 'HSN codes, CGST/SGST/IGST split by state, GSTR-1-ready JSON export. GST compliance handled without a separate billing tool.', image: '/case-studies-images/manufacturing-challenge.webp', imageAlt: 'GST compliance built in' },
          { icon: 'reports', title: 'Owner Dashboard for Business Health', body: 'Pending orders, overdue deliveries, pending collections, revenue by branch — the numbers owners check every morning.', image: '/img/scene-office.jpg', imageAlt: 'Owner dashboard' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Manufacturing CRM, Frequently Asked Questions',
        lead: 'Questions factory owners and operations heads ask when evaluating a Manufacturing CRM.',
        items: [
          { q: 'What is Manufacturing CRM Software?', a: "Manufacturing CRM Software runs the end-to-end factory workflow — enquiry capture, quotation pipeline, order management, dispatch tracking and GST invoicing. NNC Digital combines all five on one platform instead of juggling separate tools for sales, production tracking and billing." },
          { q: 'Why not use a generic sales CRM for manufacturing?', a: 'Generic sales CRMs stop at deal closure. Manufacturing continues through production, dispatch and payment collection. Generic CRMs also lack GST, HSN codes, LR numbers and transporter tracking — critical for Indian factories. NNC Digital handles the full order-to-cash cycle, not just sales.' },
          { q: 'How fast can a factory go live on NNC?', a: 'Most factories go live within one week. Pre-configured quotation pipelines, HSN library and GST tax rates ship with the product. Customer and material master Excel imports complete in a single onboarding session.' },
          { q: 'Is NNC Manufacturing CRM GST-compliant?', a: 'Yes. HSN codes per product, GSTIN on every invoice, CGST/SGST/IGST split by customer state, e-way bill fields and GSTR-1-ready JSON export are included on every plan.' },
          { q: 'Can NNC handle multiple plants or branches?', a: 'Yes. The Pro plan supports multi-plant operations: each plant has its own team logins, enquiry pipeline, dispatch team and petty cash reconciliation. Owner sees consolidated order book, dispatch and collections across all plants.' },
          { q: 'How much does NNC Manufacturing CRM cost?', a: 'Starter is Rs. 3,999 per month for up to 5 users; Pro is Rs. 7,999 per month for up to 10 users. Annual billing with 18% GST shown separately. Monthly billing available at a modest premium.' },
        ],
      },
    ],
    cta: {
      title: 'Industry CRM, Built for Indian Businesses',
      sub: [
        "NNC Digital's Industry CRM combines enquiry capture, quotation pipelines, order management, dispatch tracking and GST billing on one platform.",
        'Start your 30-day free trial. No credit card, no long-term contract.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // ------------------------------------------------------------------------
  // 2 · CRM for Sales Teams
  // ------------------------------------------------------------------------
  'crm-for-sales-teams': {
    keyword: 'crm for sales teams',
    angle: 'Sales teams — any industry, focus on pipeline and WhatsApp selling',
    productName: 'NNC CRM for Sales Teams',
    metaTitle: 'CRM for Sales Teams — Pipeline, Quotes, WhatsApp Selling | NNC',
    metaDescription:
      "CRM for sales teams: visual pipeline, quote builder, WhatsApp selling and sales forecasting. NNC Digital's CRM for Indian sales teams in B2B and SMB.",
    breadcrumb: breadcrumbFor('CRM for Sales Teams'),
    hero: {
      eyebrow: 'CRM for Sales Teams',
      title: 'CRM for Sales Teams That Actually Close Deals',
      lead: [
        "NNC Digital's CRM for Sales Teams gives your reps a visual pipeline, quote builder, WhatsApp selling and forecasting — tuned for Indian B2B and SMB sales motions.",
        'Our Sales Team CRM tracks every deal by stage, owner, value and age so sales managers plan the month ahead with real numbers, not guesses.',
        'Starts at Rs. 3,999 per month for up to 5 users. 30-day free trial.',
      ],
      ctas: heroCtas,
      media: { type: 'component', name: 'salesTeamsDashboard', framed: true },
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What Sales Teams Actually Need From a CRM',
        lead: "NNC Digital's CRM for Sales Teams is built around the four things sales reps and managers do daily: capture leads, move deals, forecast revenue and sell on WhatsApp — without the enterprise CRM overhead.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'leads', label: 'Lead Capture', title: 'Every Lead in One Inbox, No Spreadsheet', body: 'WhatsApp, forms, calls, ads and walk-ins land in one shared lead inbox. Auto-assigned by territory or round-robin, tagged by source, scored for quality — the groundwork most CRMs leave to the rep.', bullets: ['Multi-channel capture (WhatsApp, forms, calls, ads, walk-ins)', 'Auto-assignment by territory, source or round-robin', 'Source attribution and lead-quality scoring'], media: { type: 'component', name: 'salesLeadCapture' } },
          { key: 'pipeline', label: 'Sales Pipeline', title: 'Drag-and-Drop Deal Stages Your Team Actually Uses', body: 'Visual Kanban pipeline with your actual sales stages, not generic SaaS templates. Drag deals through stages, see pipeline value per stage, filter by rep or product. The whole pipeline fits on one screen.', bullets: ['Kanban pipeline with configurable stages', 'Pipeline value by stage with weighted probability', 'Filter by salesperson, product or source'], media: { type: 'component', name: 'salesPipelineKanban' } },
          { key: 'forecast', label: 'Sales Forecasting', title: 'Monthly Forecasts Your Manager Trusts', body: 'Each deal is weighted by stage probability. Monthly forecast is the weighted sum per rep and per product line. Best-case, committed and worst-case views let sales managers plan hiring and cash with numbers the team works from — not a spreadsheet nobody trusts.', bullets: ['Weighted pipeline value by stage probability', 'Best-case, committed and worst-case forecast views', 'Monthly forecasts by salesperson and product line'], media: { type: 'component', name: 'salesForecastList' } },
          { key: 'whatsapp', label: 'WhatsApp Selling', title: 'Reply, Quote and Nudge From Inside the Deal', body: 'B2B and SMB buyers live on WhatsApp, not email. NNC Digital embeds WhatsApp Business inside the deal card — reply, send quotes, share payment links, nudge if they go quiet. Every message logs against the deal timeline automatically.', bullets: ['Two-way WhatsApp inbox linked to every deal', 'Template replies, broadcast campaigns and quote sharing', 'Message history survives rep hand-offs — no lost context'], media: { type: 'component', name: 'salesWhatsAppInbox' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Sales Teams Pick NNC',
        lead: [
          'Sales teams in India sell on WhatsApp, work on the road and need pipeline clarity — not a 500-field enterprise CRM.',
          'NNC Digital is tuned for Indian B2B and SMB sales motions.',
        ],
        items: [
          { icon: 'pipeline', title: 'Visual Pipeline, Not a Spreadsheet', body: 'Deals as Kanban cards. Drag through stages. Pipeline value at a glance. Sales managers see what is closing this week and what is slipping.', image: '/case-studies-images/manufacturing-hero.jpg', imageAlt: 'Visual sales pipeline for Indian teams' },
          { icon: 'rocket', title: 'WhatsApp-First Selling', body: 'Every deal has a WhatsApp inbox embedded. Reply, send quotes, share payment links — all inside the deal. Full conversation history survives rep handoffs.', image: '/img/scene-planning.jpg', imageAlt: 'WhatsApp-first selling for sales teams' },
          { icon: 'reports', title: 'Forecasts You Can Defend', body: 'Weighted pipeline value, scenario views, per-rep quotas. The forecast your sales manager presents to the owner is defensible — because the math is transparent.', image: '/img/scene-office.jpg', imageAlt: 'Trusted sales forecasts' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'CRM for Sales Teams, Frequently Asked Questions',
        lead: 'Questions sales managers ask before picking a CRM for their team.',
        items: [
          { q: 'What is CRM for Sales Teams?', a: 'CRM for Sales Teams is software built around the capture-to-close workflow for a sales team — leads, pipeline, follow-up, quotes and win rate. NNC Digital adds WhatsApp Business, GST invoicing and India-native payment collection on the same platform.' },
          { q: 'How is NNC different from Salesforce or HubSpot?', a: 'Salesforce and HubSpot are built for SaaS/service deal cycles — monthly recurring revenue, standardized pricing. Indian B2B and SMB sales run on WhatsApp, use GST invoicing and need UPI payment collection. NNC Digital is built for that motion, not translated from a US template.' },
          { q: 'Does the CRM work on mobile for field reps?', a: 'Yes. Android and iOS native apps give field reps full access to deals, WhatsApp, voice-note logging and quote generation. Offline mode captures updates that sync when back online. Built for reps working out of a car, not a desk.' },
          { q: 'How are sales forecasts calculated?', a: 'Each deal is weighted by stage probability (Qualified 25%, Demo Done 40%, Negotiating 60%, Verbal Yes 80%). Monthly forecast is the weighted sum per rep and per product line. Best-case/committed/worst-case variants are shown for scenario planning.' },
          { q: 'Can I import my existing pipeline from another CRM?', a: 'Yes. CSV imports pull leads, deals, contacts and companies into NNC in a single onboarding session. Common imports from Zoho, HubSpot, Freshsales, Pipedrive and spreadsheets are supported.' },
          { q: 'How much does NNC CRM for Sales Teams cost?', a: 'Starter is Rs. 3,999 per month for up to 5 users; Pro is Rs. 7,999 per month for up to 10 users. Both include visual pipeline, quote builder, WhatsApp selling and sales forecasting. Annual billing with 18% GST shown separately.' },
        ],
      },
    ],
    cta: {
      title: 'CRM Sales Teams Actually Use',
      sub: [
        "NNC Digital's CRM for Sales Teams gives your reps a visual pipeline, quote builder, WhatsApp selling and forecasting — tuned for Indian B2B and SMB sales motions.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // ------------------------------------------------------------------------
  // 3 · CRM for Service Businesses
  // ------------------------------------------------------------------------
  'crm-for-service-businesses': {
    keyword: 'crm for service businesses',
    angle: 'Service businesses — bookings, jobs, invoicing, repeat customers',
    productName: 'NNC CRM for Service Businesses',
    metaTitle: 'CRM for Service Businesses in India — Bookings, Jobs, Billing | NNC',
    metaDescription:
      "CRM for service businesses: bookings, job management, GST billing, customer records and WhatsApp follow-ups. NNC Digital's CRM for Indian service providers.",
    breadcrumb: breadcrumbFor('CRM for Service Businesses'),
    hero: {
      eyebrow: 'CRM for Service Businesses',
      title: 'CRM for Service Businesses in India',
      lead: [
        "NNC Digital's CRM for Service Businesses handles bookings, job management, customer records, GST billing and WhatsApp follow-ups — all on one platform.",
        'Our Service Business CRM is built for salons, studios, consultants, agencies, repair shops and any business where the service is the product.',
        'Starts at Rs. 3,999 per month for up to 5 users. 30-day free trial.',
      ],
      ctas: heroCtas,
      media: { type: 'component', name: 'serviceBusinessesDashboard', framed: true },
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What Service Businesses Need From a CRM',
        lead: "NNC Digital's CRM for Service Businesses is built around the four modules every service provider runs: booking the customer, running the job, invoicing the work and keeping the customer coming back.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'bookings', label: 'Bookings & Appointments', title: 'Every Booking in One Calendar', body: 'WhatsApp, web forms, phone and walk-in bookings land in one unified calendar. Automatic WhatsApp confirmations and reminders cut no-shows. Rescheduling is one tap, with the customer notified instantly.', bullets: ['Multi-channel booking capture (WhatsApp, web, phone, walk-in)', 'Automatic WhatsApp confirmations and reminders', 'One-tap rescheduling with automatic customer notification'], media: { type: 'component', name: 'serviceBookings' } },
          { key: 'jobs', label: 'Job Management', title: 'Every Job, Every Technician, One Record', body: 'Each service job tracks the customer, scheduled time, assigned technician, service list, parts used and photos. Field techs update status from the mobile app. The office always knows which jobs are running, done or overdue.', bullets: ['Job cards with technician, services and parts tracked live', 'Mobile-first for field teams and on-site techs', 'Before/after photos attached to the job record'], media: { type: 'component', name: 'serviceJobs' } },
          { key: 'billing', label: 'GST Billing', title: 'GST Invoice From the Completed Job', body: 'When the job is done, generate the GST-compliant invoice in one click. Parts, labour, taxes and payment method pre-fill. Share invoice on WhatsApp with Razorpay UPI payment link. Payment status syncs back automatically.', bullets: ['One-click GST invoice from the completed job', 'CGST/SGST/IGST split by customer state', 'WhatsApp invoice and Razorpay payment link in one tap'], media: { type: 'component', name: 'serviceBilling' } },
          { key: 'retention', label: 'Repeat Business', title: 'Service Reminders, Loyalty, Repeat Visits', body: 'Service businesses live on repeat customers. NNC tracks last visit, triggers reminder WhatsApp messages at the right interval, runs loyalty programs and segments dormant customers for re-engagement campaigns.', bullets: ['Service reminders triggered by last-visit interval', 'Loyalty programs with visit-based rewards', 'Segmented re-engagement campaigns on WhatsApp'], media: { type: 'component', name: 'serviceRetention' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Service Businesses Pick NNC',
        lead: [
          'Service businesses need bookings, job management, billing and retention in one tool — not four separate subscriptions.',
          'NNC Digital combines all four so the service provider stops switching apps and starts running the business.',
        ],
        items: [
          { icon: 'pipeline', title: 'Bookings to Billing in One Flow', body: "Every booking becomes a job, every completed job becomes an invoice, every paid invoice updates the customer timeline. No handoff gaps between front desk, technicians and accounts.", image: '/case-studies-images/manufacturing-hero.jpg', imageAlt: 'Bookings-to-billing on one platform' },
          { icon: 'help', title: 'Repeat Customers on Autopilot', body: "Service reminders, loyalty rewards and re-engagement campaigns run automatically on WhatsApp. Customers come back without the owner having to remember to call them.", image: '/img/scene-planning.jpg', imageAlt: 'Autopilot repeat customers for service businesses' },
          { icon: 'invoice', title: 'GST Billing Included', body: 'HSN codes, CGST/SGST/IGST split, GSTR-1-ready JSON export. No separate billing tool, no accountant frustration at month-end.', image: '/img/scene-office.jpg', imageAlt: 'GST compliance for service businesses' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'CRM for Service Businesses, Frequently Asked Questions',
        lead: 'Questions service business owners ask when evaluating a CRM for their operations.',
        items: [
          { q: 'What is CRM for Service Businesses?', a: "CRM for Service Businesses runs the end-to-end workflow for a service provider: bookings, job management, GST billing, payment collection and repeat-customer retention. NNC Digital combines all five in one platform for salons, studios, consultants, agencies, repair shops and other service-first businesses." },
          { q: 'Which service businesses is NNC built for?', a: 'Salons, spas, detailing studios, consulting firms, agencies, repair shops, home services, fitness studios, diagnostic centres and wellness clinics. Any business where the service is the product and the booking-to-invoice cycle is the operational flow.' },
          { q: 'How does NNC handle appointments and scheduling?', a: 'Unified calendar for bookings from WhatsApp, web forms, phone and walk-ins. Automatic WhatsApp confirmations and reminders. One-tap rescheduling with instant customer notification. Technician availability and resource allocation tracked automatically.' },
          { q: 'Does NNC generate GST invoices for service businesses?', a: 'Yes. GST-compliant invoices with CGST/SGST/IGST split by customer state, HSN codes for services and GSTR-1-ready JSON export. The invoice is generated from the completed job with parts, labour and taxes pre-filled.' },
          { q: 'How does NNC bring back repeat customers?', a: 'Service reminders trigger based on last-visit interval (e.g. 45 days after last salon visit). Loyalty programs reward repeat visits. Re-engagement campaigns go to dormant customer segments on WhatsApp. Repeat business happens by default, not by someone remembering to follow up.' },
          { q: 'How much does NNC CRM for Service Businesses cost?', a: 'Starter is Rs. 3,999 per month for up to 5 users; Pro is Rs. 7,999 per month for up to 10 users. Both include bookings, job management, GST billing and retention campaigns. Annual billing with 18% GST shown separately.' },
        ],
      },
    ],
    cta: {
      title: 'CRM Built for Service Businesses',
      sub: [
        "NNC Digital's CRM for Service Businesses combines bookings, job management, GST billing and retention campaigns on one platform.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // ------------------------------------------------------------------------
  // 4 · Retail and Distribution CRM
  // ------------------------------------------------------------------------
  'retail-and-distribution-crm': {
    keyword: 'retail and distribution crm',
    angle: 'Retail chains and distributors — dealers, orders, collections',
    productName: 'NNC Retail and Distribution CRM',
    metaTitle: 'Retail and Distribution CRM for Dealers and Orders | NNC Digital',
    metaDescription:
      "Retail and Distribution CRM for dealer networks, customer orders and outstanding collections. NNC Digital's CRM for Indian retail and distribution businesses.",
    breadcrumb: breadcrumbFor('Retail and Distribution CRM'),
    hero: {
      eyebrow: 'Retail and Distribution CRM',
      title: 'Retail and Distribution CRM for Dealer Networks',
      lead: [
        "NNC Digital's Retail and Distribution CRM manages dealer accounts, customer orders, delivery tracking, GST billing and outstanding collections — all on one platform.",
        'Our Distribution CRM is built for FMCG distributors, retail chains, wholesale businesses and dealer-driven sales models that need account-level tracking.',
        'Starts at Rs. 3,999 per month for up to 5 users. 30-day free trial.',
      ],
      ctas: heroCtas,
      media: { type: 'component', name: 'retailDistributionDashboard', framed: true },
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What Retail and Distribution Businesses Need From a CRM',
        lead: "NNC Digital's Retail and Distribution CRM is built around the four modules every dealer-driven business runs: dealer accounts with credit terms, customer orders, delivery tracking and outstanding collections.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'dealers', label: 'Dealer Accounts', title: 'One Record Per Dealer, Full History', body: 'Every dealer is a company-level record with contacts, order history, payment history, outstanding balance, credit limit and WhatsApp thread. The sales rep opens one record and sees the full dealer relationship — not fragmented across spreadsheets.', bullets: ['Company record per dealer with multiple contacts', 'Full order and payment history on one timeline', 'Outstanding balance and credit limit visible per dealer'], media: { type: 'component', name: 'retailDealers' } },
          { key: 'orders', label: 'Order Management', title: 'Orders From Dealers, Direct Customers, All Channels', body: 'Capture orders from dealer calls, WhatsApp, site visits, salesman mobile app and distributor portals. Each order tracks status, scheduled delivery, pending balance and customer confirmation. The owner knows at a glance which orders are on time.', bullets: ['Multi-channel order capture (WhatsApp, mobile, portal, phone)', 'Order status tracking with scheduled delivery date', 'At-risk flags for orders slipping past schedule'], media: { type: 'component', name: 'retailOrders' } },
          { key: 'delivery', label: 'Delivery Tracking', title: 'Delivery, Transporter, Customer Confirmation', body: 'Every delivery captures transporter, vehicle number, LR number and expected arrival date. WhatsApp updates go to the dealer at every stage. Delivery confirmation and signed proof-of-delivery photos attach to the order record automatically.', bullets: ['Transporter, LR number and delivery date per dispatch', 'Automatic WhatsApp updates to dealer at each stage', 'Proof-of-delivery photos attached to the order'], media: { type: 'component', name: 'retailDelivery' } },
          { key: 'collections', label: 'Collections & Credit', title: 'Outstanding Collections, Aging Reports, Credit Limits', body: 'Each dealer has a credit limit, payment terms (30/45/60 days) and current outstanding. When orders approach credit limits, reps get warnings. Collection follow-ups fire automatically on WhatsApp based on payment term expiry. Aging reports stay accurate without manual work.', bullets: ['Credit limits per dealer with automatic warnings', 'Payment terms per account (30/45/60 days)', 'Automatic WhatsApp collection follow-ups and aging reports'], media: { type: 'component', name: 'retailCollections' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Distributors Pick NNC',
        lead: [
          'Distribution and retail businesses run on dealer relationships, order volume and cash collection — not SaaS deal cycles.',
          'NNC Digital is built for the dealer-driven distribution model from day one.',
        ],
        items: [
          { icon: 'pipeline', title: 'Account-Based, Not Lead-Based', body: 'Dealers are companies with multiple contacts, full history and account-level reporting. Not individual leads in a sales funnel.', image: '/case-studies-images/manufacturing-hero.jpg', imageAlt: 'Account-based workflow for distributors' },
          { icon: 'invoice', title: 'Credit Management Built In', body: 'Credit limits per dealer. Payment terms tracked per order. Collection follow-ups automated on WhatsApp. Aging reports always accurate.', image: '/img/scene-planning.jpg', imageAlt: 'Credit management for distributors' },
          { icon: 'reports', title: 'Owner Sees Collections Daily', body: 'Outstanding by dealer, aging buckets (0-30, 31-60, 61-90, 90+), overdue flags — all on one dashboard. Cash collection is a measurable number, not a monthly scramble.', image: '/img/scene-office.jpg', imageAlt: 'Collections dashboard for distributors' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Retail and Distribution CRM, Frequently Asked Questions',
        lead: 'Questions distributors and retail business owners ask when evaluating a dealer-focused CRM.',
        items: [
          { q: 'What is Retail and Distribution CRM?', a: "Retail and Distribution CRM manages dealer accounts, customer orders, delivery tracking and outstanding collections for distribution businesses, FMCG distributors, wholesale operations and retail chains. NNC Digital combines all four in one platform." },
          { q: 'How is it different from a generic sales CRM?', a: 'Generic sales CRMs are built around individual leads and short-cycle deals. Distribution runs on dealer accounts, repeat orders, credit terms and cash collection. NNC Digital is built for account-based workflows, not lead funnels.' },
          { q: 'Can NNC handle credit limits and payment terms per dealer?', a: 'Yes. Each dealer account has a credit limit, payment terms (30/45/60 days) and current outstanding balance. Reps get automatic warnings when orders approach the credit limit. Collection follow-ups trigger based on payment term expiry.' },
          { q: 'Does NNC track delivery and proof-of-delivery?', a: 'Yes. Transporter, vehicle number, LR number and expected delivery date tracked per dispatch. Automatic WhatsApp updates to the dealer at each stage. Signed proof-of-delivery photos attached to the order record automatically.' },
          { q: 'Can field salesmen place orders from a mobile app?', a: 'Yes. Android and iOS native apps let field salesmen capture dealer orders on site, send WhatsApp quotes and photograph signed delivery slips. Offline mode captures updates that sync when back online.' },
          { q: 'How much does NNC Retail and Distribution CRM cost?', a: 'Starter is Rs. 3,999 per month for up to 5 users; Pro is Rs. 7,999 per month for up to 10 users. Both include dealer accounts, order management, delivery tracking and collections. Annual billing with 18% GST shown separately.' },
        ],
      },
    ],
    cta: {
      title: 'CRM Built for Dealer Networks',
      sub: [
        "NNC Digital's Retail and Distribution CRM manages dealer accounts, customer orders, delivery tracking and outstanding collections — all on one platform.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // ------------------------------------------------------------------------
  // 5 · Healthcare CRM
  // ------------------------------------------------------------------------
  'healthcare-crm': {
    keyword: 'healthcare crm',
    angle: 'Clinics and healthcare providers — patient enquiries, appointments, follow-ups',
    productName: 'NNC Healthcare CRM',
    metaTitle: 'Healthcare CRM for Clinics and Patient Management | NNC Digital',
    metaDescription:
      "Healthcare CRM for clinics: patient enquiries, appointments, follow-ups, WhatsApp communication. NNC Digital's CRM for Indian healthcare providers and clinics.",
    breadcrumb: breadcrumbFor('Healthcare CRM'),
    hero: {
      eyebrow: 'Healthcare CRM',
      title: 'Healthcare CRM for Clinics and Healthcare Providers',
      lead: [
        "NNC Digital's Healthcare CRM manages patient enquiries, appointment bookings, follow-ups, WhatsApp communication and billing — all on one platform.",
        'Our Clinic CRM is built for multi-speciality clinics, standalone practitioners, diagnostic centres and wellness studios that need organized patient communication.',
        'Starts at Rs. 3,999 per month for up to 5 users. 30-day free trial.',
      ],
      ctas: heroCtas,
      media: { type: 'component', name: 'healthcareDashboard', framed: true },
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What Healthcare Providers Need From a CRM',
        lead: "NNC Digital's Healthcare CRM is built around the four modules every clinic and healthcare provider runs: patient enquiries, appointment booking, patient communication and billing records.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'enquiries', label: 'Patient Enquiries', title: 'Every Enquiry, Every Patient, One Inbox', body: 'WhatsApp, web forms, phone calls, Google ads and walk-in enquiries land in one patient enquiry inbox. Every enquiry is tagged by source, service interest and urgency — tracked by owner and follow-up date.', bullets: ['Multi-channel enquiry capture (WhatsApp, web, phone, ads)', 'Service interest and urgency tagging', 'Auto-assignment to the right counsellor or doctor'], media: { type: 'component', name: 'healthEnquiries' } },
          { key: 'appointments', label: 'Appointment Booking', title: 'Smart Booking With Doctor and Resource Availability', body: 'Appointment calendar shows doctor availability, consultation rooms and equipment slots. Patients book via WhatsApp or web; the system assigns the right slot automatically. Rescheduling is one tap with instant patient notification.', bullets: ['Doctor and resource availability on one calendar', 'WhatsApp and web booking with auto-slot assignment', 'One-tap rescheduling with instant patient notification'], media: { type: 'component', name: 'healthAppointments' } },
          { key: 'communication', label: 'Patient Communication', title: 'Follow-Ups, Reminders and Results on WhatsApp', body: 'Pre-appointment reminders, no-show follow-ups, test result notifications and post-consultation care instructions — all go on WhatsApp automatically. Every message logs against the patient record so continuity of care is preserved.', bullets: ['Automatic WhatsApp reminders 24 hours and 2 hours before', 'Post-consultation care instructions and test results delivery', 'Full communication history on the patient record'], media: { type: 'component', name: 'healthCommunication' } },
          { key: 'billing', label: 'Billing & Records', title: 'Patient Records, Consultations, GST Invoicing', body: 'Patient records with consultation history, prescriptions, test reports and payments. Generate GST-compliant invoices from consultations in one click. Insurance claim data exportable. Full patient history retained for regulatory requirements.', bullets: ['Patient records with full consultation history', 'One-click GST invoice from consultations', 'Insurance claim data export and regulatory retention'], media: { type: 'component', name: 'healthBilling' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Healthcare Providers Pick NNC',
        lead: [
          'Healthcare providers need patient communication, appointment scheduling and medical record-keeping in one platform — not three separate subscriptions.',
          'NNC Digital combines all three so clinics stop switching apps and focus on patient care.',
        ],
        items: [
          { icon: 'pipeline', title: 'Patient Enquiry to Follow-Up', body: "Every enquiry converts to an appointment, every appointment to a consultation, every consultation to a follow-up. Continuity of care tracked across the full patient journey.", image: '/case-studies-images/manufacturing-hero.jpg', imageAlt: 'Healthcare enquiry-to-follow-up flow' },
          { icon: 'help', title: 'WhatsApp-First Patient Communication', body: 'Patients communicate on WhatsApp, not email. NNC embeds WhatsApp Business for reminders, results, follow-ups and feedback — all logged against the patient record.', image: '/img/scene-planning.jpg', imageAlt: 'WhatsApp patient communication' },
          { icon: 'reports', title: 'Records That Meet Regulations', body: 'Patient history retained per Indian healthcare regulations. Consultation notes, prescriptions, test reports and payments linked to the patient record permanently.', image: '/img/scene-office.jpg', imageAlt: 'Healthcare records compliance' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Healthcare CRM, Frequently Asked Questions',
        lead: 'Questions healthcare providers ask when evaluating a CRM for their clinic or practice.',
        items: [
          { q: 'What is Healthcare CRM?', a: "Healthcare CRM manages patient enquiries, appointment booking, patient communication and billing for clinics, healthcare providers, diagnostic centres and wellness studios. NNC Digital combines all four in one platform with WhatsApp Business built in." },
          { q: 'Which healthcare businesses is NNC built for?', a: 'Multi-speciality clinics, standalone practitioners, diagnostic centres, dental clinics, dermatology/cosmetic clinics, physiotherapy centres, wellness studios and fertility clinics. Any patient-facing healthcare provider that needs organized enquiry handling.' },
          { q: 'Is NNC Healthcare CRM HIPAA or Indian medical regulation compliant?', a: "NNC Digital hosts data on Indian servers with daily backups retained per Indian healthcare regulations. Patient history retention, consent tracking and data export rights are included. HIPAA (US-specific) is not applicable for Indian clinics but Indian medical regulation requirements are met." },
          { q: 'How does appointment booking work?', a: 'Doctor availability, consultation room and equipment slots show on a unified calendar. Patients book via WhatsApp templates or the website. The system assigns the right slot based on doctor specialty and resource availability. Confirmations and reminders fire automatically.' },
          { q: 'Does NNC handle insurance claims?', a: 'Claim data (patient details, consultation codes, diagnosis, treatment) is exportable in formats compatible with major Indian insurance TPAs. The invoice generated from the consultation includes the structured data needed for claim submission.' },
          { q: 'How much does NNC Healthcare CRM cost?', a: 'Starter is Rs. 3,999 per month for up to 5 users; Pro is Rs. 7,999 per month for up to 10 users. Both include enquiry management, appointment booking, patient communication and GST billing. Annual billing with 18% GST shown separately.' },
        ],
      },
    ],
    cta: {
      title: 'CRM Built for Healthcare Providers',
      sub: [
        "NNC Digital's Healthcare CRM manages patient enquiries, appointments, follow-ups, WhatsApp communication and billing — all on one platform built for Indian clinics.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // ------------------------------------------------------------------------
  // 6 · Education CRM
  // ------------------------------------------------------------------------
  'education-crm': {
    keyword: 'education crm',
    angle: 'Educational institutions — admission enquiries, parent communication, fee tracking',
    productName: 'NNC Education CRM',
    metaTitle: 'Education CRM for Schools, Colleges and Coaching Institutes | NNC',
    metaDescription:
      "Education CRM for admission enquiries, parent communication and fee tracking. NNC Digital's CRM for Indian schools, colleges and coaching institutes.",
    breadcrumb: breadcrumbFor('Education CRM'),
    hero: {
      eyebrow: 'Education CRM',
      title: 'Education CRM for Schools, Colleges and Coaching Institutes',
      lead: [
        "NNC Digital's Education CRM manages admission enquiries, counsellor pipelines, parent communication, fee tracking and student records — all on one platform.",
        'Our Admissions CRM is built for schools, colleges, coaching institutes and skill-development centres that need organized enquiry handling and admission conversion.',
        'Starts at Rs. 3,999 per month for up to 5 users. 30-day free trial.',
      ],
      ctas: heroCtas,
      media: { type: 'component', name: 'educationDashboard', framed: true },
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What Educational Institutions Need From a CRM',
        lead: "NNC Digital's Education CRM is built around the four modules every educational institution runs: admission enquiry capture, counsellor pipeline, parent communication and fee tracking.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'enquiries', label: 'Admission Enquiries', title: 'Every Enquiry, Every Parent, One Inbox', body: 'Enquiries from WhatsApp, web forms, phone calls, education fair stalls and walk-ins land in one admission inbox. Every enquiry tagged by course interest, grade, source and urgency — assigned to the right admission counsellor.', bullets: ['Multi-channel enquiry capture (WhatsApp, web, phone, walk-in)', 'Course interest, grade and source tagging', 'Auto-assignment to the right admission counsellor'], media: { type: 'component', name: 'eduEnquiries' } },
          { key: 'counsellor', label: 'Counsellor Pipeline', title: 'Enquiry to Admission, Stage by Stage', body: 'Visual counsellor pipeline tracks each lead through admission stages: Enquiry → Counselling → Campus Visit → Application → Fee Paid → Enrolled. Counsellors update status from the mobile app. Owners see conversion rates by counsellor, course and source.', bullets: ['Visual pipeline with admission-specific stages', 'Counsellor-wise conversion tracking', 'Mobile app for counsellors on the field'], media: { type: 'component', name: 'eduCounsellor' } },
          { key: 'parents', label: 'Parent Communication', title: 'WhatsApp Updates for Parents at Every Stage', body: 'Pre-admission counselling confirmations, campus visit reminders, document checklists, admission offers and fee deadlines all go on WhatsApp automatically. Parents stay informed without the admission team having to call each one individually.', bullets: ['Automatic WhatsApp reminders and updates', 'Document checklists and admission offer letters shared on WhatsApp', 'Full communication history on the parent record'], media: { type: 'component', name: 'eduParents' } },
          { key: 'fees', label: 'Fee Tracking', title: 'Fee Schedules, Reminders and Receipts', body: 'Fee schedules per course and grade with installment tracking. Payment reminders fire automatically before due dates. Online fee collection via Razorpay. GST-compliant receipts generated instantly. Outstanding fee reports accurate without manual work.', bullets: ['Fee schedules with installment tracking per student', 'Automatic payment reminders on WhatsApp before due dates', 'Online fee collection via Razorpay with instant receipts'], media: { type: 'component', name: 'eduFees' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Educational Institutions Pick NNC',
        lead: [
          'Educational institutions need admission enquiry handling, parent communication and fee tracking in one platform — not three separate subscriptions.',
          'NNC Digital combines all three so admission teams focus on conversion, not on switching apps.',
        ],
        items: [
          { icon: 'pipeline', title: 'Enquiry to Enrolment', body: "Every enquiry converts to a counselling session, every counselling to an application, every application to enrolment. Admission conversion tracked at every stage.", image: '/case-studies-images/manufacturing-hero.jpg', imageAlt: 'Education enquiry-to-enrolment flow' },
          { icon: 'help', title: 'Parents Communicate on WhatsApp', body: 'Indian parents use WhatsApp, not email. NNC embeds WhatsApp Business for counselling confirmations, document lists, admission offers and fee reminders — all logged against the parent record.', image: '/img/scene-planning.jpg', imageAlt: 'WhatsApp parent communication' },
          { icon: 'invoice', title: 'Fees Without Spreadsheets', body: 'Fee schedules per student, installment tracking, automatic reminders, online collection. Outstanding fee reports accurate without a single manual update.', image: '/img/scene-office.jpg', imageAlt: 'Fee tracking for educational institutions' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Education CRM, Frequently Asked Questions',
        lead: 'Questions educational institutions ask when evaluating a CRM for admissions and operations.',
        items: [
          { q: 'What is Education CRM?', a: "Education CRM manages admission enquiries, counsellor pipelines, parent communication and fee tracking for schools, colleges, coaching institutes and skill-development centres. NNC Digital combines all four in one platform with WhatsApp Business built in." },
          { q: 'Which educational institutions is NNC built for?', a: 'K-12 schools, pre-schools, coaching institutes, test prep centres, skill-development academies, degree colleges, technical institutes and vocational training centres. Any institution running an admission cycle and needing organized parent communication.' },
          { q: 'How does the admission pipeline work?', a: 'Visual pipeline with admission-specific stages: Enquiry → Counselling → Campus Visit → Application → Fee Paid → Enrolled. Each counsellor sees their active pipeline; owners see conversion rates by counsellor, course and enquiry source.' },
          { q: 'Does NNC communicate with parents on WhatsApp?', a: 'Yes. WhatsApp Business API is included on every plan. Pre-approved templates handle counselling confirmations, campus visit reminders, document checklists, admission offers and fee reminders. Every message logs against the parent record.' },
          { q: 'How does fee tracking work?', a: 'Fee schedules per course and grade with installment tracking. Automatic WhatsApp reminders fire before due dates. Online collection via Razorpay with instant GST-compliant receipts. Outstanding fee reports update automatically — no manual spreadsheets.' },
          { q: 'How much does NNC Education CRM cost?', a: 'Starter is Rs. 3,999 per month for up to 5 users; Pro is Rs. 7,999 per month for up to 10 users. Both include admission enquiries, counsellor pipeline, parent communication and fee tracking. Annual billing with 18% GST shown separately.' },
        ],
      },
    ],
    cta: {
      title: 'CRM Built for Educational Institutions',
      sub: [
        "NNC Digital's Education CRM manages admission enquiries, counsellor pipelines, parent communication and fee tracking — all on one platform built for Indian schools, colleges and institutes.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // ------------------------------------------------------------------------
  // 7 · Real Estate CRM
  // ------------------------------------------------------------------------
  'real-estate-crm': {
    keyword: 'real estate crm',
    angle: 'Real estate developers and brokers — property enquiries, site visits, bookings',
    productName: 'NNC Real Estate CRM',
    metaTitle: 'Real Estate CRM for Developers, Brokers and Agents | NNC Digital',
    metaDescription:
      "Real Estate CRM for property enquiries, site visit scheduling, follow-ups and booking management. NNC Digital's CRM for Indian real estate businesses.",
    breadcrumb: breadcrumbFor('Real Estate CRM'),
    hero: {
      eyebrow: 'Real Estate CRM',
      title: 'Real Estate CRM for Developers, Brokers and Agents',
      lead: [
        "NNC Digital's Real Estate CRM manages property enquiries, site visit scheduling, lead qualification, WhatsApp follow-ups and booking management — all on one platform.",
        'Our Property CRM is built for real estate developers, project marketers, broker networks and individual agents who need organized lead-to-booking workflows.',
        'Starts at Rs. 3,999 per month for up to 5 users. 30-day free trial.',
      ],
      ctas: heroCtas,
      media: { type: 'component', name: 'realEstateDashboard', framed: true },
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What Real Estate Businesses Need From a CRM',
        lead: "NNC Digital's Real Estate CRM is built around the four modules every real estate business runs: property enquiries, site visit scheduling, WhatsApp follow-ups and booking management from initial interest to final sale.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'enquiries', label: 'Property Enquiries', title: 'Every Lead, Every Property, One Inbox', body: 'Enquiries from 99acres, MagicBricks, Housing.com, Facebook Lead Ads, WhatsApp and web forms land in one unified inbox. Each enquiry tagged by property interest, budget range, location and urgency.', bullets: ['Multi-channel capture (99acres, MagicBricks, Housing.com, WhatsApp, forms)', 'Property interest, budget and location tagging', 'Auto-assignment to the right sales team or broker'], media: { type: 'component', name: 'realEstateEnquiries' } },
          { key: 'visits', label: 'Site Visit Scheduling', title: 'Site Visits Booked, Confirmed, Reminded', body: 'Schedule site visits from the lead record with automatic customer confirmation on WhatsApp. Pre-visit reminders fire 24 hours before. Day-of reminders fire 2 hours before. No-show tracking helps the team follow up on missed visits.', bullets: ['One-click site visit scheduling from the lead record', 'Automatic WhatsApp confirmations and reminders', 'No-show tracking with automatic follow-up sequences'], media: { type: 'component', name: 'realEstateVisits' } },
          { key: 'followup', label: 'WhatsApp Follow-Up', title: 'Follow-Ups That Keep Deals Warm', body: 'Real estate deals take weeks. Pre-approved WhatsApp templates handle day 1, 3, 7 and 14 follow-ups automatically. Property brochures, floor plans and price sheets share in one tap. Every message logs against the lead record so handoffs are smooth.', bullets: ['Day 1, 3, 7 and 14 WhatsApp follow-up templates', 'Property brochures and floor plans shared via WhatsApp', 'Full conversation history preserved across broker handoffs'], media: { type: 'component', name: 'realEstateFollowup' } },
          { key: 'booking', label: 'Booking Management', title: 'From Booking Amount to Possession, Tracked', body: 'Convert interested leads into bookings in one click. Track booking amount, agreement signing, payment schedule, loan status and possession date. Payment reminders fire automatically. The whole booking-to-possession journey is visible per deal.', bullets: ['One-click booking conversion with payment schedule', 'Loan status tracking per customer', 'Payment reminders and possession date management'], media: { type: 'component', name: 'realEstateBookings' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Real Estate Businesses Pick NNC',
        lead: [
          'Real estate businesses need property enquiry handling, site visit scheduling and long-cycle follow-ups in one platform — not three separate subscriptions.',
          'NNC Digital combines all three so brokers and developers focus on closing deals, not switching apps.',
        ],
        items: [
          { icon: 'pipeline', title: 'Enquiry to Possession', body: "Every enquiry converts to a site visit, every visit to a booking, every booking to possession. Deal journey visible at every stage.", image: '/case-studies-images/manufacturing-hero.jpg', imageAlt: 'Real estate enquiry-to-possession flow' },
          { icon: 'help', title: 'WhatsApp-First Deal Management', body: 'Indian property buyers communicate on WhatsApp. NNC embeds WhatsApp Business for site visit reminders, brochure sharing, follow-ups and payment nudges — all logged against the lead record.', image: '/img/scene-planning.jpg', imageAlt: 'WhatsApp real estate communication' },
          { icon: 'reports', title: 'Long-Cycle Deals Managed', body: 'Real estate deals run for weeks or months. NNC keeps every lead warm with automated follow-ups, so deals do not go cold between visits.', image: '/img/scene-office.jpg', imageAlt: 'Long sales cycles for real estate' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Real Estate CRM, Frequently Asked Questions',
        lead: 'Questions real estate developers, project marketers and brokers ask when evaluating a CRM.',
        items: [
          { q: 'What is Real Estate CRM?', a: "Real Estate CRM manages property enquiries, site visit scheduling, lead qualification, WhatsApp follow-ups and booking management for real estate developers, project marketers and broker networks. NNC Digital combines all five in one platform." },
          { q: 'Which real estate businesses is NNC built for?', a: 'Real estate developers (residential and commercial), project marketers, broker firms, individual property agents, channel partners and real estate consulting firms. Any business handling property enquiries and site visits that needs organized lead management.' },
          { q: 'Does NNC integrate with 99acres, MagicBricks and Housing.com?', a: 'Yes. Enquiries from 99acres, MagicBricks, Housing.com, Facebook Lead Ads, Google Ads and your website forms all land in one unified inbox. Each enquiry is tagged with the source so you know which portal delivers the best quality leads.' },
          { q: 'How does site visit scheduling work?', a: 'From the lead record, schedule a site visit with one click. The customer gets a WhatsApp confirmation immediately. Reminders fire 24 hours and 2 hours before the visit. No-shows are flagged with automatic follow-up sequences.' },
          { q: 'Can NNC handle the long sales cycles typical in real estate?', a: 'Yes. Pre-approved WhatsApp templates fire on day 1, 3, 7 and 14 (or custom intervals you configure). Property brochures and floor plans share in one tap. Leads stay warm for weeks without manual effort from the sales team.' },
          { q: 'How much does NNC Real Estate CRM cost?', a: 'Starter is Rs. 3,999 per month for up to 5 users; Pro is Rs. 7,999 per month for up to 10 users. Both include property enquiries, site visit scheduling, WhatsApp follow-ups and booking management. Annual billing with 18% GST shown separately.' },
        ],
      },
    ],
    cta: {
      title: 'CRM Built for Real Estate Deals',
      sub: [
        "NNC Digital's Real Estate CRM manages property enquiries, site visit scheduling, WhatsApp follow-ups and booking management — all on one platform built for Indian developers, project marketers and brokers.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },
}

/* ========= Resolve 'FROM_TEMPLATE' sentinels against the first entry ===== */
// Any variant that leaves `blocks` or `cta` as the string 'FROM_TEMPLATE' will
// borrow those pieces from the manufacturing-crm entry so it still renders.
// Replace a variant's 'FROM_TEMPLATE' with a real array/object once unique
// copy is written for that angle.

const TEMPLATE = industryCrmPages['manufacturing-crm']
for (const key of Object.keys(industryCrmPages)) {
  if (key === 'manufacturing-crm') continue
  const v = industryCrmPages[key]
  if (v.blocks === 'FROM_TEMPLATE') v.blocks = TEMPLATE.blocks
  if (v.cta === 'FROM_TEMPLATE') v.cta = TEMPLATE.cta
}

export const industryCrmPageSlugs = Object.keys(industryCrmPages)
