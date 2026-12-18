// Keyword landing pages for NNC Manufacturing CRM.
//
// 10-keyword plan approved 2026-12-18 — pilot industry for the broader
// "CRM by Industry" keyword set. Flagship /industries/manufacturing/
// page left untouched; this suite targets Manufacturing CRM search intents
// (B2B sales, order management, dispatch, lead management).
//
// Secondary focus keyword "Manufacturing CRM Software" lives on
// /manufacturing-crm-software/ and is the template for the other 9 entries,
// which share body/cta via the 'FROM_TEMPLATE' sentinel until unique copy
// is written.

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
  title: 'Affordable Manufacturing CRM Software Pricing for Your Factory',
  lead: [
    'Choose a Manufacturing CRM plan that fits your team size, order volume and B2B sales workflow.',
    'Our CRM Software for Manufacturers offers flexible monthly and annual billing without long-term contracts.',
  ],
  note: 'Prices are indicative, exclude 18% GST and are based on annual billing. Monthly billing is available at a premium. Final pricing is confirmed before launch.',
  plans: [
    {
      name: 'Starter',
      desc: 'For Small Manufacturers Getting Started with CRM Software · Manage enquiries, quotes and orders with Manufacturing CRM Software.',
      price: 'Rs. 3,999',
      per: '/ month',
      priceNote: 'Up to 5 Users · Billed Annually',
      cta: { label: 'Book a Demo', href: '#start', trial: true },
      featuresHeader: "What's Included",
      features: [
        'Centralized Enquiry Management',
        'Quotation and Order Pipeline',
        'WhatsApp Conversations Linked to Enquiries',
        'GST Invoicing and Payment Tracking',
        'Dispatch Status Tracking',
        'Email and Chat Support',
      ],
    },
    {
      name: 'Pro',
      desc: 'For Growing Manufacturing Businesses · Scale with advanced Order Management CRM and Production Tracking features.',
      badge: 'Most Popular',
      highlight: true,
      price: 'Rs. 7,999',
      per: '/ month',
      priceNote: 'Up to 10 Users · Billed Annually',
      cta: { label: 'Book a Demo', href: '#start', trial: true },
      featuresHeader: 'Everything in Starter, plus',
      features: [
        'Production and Dispatch Dashboard',
        'Multi-branch and Warehouse Support',
        'Advanced Sales Reports and Order Forecasts',
        'Dealer and Distributor Management',
        'Custom Fields and Workflow Automation',
        'Priority Support and Dedicated Onboarding',
      ],
    },
  ],
}

const SHARED_GET_STARTED = {
  type: 'cards',
  title: 'Three Simple Ways to Get Started with Manufacturing CRM',
  lead: [
    "Explore NNC Digital's Manufacturing CRM through a personalized walkthrough, expert consultation or recorded product demonstration.",
    'Discover how our Manufacturing CRM Software supports enquiry capture, quotation pipelines, order management, dispatch tracking and GST invoicing.',
  ],
  items: [
    { icon: 'rocket', title: 'Book a Demo', body: 'Schedule a 30-minute walkthrough of our Manufacturing CRM using your workflow.', href: '#start' },
    { icon: 'phone', title: 'Talk to an Expert', body: 'Discuss your production volume and pick the right Manufacturing CRM plan.', href: '/company/contact' },
    { icon: 'help', title: 'Watch a Demo', body: 'Explore our Manufacturing CRM features: enquiries, orders, dispatch, invoicing.', href: '#demo' },
  ],
}

const SHARED_UPGRADE_SPLIT = {
  type: 'split',
  kicker: 'GROWING INTO MULTI-BRANCH MANUFACTURING?',
  title: 'Scale Your Manufacturing CRM into the Full NNC Platform',
  body: "Expand your Manufacturing CRM into NNC Digital's full Customer Relationship Management Software when your business adds branches, warehouses or dealer networks. Our Scalable CRM Software keeps every enquiry, order, invoice and dispatch record across the upgrade.",
  bullets: [
    'Carry enquiries, orders, invoices and WhatsApp history forward',
    'Add warehouse, dispatch and dealer-network modules as you grow',
    'Keep existing team logins, permissions and workflows',
    'Upgrade on the same subscription without re-onboarding',
  ],
  media: { type: 'image', src: '/showcase.jpg', alt: 'Full NNC CRM platform preview after upgrading from Manufacturing CRM' },
  flip: true,
}

const breadcrumbFor = (label) => [
  { label: 'Home', href: '/' },
  { label: 'Products' },
  { label },
]

/* ============================== PAGES ==================================== */

export const manufacturingPages = {
  // ------------------------------------------------------------------------
  // 1 · SECONDARY FOCUS · Manufacturing CRM Software
  //     Reader: Manufacturer searching broadly for CRM to manage enquiries,
  //     orders, dispatch and GST billing. Template page: unique copy below.
  // ------------------------------------------------------------------------
  'manufacturing-crm-software': {
    keyword: 'manufacturing crm software',
    angle: 'Secondary focus — generic Manufacturing CRM overview for Indian factories',
    productName: 'NNC Manufacturing CRM Software',
    metaTitle: 'Manufacturing CRM Software for Factories and Manufacturers | NNC',
    metaDescription:
      "Manage enquiries, quotations, orders, dispatch and GST billing with NNC Digital's Manufacturing CRM Software. Built for Indian factories and B2B manufacturers.",
    breadcrumb: breadcrumbFor('Manufacturing CRM Software'),

    hero: {
      eyebrow: 'Manufacturing CRM Software',
      title: 'Manufacturing CRM Software for Factories and B2B Manufacturers',
      lead: [
        "NNC Digital's Manufacturing CRM Software tracks every enquiry, quotation, order, dispatch and payment in one platform. Built for Indian factories, SMB manufacturers and multi-branch industrial businesses.",
        'Our Manufacturing CRM handles the B2B sales cycle end-to-end: enquiry capture, quote generation, order approval, dispatch tracking, GST invoicing and payment collection.',
        'Starts at Rs. 3,999 per month for up to 5 users. 30-day free trial. No credit card, no long-term contract.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },

    blocks: [
      SHARED_PLANS,

      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What Manufacturing CRM Software Handles Day-to-Day',
        lead: "NNC Digital's Manufacturing CRM Software is built around the four modules every Indian manufacturer runs daily: enquiries, orders, dispatch and billing.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'enquiries', label: 'Enquiries & Quotes', title: 'Every Enquiry, Every Quote in One Pipeline', body: 'B2B enquiries from WhatsApp, forms, trade shows, IndiaMART and referrals land in one inbox. Every enquiry gets a quote with line items, taxes and payment terms — tracked by owner and follow-up date.', bullets: ['Multi-channel enquiry capture (WhatsApp, IndiaMART, forms, calls)', 'Quotation builder with line items, taxes and payment terms', 'Quote status: Sent, Viewed, Negotiating, Approved'], media: { type: 'component', name: 'manufacturingEnquiries' } },
          { key: 'orders', label: 'Order Management', title: 'Convert Quotes Into Orders, Track Production', body: 'Approved quotes convert to orders in one click. Each order tracks production stage, scheduled dispatch date, pending balances and customer confirmations. The owner knows at a glance which orders are on time and which are slipping.', bullets: ['One-click quote-to-order conversion with all line items', 'Production stage tracking with scheduled dispatch date', 'At-risk order flags for slipping deadlines'], media: { type: 'component', name: 'manufacturingOrders' } },
          { key: 'dispatch', label: 'Dispatch Tracking', title: 'Dispatch, Delivery, Confirmation Logged', body: 'Every dispatch captures transporter, vehicle number, LR number and expected delivery date. WhatsApp updates go to the customer at each stage. Delivery confirmation and photos attach to the order record automatically.', bullets: ['Transporter, LR number and expected delivery tracked per dispatch', 'Automatic WhatsApp updates to customer at each stage', 'Delivery confirmation and photos attached to the order'], media: { type: 'component', name: 'manufacturingDispatch' } },
          { key: 'billing', label: 'GST Billing', title: 'GST Invoice From the Dispatched Order', body: 'Generate GST-compliant invoices from the dispatched order in one click. CGST/SGST/IGST split by customer state, HSN codes attached, GSTR-1-ready JSON export for your CA. Share invoice and payment link on WhatsApp.', bullets: ['One-click GST invoice from dispatched order', 'CGST/SGST/IGST split by customer state', 'Payment link sent on WhatsApp, status syncs back'], media: { type: 'component', name: 'manufacturingBilling' } },
        ],
      },

      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Indian Manufacturers Choose NNC',
        lead: [
          'Manufacturing businesses have specific workflow needs that generic sales CRMs do not handle: quotation complexity, dispatch logistics and GST invoicing.',
          'NNC Digital builds all three in from day one.',
        ],
        items: [
          { icon: 'pipeline', title: 'Quote-to-Dispatch on One Platform', body: 'Enquiry, quote, order, production, dispatch and invoice all live on one record. No handoff gaps between sales, production and billing teams.', image: '/case-studies-images/manufacturing-hero.jpg', imageAlt: 'End-to-end manufacturing workflow on one platform' },
          { icon: 'invoice', title: 'GST-Compliant Billing Built In', body: 'HSN codes, CGST/SGST/IGST split by state, GSTR-1-ready JSON export. Manufacturing GST compliance handled without a separate billing tool.', image: '/case-studies-images/manufacturing-challenge.webp', imageAlt: 'GST compliance built into manufacturing CRM' },
          { icon: 'reports', title: 'Owner Dashboard for Order Health', body: 'Pending orders, overdue dispatches, pending collections, order margin by customer — the five numbers factory owners check every morning.', image: '/img/scene-office.jpg', imageAlt: 'Owner dashboard for manufacturing order health' },
        ],
      },

      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,

      {
        type: 'faq',
        title: 'Manufacturing CRM Software, Frequently Asked Questions',
        lead: 'Questions Indian manufacturers ask before adopting a Manufacturing CRM. Quotation complexity, GST, dispatch tracking and dealer management.',
        items: [
          { q: 'What is Manufacturing CRM Software?', a: "Manufacturing CRM Software is a CRM built around the B2B manufacturing workflow: enquiry capture, quotation pipelines, order management, production tracking, dispatch logistics and GST billing. NNC Digital's Manufacturing CRM combines all six in one platform for Indian factories and SMB manufacturers." },
          { q: 'Does NNC Digital handle complex B2B quotations?', a: 'Yes. Line items, custom pricing per customer, bulk discounts, GST and payment terms are all supported. Save quote templates for repeat buyers and share quotes on WhatsApp or email. Quote status (Sent, Viewed, Negotiating, Approved) tracks automatically.' },
          { q: 'How does NNC Manufacturing CRM track dispatches?', a: 'Every dispatch captures transporter name, vehicle number, LR number, expected delivery date and attached photos. Automatic WhatsApp updates go to the customer at each stage. Delivery confirmation syncs to the order record for your dispatch team.' },
          { q: 'Does the CRM support GST invoicing for manufacturers?', a: 'Yes. GST-compliant invoices with CGST/SGST/IGST split by customer state, HSN codes, GSTIN. GSTR-1-ready JSON export is included on every plan. The GST module replaces a separate billing tool for most SMB manufacturers.' },
          { q: 'Can NNC manage multiple warehouses or branches?', a: 'Yes. The Pro plan includes multi-branch and multi-warehouse support. Each branch has its own team logins, enquiry pipeline, dispatch team and petty cash. The owner sees a consolidated view across branches.' },
          { q: 'Does NNC integrate with Tally for accounting?', a: 'Yes. Invoice data exports to Tally, Zoho Books and Busy in the format your accountant already uses. The Manufacturing CRM handles sales-side operations; your accountant continues using Tally for full financial accounting.' },
        ],
      },
    ],

    cta: {
      title: 'Grow Your Factory with Manufacturing CRM Software',
      sub: [
        "NNC Digital's Manufacturing CRM Software combines enquiry capture, quotation pipelines, order management, dispatch tracking and GST invoicing on one platform.",
        'Start your 30-day free trial. No credit card, no long-term contract.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // ------------------------------------------------------------------------
  // The following 9 slugs are registered so their routes resolve. Each has
  // unique meta title / description / breadcrumb / hero, with shared body
  // blocks via the 'FROM_TEMPLATE' sentinel until unique copy is written.
  // ------------------------------------------------------------------------

  // 2 · Manufacturing CRM — short-form broader intent
  'manufacturing-crm': {
    keyword: 'manufacturing crm',
    angle: 'Short-form broader intent — early-stage researcher comparing CRM categories',
    productName: 'NNC Manufacturing CRM',
    metaTitle: 'Manufacturing CRM for Indian Factories and B2B Manufacturers | NNC',
    metaDescription:
      "Run enquiries, orders, dispatch and GST billing on one Manufacturing CRM. NNC Digital's CRM for Indian factories and B2B manufacturing businesses.",
    breadcrumb: breadcrumbFor('Manufacturing CRM'),
    hero: {
      eyebrow: 'Manufacturing CRM',
      title: 'Manufacturing CRM for Indian Factories',
      lead: [
        "NNC Digital's Manufacturing CRM runs the full B2B factory workflow: enquiry capture, quotation pipeline, order management, dispatch tracking and GST invoicing.",
        'Our Factory CRM Software is built for Indian manufacturers that sell to dealers, distributors and direct business customers.',
        'Starts at Rs. 3,999 per month for up to 5 users, with a 30-day free trial.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'Why Indian Factories Shortlist NNC Manufacturing CRM',
        lead: "A broad-strokes look inside NNC Digital's Manufacturing CRM. Four reasons factory owners stop evaluating and sign up: everything in one login, 1-day setup, India-native billing and a growth path that scales with the business.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'onelogin', label: 'One Login, Not Five', title: 'Enquiries, Orders, Dispatch and Billing in One Platform', body: 'Factory owners juggle spreadsheets for enquiries, WhatsApp for customers, Tally for invoicing and a ledger for payments. NNC Digital replaces all four with one login — every record shares data, every team sees the same view.', bullets: ['One platform replaces spreadsheets + WhatsApp threads + billing + ledger', 'Shared data across teams eliminates handoff gaps', 'One monthly subscription, not four'], media: { type: 'component', name: 'manufacturingEnquiries' } },
          { key: 'setup', label: '1-Day Setup', title: 'Live Before the Week Ends', body: 'Pre-configured enquiry pipelines, quotation templates, HSN code library and GST tax rates ship with the product. Import your customer list from Excel in one onboarding session and your factory starts using NNC the same week.', bullets: ['Pre-configured pipeline, quotes and HSN library on day one', 'Customer and enquiry Excel import in one session', 'Team training in a single 2-hour guided session'], media: { type: 'component', name: 'manufacturingOrders' } },
          { key: 'india', label: 'India-Native', title: 'Built for Indian Factories, Not Translated', body: 'GSTIN tracking, CGST/SGST/IGST split by customer state, HSN code library, GSTR-1 export, Razorpay UPI collection and WhatsApp Business API — included on the Starter plan, not sold as separate add-ons.', bullets: ['GST compliance (HSN, GSTIN, CGST/SGST/IGST, GSTR-1) built in', 'Razorpay UPI collection on every invoice', 'WhatsApp Business API included on Starter plan'], media: { type: 'component', name: 'manufacturingDispatch' } },
          { key: 'scale', label: 'Scales With You', title: 'From One Factory to Multi-Branch', body: 'Start with one factory on Starter plan. Add branches, warehouses, dealer networks and petty cash reconciliation on Pro. Migrate to the full NNC CRM platform when you add service, support or advanced reporting. Same subscription, no migration project.', bullets: ['Starter → Pro → Full NNC on same subscription', 'Enquiries, orders and invoices carry forward through upgrades', 'No data migration project at any growth stage'], media: { type: 'component', name: 'manufacturingBilling' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons NNC Beats a Generic Sales CRM',
        lead: [
          'Generic sales CRMs are built for deal pipelines. Manufacturing is enquiries → quotes → orders → production → dispatch → invoicing → collection. Different workflow, different tool.',
          'NNC Digital is built around the manufacturing workflow from day one.',
        ],
        items: [
          { icon: 'pipeline', title: 'Built for Quote-to-Dispatch', body: 'Quotation complexity, HSN codes, dispatch tracking and GST billing are defaults. Not plugins, not workarounds, not custom fields someone has to configure.', image: '/case-studies-images/manufacturing-hero.jpg', imageAlt: 'Manufacturing workflow built in from day one' },
          { icon: 'invoice', title: 'GST Compliance Included', body: 'HSN library, CGST/SGST/IGST split, GSTR-1-ready JSON export. No separate billing tool, no accountant frustration at month-end.', image: '/case-studies-images/manufacturing-challenge.webp', imageAlt: 'GST compliance for manufacturers' },
          { icon: 'rocket', title: 'Live in a Day, Scales to 50', body: 'Pre-configured for Indian manufacturers. Up and running on day one, scales from one factory to multi-branch dealer networks on the same subscription.', image: '/img/scene-office.jpg', imageAlt: 'Live in a day, scales to multi-branch manufacturing' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Manufacturing CRM, Frequently Asked Questions',
        lead: 'Questions factory owners ask when evaluating a Manufacturing CRM for their business.',
        items: [
          { q: 'What does a Manufacturing CRM actually do?', a: "A Manufacturing CRM runs the end-to-end factory sales workflow: enquiry capture, quotation pipeline, order management, production tracking, dispatch logistics, GST invoicing and payment collection. NNC Digital combines all seven in one platform instead of five separate subscriptions." },
          { q: 'Why not use a generic sales CRM for manufacturing?', a: 'Generic sales CRMs stop at deal closure. Manufacturing continues through production, dispatch and payment collection. Generic CRMs also lack GST, HSN codes and dispatch tracking — critical for Indian factories. NNC Digital handles the full cycle, not just sales.' },
          { q: 'How fast can a manufacturing business go live on NNC?', a: 'Most factories go live within one week. Pre-configured pipelines, HSN library and GST tax rates ship with the product. Customer and enquiry Excel imports complete in a single onboarding session. Team training takes 2 hours.' },
          { q: 'Is NNC Manufacturing CRM GST-compliant?', a: 'Yes. HSN codes, GSTIN on every invoice, CGST/SGST/IGST split by customer state and GSTR-1-ready JSON export are included on every plan. The GST module replaces a separate billing tool for most SMB manufacturers.' },
          { q: 'Can NNC handle multiple branches or factories?', a: 'Yes. The Pro plan supports multi-branch operations: each branch has its own team logins, enquiry pipeline, dispatch team and petty cash reconciliation. Owner sees a consolidated view across all branches.' },
          { q: 'How much does NNC Manufacturing CRM cost?', a: 'Starter is Rs. 3,999 per month for up to 5 users; Pro is Rs. 7,999 per month for up to 10 users. Annual billing with 18% GST shown separately. Monthly billing available at a modest premium.' },
        ],
      },
    ],
    cta: {
      title: 'Manufacturing CRM, Done Right',
      sub: [
        "NNC Digital's Manufacturing CRM combines enquiry capture, quotation pipelines, order management, dispatch tracking and GST billing on one platform — purpose-built for Indian factories.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 3 · Best CRM for Manufacturing Companies — shortlist buyer
  'best-crm-for-manufacturing-companies': {
    keyword: 'best crm for manufacturing companies',
    angle: 'Shortlist buyer evaluating CRM options for a manufacturing company',
    productName: 'NNC Best CRM for Manufacturing Companies',
    metaTitle: 'Best CRM for Manufacturing Companies in India | NNC Digital',
    metaDescription:
      "Compare the best CRM for manufacturing companies: 1-day setup, GST billing, WhatsApp B2B selling and dispatch tracking. NNC Digital's Manufacturing CRM shortlist.",
    breadcrumb: breadcrumbFor('Best CRM for Manufacturing Companies'),
    hero: {
      eyebrow: 'Best CRM for Manufacturing Companies',
      title: 'Best CRM for Manufacturing Companies in India',
      lead: [
        "NNC Digital's Manufacturing CRM is on the shortlist of Indian factory owners evaluating CRM Software for their business. 1-day setup, transparent INR pricing and native WhatsApp B2B selling.",
        'Our Top-Rated Manufacturing CRM combines GST billing, dispatch tracking, dealer management and order forecasting on one login — not five separate subscriptions.',
        'Starts at Rs. 3,999 per month with a 30-day free trial.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'How NNC Earns Its Place on Shortlists',
        lead: "A closer look at the four things that move NNC Digital from 'shortlist candidate' to 'chosen vendor' for Indian manufacturing businesses: setup speed, transparent INR pricing, India-native billing and a growth path that doesn't require migration.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'speed', label: 'Setup in Days, Not Months', title: 'Live in 1 Week, Not 3 Months', body: "Enterprise CRMs take 3-month implementations with consultant fees. NNC Digital ships pre-configured for Indian manufacturers: HSN library, GST rates, enquiry pipelines and dispatch templates are ready on day one. Most factories go live inside a week.", bullets: ['Pre-configured enquiry, order and dispatch templates', 'HSN library and GST tax rates on day one', 'Customer and enquiry Excel imports in one session'], media: { type: 'component', name: 'manufacturingEnquiries' } },
          { key: 'pricing', label: 'Transparent INR Pricing', title: 'Pricing on the Page, Not Behind a Sales Call', body: 'Starter at Rs. 3,999/month, Pro at Rs. 7,999/month, annual billing, 18% GST shown separately. No NDA to see the price. No sales call to get a quote. No per-feature upsell tacked on at renewal.', bullets: ['Pricing published on the website, not quote-based', 'No long-term contract — leave any month', '30-day free trial, no credit card required'], media: { type: 'component', name: 'manufacturingOrders' } },
          { key: 'india', label: 'Indian-Factory Workflow', title: 'HSN, GST, WhatsApp, UPI — Defaults, Not Add-Ons', body: 'HSN code library, GSTR-1 JSON export, Razorpay UPI collection, WhatsApp Business API and Hindi/regional language templates are included on Starter. Most competing CRMs sell these as paid add-ons; NNC bundles them.', bullets: ['HSN code library and GSTR-1 export on Starter plan', 'WhatsApp Business API and UPI collection included', 'Regional-language quote and invoice templates'], media: { type: 'component', name: 'manufacturingDispatch' } },
          { key: 'scale', label: 'Scales Without Migration', title: 'Grows From 5 Users to 500 on the Same Platform', body: "Start with Starter. Add Pro features when you cross 10 users. Add multi-branch and dealer networks at Pro. Migrate to the full NNC CRM platform when you grow into service, support or custom workflows. All on the same subscription path.", bullets: ['Starter → Pro → Full NNC on same subscription', 'Enquiries, orders and WhatsApp history carry forward', 'No migration project, no re-onboarding at any stage'], media: { type: 'component', name: 'manufacturingBilling' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons NNC Lands on Manufacturing Shortlists',
        lead: [
          'The three things that move NNC Digital onto the final shortlist for Indian factory buyers.',
          'Our Manufacturing CRM wins on what matters day-to-day, not on a feature-count race.',
        ],
        items: [
          { icon: 'rocket', title: 'Live in a Week', body: 'Factory teams start using NNC inside the same week they signed up — not three months later after a consultant-led implementation project.', image: '/case-studies-images/manufacturing-hero.jpg', imageAlt: 'Factory team live on NNC in one week' },
          { icon: 'pricing', title: 'Priced for Real Factories', body: 'The price is on the website. The GST is called out. There is no long-term contract. You know what you pay before you book the demo.', image: '/img/scene-planning.jpg', imageAlt: 'Transparent published manufacturing CRM pricing' },
          { icon: 'help', title: 'Built for India', body: 'HSN library, GST compliance, WhatsApp Business, UPI collection and India-based support. The specifics Indian manufacturers need are defaults, not upgrades.', image: '/img/scene-deal.jpg', imageAlt: 'India-first manufacturing CRM' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Best CRM for Manufacturing Companies, Frequently Asked Questions',
        lead: 'Questions manufacturing decision-makers ask when building a CRM shortlist. Evaluation criteria, comparison and what wins contracts.',
        items: [
          { q: 'What makes a CRM the best for a manufacturing company?', a: 'The ability to handle the full factory workflow — enquiries, quotations, orders, production, dispatch, GST billing and payment collection — in one platform. NNC Digital focuses on these seven rather than a feature-count race against generic sales CRMs.' },
          { q: 'How do I evaluate Manufacturing CRM options for my factory?', a: "Set up a free trial with your actual workflow, not a scripted vendor walk-through. Import 10-20 of your real enquiries, run one week of real work, measure how fast your team adopts it and how much admin time it saves. NNC Digital's 30-day free trial is built for exactly this." },
          { q: 'What should I watch out for when choosing a Manufacturing CRM?', a: 'Long-term contracts, quote-based pricing, per-feature upsells for GST or WhatsApp, overseas-only support and CRMs that lack HSN libraries or dispatch tracking. These are the hidden costs that turn a cheap-looking CRM into a budget problem by year two.' },
          { q: 'Why do Indian manufacturers choose NNC over SAP, Salesforce or Zoho?', a: 'Three reasons: India-native billing (HSN, GST, GSTR-1 built in), WhatsApp Business API included and INR-first pricing without USD conversion. For SMB and mid-market Indian factories, the enterprise CRMs are overkill and the US-built CRMs miss India-specific features.' },
          { q: 'How long does it take to switch from a current Manufacturing CRM?', a: "Most factories switch inside a single week. Excel/CSV imports pull your existing customers, enquiries and orders into NNC in one onboarding session. Your old CRM stays available read-only until you cut over." },
          { q: 'Is there a free trial of NNC Manufacturing CRM?', a: 'Yes. 30 days free, full product, no credit card required. Trial includes onboarding support, sample enquiry imports and a dedicated success manager so you evaluate NNC against your shortlist with your actual factory workflow.' },
        ],
      },
    ],
    cta: {
      title: 'Add NNC to Your Manufacturing CRM Shortlist',
      sub: [
        'If you are evaluating CRM Software for your factory, start with the three things that matter day one: 1-week setup, transparent INR pricing and India-native billing.',
        "NNC Digital's Manufacturing CRM combines all three with a 30-day free trial and no long-term contract.",
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 4 · CRM Software for Manufacturers — role-specific
  'crm-software-for-manufacturers': {
    keyword: 'crm software for manufacturers',
    angle: 'Role-specific — manufacturer as the direct user',
    productName: 'NNC CRM Software for Manufacturers',
    metaTitle: 'CRM Software for Manufacturers — Enquiry to Dispatch | NNC',
    metaDescription:
      "CRM Software built for manufacturers: capture enquiries, quote, dispatch and invoice on one platform. NNC Digital's CRM for Indian manufacturing businesses.",
    breadcrumb: breadcrumbFor('CRM Software for Manufacturers'),
    hero: {
      eyebrow: 'CRM Software for Manufacturers',
      title: 'CRM Software Built for Manufacturers',
      lead: [
        "NNC Digital's CRM Software for Manufacturers is designed for people who make things, not generic sales teams. Quotation complexity, production tracking, dispatch logistics and GST billing are defaults, not add-ons.",
        'Our Manufacturer CRM supports single-factory setups, multi-branch chains and dealer networks on the same subscription.',
        'Starts at Rs. 3,999 per month, 30-day free trial, no credit card required.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'One Platform, Four Team Views',
        lead: "NNC Digital's CRM Software for Manufacturers gives every team on the factory floor their own view of the same data — the owner's dashboard, the sales team's pipeline, the dispatch team's LR board and the accounts team's collection tracker. One login, four role-based workflows.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'owner', label: 'Owner View', title: "The Five Numbers Factory Owners Check Daily", body: 'Daily enquiries, active orders, dispatched today, collected this month, outstanding. These are the five numbers every factory owner asks about on the morning call — all pre-configured on the NNC owner dashboard, with weekly WhatsApp summaries sent automatically.', bullets: ['Pre-configured owner dashboard, no BI consultant needed', 'Weekly WhatsApp summary delivered to the owner', 'Monthly Excel export for board and investor updates'], media: { type: 'component', name: 'manufacturingEnquiries' } },
          { key: 'sales', label: 'Sales Team', title: 'Enquiry to Quote to Order, Without Spreadsheets', body: 'Sales reps capture enquiries, build quotes, negotiate with customers on WhatsApp and convert approved quotes to orders — all from the mobile app. No more tracking leads in a WhatsApp group and losing deals to slow follow-up.', bullets: ['Mobile-first for sales reps on the road', 'Quote builder with line items, taxes and payment terms', 'WhatsApp negotiation threads logged on the deal'], media: { type: 'component', name: 'manufacturingOrders' } },
          { key: 'dispatch', label: 'Dispatch Team', title: 'Dispatch Board With LR, Transporter, Customer Alerts', body: 'The dispatch team sees a live board of orders ready to ship, in-transit shipments and delivered confirmations. LR numbers, transporter names and expected delivery dates are captured per dispatch. Customer WhatsApp updates fire automatically at each stage.', bullets: ['Live dispatch board for the shop floor', 'LR number, transporter and delivery date per shipment', 'Automatic WhatsApp updates to customer at each stage'], media: { type: 'component', name: 'manufacturingDispatch' } },
          { key: 'accounts', label: 'Accounts Team', title: 'Invoices, Collections, GSTR — in One Place', body: 'The accounts team generates GST invoices from dispatched orders, tracks pending collections, sends payment reminders on WhatsApp and exports GSTR-1 for the CA. Reconciliation between invoice and payment status is automatic.', bullets: ['GST-compliant invoices with CGST/SGST/IGST split', 'Pending collections tracker with aging report', 'Razorpay integration with auto-reconciliation and GSTR-1 export'], media: { type: 'component', name: 'manufacturingBilling' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Why Role-Based Access Matters for Manufacturers',
        lead: [
          'Generic CRMs give everyone the same view. Manufacturing teams are specialized — sales, dispatch, accounts and ownership need different information surfaces, not the same dashboard.',
          'NNC Digital configures the workspace per role automatically, so each team sees only what they need.',
        ],
        items: [
          { icon: 'rocket', title: 'Each Team, Their Own View', body: "Sales reps see leads and quotes. Dispatch sees shipments. Accounts sees invoices. Owners see KPIs. No clutter, no hunting for the right screen.", image: '/case-studies-images/manufacturing-hero.jpg', imageAlt: 'Role-based views for factory teams' },
          { icon: 'help', title: 'No Role Confusion, No Data Leaks', body: 'Permissions tie to roles. Dispatch team cannot see margin. Sales team cannot see collections. Clean separation between what each role needs.', image: '/img/scene-planning.jpg', imageAlt: 'Role-based permissions for factory teams' },
          { icon: 'reports', title: 'Owner Sees Everything, Without Asking', body: "Instead of asking the sales team for the monthly report and the accounts team for the collections number, the owner dashboard has both. No more 'can you pull this number' calls.", image: '/img/scene-office.jpg', imageAlt: 'Owner dashboard with full factory visibility' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'CRM Software for Manufacturers, Frequently Asked Questions',
        lead: 'Questions manufacturers ask when evaluating CRM Software for their factory operations.',
        items: [
          { q: 'What is CRM Software for Manufacturers?', a: "CRM Software for Manufacturers runs the full factory sales workflow from enquiry to collection — tailored for how manufacturing businesses actually work. NNC Digital splits the workspace by team role (owner, sales, dispatch, accounts) so each team sees what they need." },
          { q: 'How is NNC different from a sales-only CRM?', a: 'Sales CRMs stop at the won deal. NNC continues through production, dispatch, invoicing and collection — the full post-sale workflow that defines manufacturing. The sales team, dispatch team and accounts team all share one platform, not three separate tools.' },
          { q: 'Does NNC have a mobile app for sales reps?', a: 'Yes. Android and iOS native apps give reps full access to leads, quotes, WhatsApp, and voice-note logging. Offline mode captures updates that sync when back online. Built for reps who meet dealers at their shops, not sit at a desk.' },
          { q: 'Can role-based permissions limit what each team sees?', a: 'Yes. Owner sees everything. Sales team sees enquiries, quotes and orders. Dispatch team sees shipments and LR numbers. Accounts team sees invoices and collections. Margin visibility is restricted to owner role by default.' },
          { q: 'How does NNC handle quotation complexity for manufacturers?', a: 'Multi-line quotes with per-item pricing, bulk discounts, GST, payment terms and freight. Save quote templates for repeat buyers. Send quotes as PDF via WhatsApp. Quote status tracks: Sent, Viewed, Negotiating, Approved.' },
          { q: 'What about integrations with Tally or other accounting tools?', a: 'NNC exports GST invoice data in Tally-ready and Zoho Books-ready formats. Your accountant continues using Tally for full financial accounting; NNC handles sales operations and syncs cleanly.' },
        ],
      },
    ],
    cta: {
      title: 'CRM Software Made for Manufacturers',
      sub: [
        "NNC Digital's CRM Software for Manufacturers gives every team on your factory floor their own view: owner dashboard, sales pipeline, dispatch board and accounts tracker — all on one platform.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 5 · B2B Manufacturing CRM — B2B sales focus
  'b2b-manufacturing-crm': {
    keyword: 'b2b manufacturing crm',
    angle: 'B2B sales process focus — dealer and distributor accounts',
    productName: 'NNC B2B Manufacturing CRM',
    metaTitle: 'B2B Manufacturing CRM for Dealer and Distributor Sales | NNC',
    metaDescription:
      "B2B Manufacturing CRM for dealer, distributor and corporate account sales. NNC Digital's CRM handles long sales cycles, custom pricing and account-based workflows.",
    breadcrumb: breadcrumbFor('B2B Manufacturing CRM'),
    hero: {
      eyebrow: 'B2B Manufacturing CRM',
      title: 'B2B Manufacturing CRM for Dealers and Distributors',
      lead: [
        "NNC Digital's B2B Manufacturing CRM is built for long sales cycles, custom per-account pricing, dealer networks and corporate account management.",
        'Our B2B Factory Sales CRM tracks the enquiry → quote → negotiation → order → dispatch → collection cycle that typical B2B deals go through, with WhatsApp Business as the primary conversation channel.',
        'Starts at Rs. 3,999 per month with a 30-day free trial.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'Built for Dealer Networks, Not Direct-to-Consumer',
        lead: "NNC Digital's B2B Manufacturing CRM is designed around the specifics of B2B factory sales — dealer accounts with custom pricing, long enquiry-to-order cycles, credit limits and payment terms, and per-account rate cards.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'accounts', label: 'Dealer Accounts', title: 'One Record Per Dealer, Full History', body: 'Every dealer is a company-level record with contacts, order history, payment history, outstanding balance, credit limit and WhatsApp thread. The sales rep opens one record and sees the full dealer relationship — not fragmented across spreadsheets.', bullets: ['Company record per dealer with multiple contacts', 'Full order and payment history on one timeline', 'Outstanding balance and credit limit visible per dealer'], media: { type: 'component', name: 'manufacturingEnquiries' } },
          { key: 'pricing', label: 'Account-Based Pricing', title: 'Custom Rate Card Per Dealer', body: 'Set custom price lists per dealer: volume discounts, tier pricing, loyalty rates. Quotes auto-populate from the dealer-specific rate card. No more one-off negotiations and manual price overrides that erode margins.', bullets: ['Per-dealer custom price lists and rate cards', 'Volume discounts and tier pricing rules', 'Quote auto-populates from dealer-specific rates'], media: { type: 'component', name: 'manufacturingOrders' } },
          { key: 'credit', label: 'Credit & Terms', title: 'Credit Limits and Payment Terms Per Account', body: 'Each dealer has a credit limit, payment terms (30/45/60 days) and current outstanding. When an order approaches the credit limit, sales reps get a warning before quoting. Collection follow-ups fire automatically based on payment term expiry.', bullets: ['Credit limit tracking with automatic warnings', 'Payment terms per account (30/45/60 days)', 'Collection follow-ups triggered by payment term expiry'], media: { type: 'component', name: 'manufacturingDispatch' } },
          { key: 'cycle', label: 'Long Sales Cycles', title: 'Multi-Month B2B Cycles Tracked Cleanly', body: 'B2B manufacturing cycles often run 3-6 months: enquiry → sample → negotiation → trial order → bulk order. NNC Digital keeps context across all of it — every WhatsApp, call log, sample dispatched, and negotiation note stays on the opportunity.', bullets: ['Multi-month opportunity tracking with stage history', 'Sample and trial order management linked to the opportunity', 'Full context preserved across rep hand-offs and team changes'], media: { type: 'component', name: 'manufacturingBilling' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons B2B Manufacturers Pick NNC',
        lead: [
          'B2B manufacturing CRM requirements differ from direct-to-consumer tools: account-based workflows, long cycles, custom pricing and credit management.',
          'NNC Digital is built around these B2B specifics from day one.',
        ],
        items: [
          { icon: 'pipeline', title: 'Account-Based, Not Lead-Based', body: 'Dealers are companies, not individual leads. NNC treats dealer accounts as first-class records with multiple contacts, full history and account-level reporting.', image: '/case-studies-images/manufacturing-hero.jpg', imageAlt: 'Account-based B2B workflow for manufacturers' },
          { icon: 'pricing', title: 'Custom Pricing Without Chaos', body: 'Rate cards per dealer, volume discounts, tier rules — all configured once and applied automatically. No more one-off margin erosion from manual overrides.', image: '/img/scene-planning.jpg', imageAlt: 'Custom per-dealer pricing for B2B manufacturing' },
          { icon: 'invoice', title: 'Credit Management Built In', body: 'Credit limits, payment terms and outstanding balance per dealer. Warnings before orders exceed limits. Automatic collection sequences based on terms.', image: '/case-studies-images/manufacturing-challenge.webp', imageAlt: 'Credit and terms management for B2B manufacturers' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'B2B Manufacturing CRM, Frequently Asked Questions',
        lead: 'Questions B2B manufacturers ask when evaluating CRM for dealer-driven sales models.',
        items: [
          { q: 'What is a B2B Manufacturing CRM?', a: "A B2B Manufacturing CRM manages the dealer-and-distributor sales model: account-based records, custom per-dealer pricing, credit limits, payment terms and long enquiry-to-order cycles. NNC Digital's B2B CRM handles all five natively." },
          { q: 'How is B2B different from direct-to-consumer CRM?', a: 'B2B sells to companies with multiple contacts, custom pricing per account, long sales cycles and credit terms. D2C sells to individuals with fixed pricing and immediate payment. The CRM workflows are fundamentally different — NNC is built for B2B.' },
          { q: 'Can NNC handle custom pricing per dealer?', a: 'Yes. Each dealer account has its own rate card with volume discounts, tier pricing and loyalty rates. Quotes auto-populate from the dealer-specific pricing — no manual overrides, no margin erosion.' },
          { q: 'Does NNC track credit limits and payment terms?', a: 'Yes. Credit limits are set per dealer with automatic warnings when orders approach the limit. Payment terms (30/45/60 days) are tracked and trigger automatic collection follow-up sequences on expiry.' },
          { q: 'How does NNC manage long B2B sales cycles?', a: 'Opportunities track multi-month cycles with stage history (enquiry → sample → negotiation → trial → bulk order). Every WhatsApp, call, sample dispatch and negotiation note stays on the opportunity record, preserving full context across rep hand-offs.' },
          { q: 'Can multiple sales reps share a dealer account?', a: 'Yes. Dealer accounts can have multiple assigned reps (primary + secondary) and role-based ownership for sample dispatches, quote approvals and collections. Full account history is visible to all assigned reps.' },
        ],
      },
    ],
    cta: {
      title: 'B2B Manufacturing CRM Built for Dealer Networks',
      sub: [
        "NNC Digital's B2B Manufacturing CRM handles account-based workflows, custom per-dealer pricing, credit limits and long sales cycles — everything B2B factories need that direct-to-consumer CRMs miss.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 6 · Manufacturing Sales CRM — sales-focused
  'manufacturing-sales-crm': {
    keyword: 'manufacturing sales crm',
    angle: 'Sales-first framing for manufacturers',
    productName: 'NNC Manufacturing Sales CRM',
    metaTitle: 'Manufacturing Sales CRM — Pipeline, Quotes, Forecasts | NNC',
    metaDescription:
      "Manufacturing Sales CRM with pipeline, quotation management and sales forecasting. NNC Digital's Sales CRM for Indian factories and B2B manufacturers.",
    breadcrumb: breadcrumbFor('Manufacturing Sales CRM'),
    hero: {
      eyebrow: 'Manufacturing Sales CRM',
      title: 'Manufacturing Sales CRM for Factory Sales Teams',
      lead: [
        "NNC Digital's Manufacturing Sales CRM gives factory sales teams a visual pipeline, quotation builder, forecasting and WhatsApp selling — all tuned for B2B manufacturing cycles.",
        'Our Factory Sales CRM tracks deal stage, deal age, weighted pipeline value, win rate by salesperson and forecast by month — without the enterprise CRM overhead.',
        'Starts at Rs. 3,999 per month, 30-day free trial, no credit card required.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What a Sales CRM Looks Like for Factory Sales Teams',
        lead: "NNC Digital's Manufacturing Sales CRM gives factory sales reps a visual pipeline, quote builder, forecast dashboard and WhatsApp selling — all tuned for B2B manufacturing cycles, not generic SaaS deal flow.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'pipeline', label: 'Visual Pipeline', title: 'Drag-and-Drop B2B Deal Stages', body: 'Kanban-style pipeline with manufacturing-specific stages — Enquiry, Sample Sent, Negotiating, PO Received, In Production, Dispatched, Paid. Drag deals between stages, see pipeline value per stage, filter by salesperson or product.', bullets: ['Kanban pipeline with manufacturing-specific stages', 'Pipeline value by stage with weighted probability', 'Filter by salesperson, product line or branch'], media: { type: 'component', name: 'manufacturingEnquiries' } },
          { key: 'quotes', label: 'Quote Builder', title: 'Multi-Line Quotes With GST and Terms', body: 'Build professional B2B quotes with multiple line items, bulk discounts, GST, payment terms, delivery timelines and freight. Save templates for repeat buyers. Send as PDF via WhatsApp. Track quote status: Sent, Viewed, Negotiating, Approved.', bullets: ['Multi-line quote builder with HSN codes and GST', 'Template library for repeat buyers and standard products', 'Quote status tracking: Sent → Viewed → Negotiating → Approved'], media: { type: 'component', name: 'manufacturingOrders' } },
          { key: 'forecast', label: 'Sales Forecasting', title: 'Weighted Pipeline, Monthly Forecasts', body: 'Monthly forecast based on weighted pipeline value — each deal weighted by stage probability. Best case, committed and worst case views so sales managers plan production capacity and cash with real numbers, not gut feel.', bullets: ['Weighted pipeline value by stage probability', 'Best-case, committed and worst-case forecast views', 'Monthly forecasts by salesperson and product line'], media: { type: 'component', name: 'manufacturingDispatch' } },
          { key: 'whatsapp', label: 'WhatsApp Selling', title: 'B2B Conversations Logged on the Deal', body: 'B2B buyers prefer WhatsApp over email. NNC Digital embeds WhatsApp Business inside the deal — reply, send quotes, share product catalogs, follow up on samples. Every message logs against the opportunity so context is never lost.', bullets: ['WhatsApp Business inbox embedded in the deal record', 'Send PDF quotes and product catalogs via WhatsApp', 'Full conversation history preserved across rep handoffs'], media: { type: 'component', name: 'manufacturingBilling' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Factory Sales Teams Pick NNC',
        lead: [
          'Generic sales CRMs are built for SaaS deal cycles. Manufacturing sales is longer, more complex, with technical specs, sample dispatches and credit negotiation.',
          'NNC Digital is tuned for the manufacturing sales motion.',
        ],
        items: [
          { icon: 'pipeline', title: 'Pipeline Built for Manufacturing', body: 'Stages match how factories actually sell: Enquiry → Sample → Negotiation → PO → Production → Dispatch → Paid. Not generic SaaS funnel stages.', image: '/case-studies-images/manufacturing-hero.jpg', imageAlt: 'Manufacturing-specific sales pipeline' },
          { icon: 'rocket', title: 'Quotes That Actually Close', body: 'B2B quote builder with line items, GST, payment terms and PDF generation. Templates speed up repeat business. Status tracking shows which quotes are stalling.', image: '/img/scene-planning.jpg', imageAlt: 'B2B quote builder for manufacturers' },
          { icon: 'reports', title: 'Forecasts the Sales Manager Trusts', body: 'Weighted pipeline value by stage probability. Monthly forecasts by rep and product. Production capacity planned from real pipeline numbers, not quarterly gut-feel estimates.', image: '/img/scene-office.jpg', imageAlt: 'Sales forecasting for manufacturing' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Manufacturing Sales CRM, Frequently Asked Questions',
        lead: 'Questions sales managers ask when adopting a CRM for their factory sales team.',
        items: [
          { q: 'What is Manufacturing Sales CRM?', a: "Manufacturing Sales CRM is a sales-focused CRM built for factory and B2B manufacturing sales teams. It handles the longer sales cycles, technical quotations, sample dispatch tracking and WhatsApp B2B selling patterns that generic SaaS CRMs don't address." },
          { q: 'How is it different from Salesforce or HubSpot Sales?', a: 'Salesforce and HubSpot are built for SaaS/service deal cycles — monthly recurring revenue, short cycles, standardized pricing. Manufacturing sales is longer (3-6 months), involves samples and trials, has custom per-account pricing and runs on WhatsApp. NNC Digital is built for this different motion.' },
          { q: 'Does it work for Indian B2B manufacturers?', a: 'Yes — NNC Digital is built for Indian B2B manufacturers. HSN codes, GST, GSTIN, Indian payment terms (30/45/60 days), regional language WhatsApp templates and Razorpay UPI collection are included on the Starter plan.' },
          { q: 'Can field sales reps use NNC on mobile?', a: 'Yes. Android and iOS native apps give field reps full access to leads, quotes, WhatsApp and voice-note logging. Offline mode captures updates that sync when back online. Built for reps visiting dealers on site.' },
          { q: 'How are sales forecasts calculated?', a: 'Each deal is weighted by stage probability (Enquiry 10%, Sample 30%, Negotiating 50%, PO 80%, Production 95%). Monthly forecast is the weighted sum per rep and per product line. Best-case/committed/worst-case variants are shown for scenario planning.' },
          { q: 'How much does Manufacturing Sales CRM cost?', a: 'Starter is Rs. 3,999 per month for up to 5 users; Pro is Rs. 7,999 per month for up to 10 users. Both include visual pipeline, quote builder, WhatsApp selling and sales forecasting. Annual billing with 18% GST shown separately.' },
        ],
      },
    ],
    cta: {
      title: 'Sales CRM Built for Factory Sales Teams',
      sub: [
        "NNC Digital's Manufacturing Sales CRM gives your factory sales team the visual pipeline, quote builder, WhatsApp selling and forecasting they need — tuned for B2B manufacturing cycles, not generic SaaS deals.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 7 · Manufacturing Order Management Software — order focus
  'manufacturing-order-management-software': {
    keyword: 'manufacturing order management software',
    angle: 'Order management focus (not full CRM)',
    productName: 'NNC Manufacturing Order Management Software',
    metaTitle: 'Manufacturing Order Management Software for Factories | NNC',
    metaDescription:
      "Manufacturing Order Management Software with quote-to-dispatch tracking, GST billing and WhatsApp updates. NNC Digital for Indian factories and B2B manufacturers.",
    breadcrumb: breadcrumbFor('Manufacturing Order Management Software'),
    hero: {
      eyebrow: 'Manufacturing Order Management Software',
      title: 'Manufacturing Order Management Software for Indian Factories',
      lead: [
        "NNC Digital's Manufacturing Order Management Software tracks every order from quote to dispatch to collection. Production stage, scheduled dispatch date, pending balance and customer confirmation — all on one order record.",
        'Our Factory Order Tracking Software replaces order spreadsheets, dispatch WhatsApp threads and separate invoicing tools with one integrated workflow.',
        'Starts at Rs. 3,999 per month with a 30-day free trial.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'The Order Lifecycle, End to End',
        lead: "NNC Digital's Manufacturing Order Management Software tracks every order from quote approval to collection — production stage, dispatch logistics, GST invoicing and payment reconciliation. No handoff gaps between sales, production and billing teams.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'lifecycle', label: 'Order Lifecycle', title: 'Quote → Order → Production → Dispatch → Paid', body: 'When a quote is approved, it converts to an order with one click — no re-entry, no retyping line items. The order then flows through production tracking, dispatch logistics, GST invoicing and payment reconciliation. Every stage visible to every team.', bullets: ['One-click quote-to-order conversion with full line items', 'Production, dispatch and payment stages linked to one record', 'Full order history timeline per customer'], media: { type: 'component', name: 'manufacturingEnquiries' } },
          { key: 'production', label: 'Production Tracking', title: 'Production Stages Visible Across Teams', body: 'Each order shows its production stage: Received → In Production → QC → Ready → Dispatched. Shop floor updates sync to the sales team and the customer. No more sales reps calling production managers to ask "is this order ready?"', bullets: ['Visual production stage per order (5 default stages)', 'Shop floor updates sync to sales and customer', 'At-risk flags for orders slipping past scheduled dispatch'], media: { type: 'component', name: 'manufacturingOrders' } },
          { key: 'dispatch', label: 'Dispatch & Delivery', title: 'LR, Transporter, Delivery Logged', body: 'Dispatch records capture transporter, vehicle number, LR number, expected delivery date and attached photos. Automatic WhatsApp updates to the customer at every stage. Delivery confirmation syncs back to the order record.', bullets: ['LR number, transporter and delivery date per dispatch', 'Automatic WhatsApp updates to customer at each stage', 'Delivery confirmation with photos attached to the order'], media: { type: 'component', name: 'manufacturingDispatch' } },
          { key: 'payment', label: 'Payment Reconciliation', title: 'Invoice to Payment, Auto-Matched', body: 'GST invoice generated from the dispatched order. Payment link sent on WhatsApp via Razorpay. When payment arrives, it reconciles automatically against the invoice. Pending collections and aging reports stay accurate without manual work.', bullets: ['GST invoice auto-generated from dispatched order', 'Razorpay payment link with WhatsApp delivery', 'Automatic reconciliation and aging report'], media: { type: 'component', name: 'manufacturingBilling' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Order Management Needs Its Own Tool',
        lead: [
          'A generic CRM stops at the won deal. An order management tool that is NOT a CRM misses the sales context. Manufacturers need both in one — the full enquiry-to-collection cycle on one platform.',
          'NNC Digital combines sales CRM + order management + billing + collection in one subscription.',
        ],
        items: [
          { icon: 'pipeline', title: 'One Record, Full Lifecycle', body: 'The deal, the order, the dispatch, the invoice and the payment are all linked to one record. No searching across three tools to find a customer order status.', image: '/case-studies-images/manufacturing-hero.jpg', imageAlt: 'Full order lifecycle on one record' },
          { icon: 'rocket', title: 'No Handoff Gaps', body: 'Sales hands off to production, production hands off to dispatch, dispatch hands off to billing. NNC removes the gaps — every team sees the same record at every stage.', image: '/img/scene-planning.jpg', imageAlt: 'No handoff gaps between teams' },
          { icon: 'reports', title: 'Owner Knows the Numbers', body: 'Active orders by stage, at-risk orders, pipeline value, pending collections — all on one dashboard without exporting CSVs between tools.', image: '/img/scene-office.jpg', imageAlt: 'Owner dashboard for order health' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Manufacturing Order Management Software, Frequently Asked Questions',
        lead: 'Questions manufacturers ask when evaluating order management software for their factory.',
        items: [
          { q: 'What is Manufacturing Order Management Software?', a: 'Manufacturing Order Management Software tracks orders from quote approval through production, dispatch, invoicing and payment collection. NNC Digital combines sales CRM, order management and GST billing in one platform so manufacturers do not need three separate tools.' },
          { q: 'How is NNC different from standalone order management tools?', a: "Standalone tools track orders but not the sales context before or the collections after. NNC Digital's order management is integrated with the sales pipeline and the GST billing module — one platform, one record per order, full lifecycle visibility." },
          { q: 'Does NNC track production stages for manufacturing orders?', a: "Yes. Each order has a 5-stage production tracker: Received → In Production → QC → Ready → Dispatched. Shop floor updates sync automatically to the sales team, the customer (via WhatsApp) and the owner dashboard." },
          { q: 'Can I automate WhatsApp updates to customers at each stage?', a: 'Yes. Pre-approved WhatsApp templates fire automatically when the order moves between stages: order confirmation, production start, ready-for-dispatch, LR number shared, delivery confirmed. All customer communication without manual effort.' },
          { q: 'How does payment reconciliation work?', a: 'GST invoices are generated from dispatched orders. Razorpay payment links are sent on WhatsApp. When payment arrives, it reconciles automatically against the invoice. Aging reports stay accurate. No manual payment matching.' },
          { q: 'Does NNC integrate with Tally for accounting?', a: "Yes. Invoice data exports to Tally and Zoho Books in the format your accountant already uses. NNC handles sales-side operations and order management; your CA continues using Tally for full financial accounting." },
        ],
      },
    ],
    cta: {
      title: 'Track Every Order From Quote to Collection',
      sub: [
        "NNC Digital's Manufacturing Order Management Software gives you a single record per order — with production tracking, dispatch logistics, GST invoicing and payment reconciliation all linked together.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 8 · Manufacturing Lead Management Software — lead capture focus
  'manufacturing-lead-management-software': {
    keyword: 'manufacturing lead management software',
    angle: 'Lead capture and qualification for high-enquiry manufacturers',
    productName: 'NNC Manufacturing Lead Management Software',
    metaTitle: 'Manufacturing Lead Management Software for Factories | NNC',
    metaDescription:
      "Manufacturing Lead Management Software with multi-channel capture, auto-qualification and WhatsApp follow-up. NNC Digital's Lead CRM for Indian factories.",
    breadcrumb: breadcrumbFor('Manufacturing Lead Management Software'),
    hero: {
      eyebrow: 'Manufacturing Lead Management Software',
      title: 'Manufacturing Lead Management Software That Stops Losing Enquiries',
      lead: [
        "NNC Digital's Manufacturing Lead Management Software captures every enquiry from WhatsApp, IndiaMART, trade shows and website forms into one inbox — auto-qualified and routed to the right rep.",
        'Our Factory Lead CRM runs automated WhatsApp follow-ups so no high-intent manufacturing enquiry is lost to a slow response.',
        'Starts at Rs. 3,999 per month, 30-day free trial.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What Lead Management Looks Like for a Factory',
        lead: "NNC Digital's Manufacturing Lead Management Software stops enquiries from falling through the cracks. Capture every lead from IndiaMART, WhatsApp, trade shows and web forms, qualify them against your product match rules, route to the right rep and keep follow-up on autopilot.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'capture', label: 'Multi-Channel Capture', title: 'Every Enquiry, Every Channel, One Inbox', body: "IndiaMART, TradeIndia, Alibaba India, WhatsApp Business, trade show business cards, website forms and inbound calls all land in one unified enquiry inbox. No more 'did you see the IndiaMART enquiry from Chennai?' on morning calls.", bullets: ['IndiaMART, TradeIndia and Alibaba integration out of the box', 'WhatsApp Business API, website forms and web-to-lead', 'Trade show business card scanner (mobile app)'], media: { type: 'component', name: 'manufacturingEnquiries' } },
          { key: 'qualify', label: 'Auto-Qualification', title: 'Hot, Warm, Cold — Based on Product Match', body: "Score enquiries automatically against your rules: product category match, order size indicators, buyer location, source quality. Hot enquiries surface in the 'Call Now' queue; cold ones drop into a nurture flow. Reps stop wasting time on tyre-kickers.", bullets: ['Rule-based scoring (product match, order size, location, source)', 'Hot enquiries auto-flagged for immediate action', 'Cold enquiries drop into automated nurture sequences'], media: { type: 'component', name: 'manufacturingOrders' } },
          { key: 'route', label: 'Smart Routing', title: 'Right Enquiry to the Right Rep', body: 'Route enquiries by product category (dies / tooling / fabrication), geography (North / West / South zones), customer segment (direct / dealer) or round-robin across available reps. Field reps get mobile push alerts, inside sales reps work their queue through the day.', bullets: ['Rule-based routing by product, geography and segment', 'Round-robin assignment across available reps', 'Mobile push alerts for new high-priority enquiries'], media: { type: 'component', name: 'manufacturingDispatch' } },
          { key: 'nurture', label: 'Auto Follow-Up', title: 'Follow-Up That Does Not Need Reminders', body: 'Pre-approved WhatsApp templates handle the first, third and seventh day follow-ups automatically. Missed-call sequences trigger within minutes. Sample dispatch reminders fire at 7 days. The factory owner sleeps; the CRM keeps the conversation alive.', bullets: ['Day 1, 3 and 7 WhatsApp follow-up templates', 'Sample dispatch reminders for cold trial orders', 'Pause nurture when the lead replies, resume if they go quiet'], media: { type: 'component', name: 'manufacturingBilling' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Factories Lose Leads Without NNC',
        lead: [
          'Most manufacturing lead loss is not a sales skill problem. It is a capture, routing or follow-up problem.',
          'NNC Digital solves all three before sales skill even enters the picture.',
        ],
        items: [
          { icon: 'rocket', title: 'Nothing Slips Through Channels', body: "Every enquiry from every channel lands in the same inbox. Nothing hides in a rep's personal WhatsApp or a shared Gmail label.", image: '/case-studies-images/manufacturing-hero.jpg', imageAlt: 'Every manufacturing enquiry in one inbox' },
          { icon: 'pricing', title: 'Response Time Stays Under 5 Minutes', body: 'Mobile alerts, auto-assignment and WhatsApp auto-reply templates mean every hot enquiry gets first contact in under five minutes — the threshold where conversion rates drop sharply.', image: '/img/scene-planning.jpg', imageAlt: 'Fast enquiry response time for manufacturers' },
          { icon: 'help', title: 'Follow-Up Runs on Autopilot', body: 'Day 1, 3 and 7 WhatsApp templates fire automatically. Sample dispatch reminders too. Cold leads stay warm. The factory owner stops relying on memory and stays focused on closing.', image: '/img/scene-deal.jpg', imageAlt: 'Autopilot enquiry follow-up for manufacturers' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Manufacturing Lead Management Software, Frequently Asked Questions',
        lead: 'Questions factory owners ask when evaluating lead management software — capture, routing, follow-up and ROI.',
        items: [
          { q: 'What is Manufacturing Lead Management Software?', a: 'Manufacturing Lead Management Software captures enquiries from every channel, qualifies them against your rules, routes to the right salesperson and automates follow-up. NNC Digital does all four in one platform with WhatsApp Business built in.' },
          { q: 'Which enquiry sources does NNC capture automatically?', a: 'IndiaMART, TradeIndia, Alibaba India, WhatsApp Business API, website forms, Google Ads, Facebook Lead Ads and inbound calls (via CallerDesk/MyOperator). Trade show business cards and walk-in enquiries can be added via the NNC mobile app.' },
          { q: 'How does qualification work for manufacturing leads?', a: 'Scoring runs on rules you configure: product category match (does the enquiry match what you make?), order size indicators (bulk vs sample), buyer location (serviceable region?) and source quality. Hot leads go to the Call Now queue; cold ones drop into automated nurture.' },
          { q: 'Can NNC follow up with enquiries automatically on WhatsApp?', a: 'Yes. Pre-approved WhatsApp templates fire on day 1, 3 and 7. Sample dispatch reminders fire at 7 days. Nurture pauses automatically when the lead replies, resumes if they go quiet again.' },
          { q: 'What happens to unqualified leads?', a: "Cold enquiries drop into automated nurture sequences and surface again if they re-engage — a click, a reply or a form visit. Nothing is thrown away; the CRM keeps them warm so future buying intent doesn't require a rediscovery cost." },
          { q: 'How much does Manufacturing Lead Management cost?', a: 'Starter is Rs. 3,999 per month for up to 5 users; Pro is Rs. 7,999 per month for up to 10 users. Both include multi-channel capture, auto-routing, WhatsApp follow-up and enquiry scoring. Annual billing with 18% GST shown separately.' },
        ],
      },
    ],
    cta: {
      title: 'Stop Losing Manufacturing Leads to Slow Follow-Up',
      sub: [
        "NNC Digital's Manufacturing Lead Management Software captures every enquiry from IndiaMART, WhatsApp, trade shows and forms — routed to the right rep in seconds, with WhatsApp follow-up on day 1, 3 and 7.",
        'Start your 30-day free trial and stop losing leads to slow response.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 9 · CRM for Small Manufacturing Businesses — SMB manufacturer
  'crm-for-small-manufacturing-businesses': {
    keyword: 'crm for small manufacturing businesses',
    angle: 'SMB manufacturer — small factory owner',
    productName: 'NNC CRM for Small Manufacturing Businesses',
    metaTitle: 'CRM for Small Manufacturing Businesses in India | NNC',
    metaDescription:
      "CRM for small manufacturing businesses: 1-day setup, transparent pricing, WhatsApp B2B selling and GST billing. NNC Digital's CRM for Indian SMB manufacturers.",
    breadcrumb: breadcrumbFor('CRM for Small Manufacturing Businesses'),
    hero: {
      eyebrow: 'CRM for Small Manufacturing Businesses',
      title: 'CRM for Small Manufacturing Businesses in India',
      lead: [
        "NNC Digital's CRM for Small Manufacturing Businesses is designed for owner-operated factories and small B2B manufacturers — not enterprise plants with 500 users.",
        'Our Small Factory CRM covers enquiry capture, quotation, order tracking, dispatch and GST billing with transparent INR pricing and 1-day setup.',
        'Starts at Rs. 3,999 per month, 30-day free trial, no credit card required.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'Why Small Factories Pick NNC',
        lead: "NNC Digital's CRM for Small Manufacturing Businesses is built for owner-operated factories with 5-20 employees — not enterprise plants. 1-day setup, affordable INR pricing, WhatsApp-first workflow and a growth path that does not require a replatform.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'setup', label: 'Simple Setup', title: 'Live in One Day, No Consultant Required', body: 'Small factory owners do not have time for 3-month implementation projects. NNC Digital ships pre-configured for Indian SMB manufacturers: HSN library, GST rates and enquiry pipelines ready on day one. Owner and team start using NNC the same week.', bullets: ['Pre-configured pipelines and HSN library on day one', 'Customer and enquiry Excel imports in 30 minutes', 'Team training in a single 1-hour session'], media: { type: 'component', name: 'manufacturingEnquiries' } },
          { key: 'pricing', label: 'Affordable INR Pricing', title: 'Rs. 3,999/Month for the Whole Team', body: 'Starter plan is Rs. 3,999/month for up to 5 users with full features — cheaper than most SaaS subscriptions a small business already pays for. No enterprise commitment, no annual contract required, no per-seat escalators that break the budget.', bullets: ['Rs. 3,999/month covers the full factory team', 'Monthly billing option, no annual lock-in', 'No per-seat escalators as the team grows past 5'], media: { type: 'component', name: 'manufacturingOrders' } },
          { key: 'whatsapp', label: 'WhatsApp-First', title: 'Matches How Small Factories Actually Sell', body: 'Small manufacturers sell on WhatsApp — customers inquire, negotiate and confirm orders on WhatsApp. NNC Digital embeds WhatsApp Business API directly: shared team inbox, template library, broadcast campaigns. Customers chat; the factory tracks every conversation.', bullets: ['WhatsApp Business API included on Starter plan', 'Shared team inbox with chat assignment per rep', 'Template library for enquiry response, quote and reminders'], media: { type: 'component', name: 'manufacturingDispatch' } },
          { key: 'scale', label: 'Scales as You Grow', title: 'Same Platform When You Hire the 20th Employee', body: 'When the factory grows past 10 users, upgrade to Pro. When you add a second branch or dealer network, stay on NNC. When you need service, support or custom workflows, migrate to the full NNC CRM platform. Same subscription, same data, no migration project.', bullets: ['Starter → Pro → Full NNC on same subscription', 'Enquiries, orders and WhatsApp history carry forward', 'No CRM replacement project, no re-onboarding'], media: { type: 'component', name: 'manufacturingBilling' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Small Factories Pick NNC',
        lead: [
          'Small manufacturing businesses have different needs than enterprise plants: less complexity, more affordability, faster time-to-value.',
          'NNC Digital is built for the SMB manufacturer specifically.',
        ],
        items: [
          { icon: 'rocket', title: 'Live Same Week', body: 'Factory team is working in NNC inside the same week you signed up, not six weeks later after a consultant-led implementation project.', image: '/case-studies-images/manufacturing-hero.jpg', imageAlt: 'Small factory live on NNC in one week' },
          { icon: 'pricing', title: 'Priced for Real SMBs', body: 'The price is on the website. The GST is called out. There is no long-term contract. You know what you pay before you book the demo.', image: '/img/scene-planning.jpg', imageAlt: 'Transparent published SMB manufacturing CRM pricing' },
          { icon: 'help', title: 'Simple Enough to Use Daily', body: 'No BI dashboards, no workflow configurator, no 500-field customer forms. The owner, the sales rep and the accounts person all understand NNC in 20 minutes.', image: '/img/scene-deal.jpg', imageAlt: 'Simple SMB manufacturing CRM' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'CRM for Small Manufacturing Businesses, Frequently Asked Questions',
        lead: 'Questions small factory owners ask when evaluating CRM Software for the first time.',
        items: [
          { q: 'What is CRM Software for a small manufacturing business?', a: 'CRM Software for a small manufacturing business runs enquiry capture, quotations, orders, dispatch and GST billing for a factory with 5-20 employees. NNC Digital combines all five in one platform priced for SMB budgets.' },
          { q: 'Do small factories really need a CRM?', a: 'If your factory has more than 10 active enquiries at any point, or more than one person needs visibility into the sales pipeline, yes. Before that, a spreadsheet works. After that, a CRM pays for itself by preventing the first lost deal.' },
          { q: 'How much does NNC cost for a small factory?', a: 'Rs. 3,999 per month for up to 5 users on Starter; Rs. 7,999 per month for up to 10 users on Pro. Monthly billing available at a modest premium. Less than most SaaS subscriptions a small business already pays for.' },
          { q: "Will NNC still work when my factory grows to 20 employees?", a: 'Yes. Upgrade from Starter to Pro at 10 users. Add multi-branch and dealer network features. Migrate to the full NNC CRM platform for advanced workflows. Same subscription path, no data migration project, no CRM replacement.' },
          { q: 'What makes NNC different from US-built CRMs?', a: 'HSN library, GST compliance, WhatsApp Business API, UPI payment collection via Razorpay and support from a team based in India. These are defaults, not paid integrations. Most US-built CRMs treat them as add-ons or do not support them well.' },
          { q: 'Is there a free trial for small factories?', a: 'Yes. 30 days free, full product, no credit card required. Trial includes onboarding support and a dedicated success manager so the small factory team can evaluate NNC with actual enquiries, not a demo script.' },
        ],
      },
    ],
    cta: {
      title: 'CRM Small Factory Owners Actually Use',
      sub: [
        "NNC Digital's CRM for Small Manufacturing Businesses is live in a day, costs less than most SaaS subscriptions you already pay for and scales from 5 users to 50 on the same subscription.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 10 · Industrial CRM Software — industrial sector broad
  'industrial-crm-software': {
    keyword: 'industrial crm software',
    angle: 'Industrial sector broad — manufacturers, engineering, machinery',
    productName: 'NNC Industrial CRM Software',
    metaTitle: 'Industrial CRM Software for Manufacturers and Engineering | NNC',
    metaDescription:
      "Industrial CRM Software for manufacturers, engineering businesses and machinery sellers. NNC Digital's CRM handles B2B enquiries, orders and dispatch end-to-end.",
    breadcrumb: breadcrumbFor('Industrial CRM Software'),
    hero: {
      eyebrow: 'Industrial CRM Software',
      title: 'Industrial CRM Software for Manufacturers and Engineering Businesses',
      lead: [
        "NNC Digital's Industrial CRM Software supports manufacturers, engineering businesses, machinery sellers and industrial suppliers across India.",
        'Our Industrial B2B CRM handles long sales cycles, custom quotations, dealer networks, dispatch logistics and GST billing — in one subscription.',
        'Starts at Rs. 3,999 per month with a 30-day free trial, no credit card required.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What an Industrial CRM Handles That a Generic CRM Does Not',
        lead: "NNC Digital's Industrial CRM Software serves manufacturers, engineering businesses, machinery sellers and industrial suppliers across India. Technical quotations, project-based orders, specification documents and service AMC — all modules generic CRMs miss.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'projects', label: 'Project Qualification', title: 'Projects, Not Just Deals', body: "Industrial buyers run projects, not one-off purchases. Each project has specs, drawings, approvals, tender deadlines and multiple stakeholders. NNC Digital treats projects as first-class records with technical specs, decision-maker maps and competitive intelligence attached.", bullets: ['Projects as first-class records with multi-stakeholder maps', 'Technical specs, drawings and RFP documents attached', 'Decision-maker influence maps and buying committees'], media: { type: 'component', name: 'manufacturingEnquiries' } },
          { key: 'quotes', label: 'Technical Quotations', title: 'Engineering Quotes With Drawings and Specs', body: 'Industrial quotations are not single-page PDFs. They include technical specifications, engineering drawings, BOM line items, delivery schedules, payment terms and installation scope. NNC builds complex quotes with all of this attached and tracks revisions through the negotiation.', bullets: ['Multi-section technical quotes with specs and drawings', 'BOM line items with HSN codes, taxes and installation scope', 'Quote revision history with change tracking'], media: { type: 'component', name: 'manufacturingOrders' } },
          { key: 'orders', label: 'Project-Based Orders', title: 'Milestone-Based Delivery and Billing', body: "Industrial orders run on milestones — advance → design → production → commissioning → final payment. NNC Digital tracks each milestone with payment schedules, delivery dates and customer acceptance. Partial dispatches and milestone-based GST invoicing are handled natively.", bullets: ['Milestone-based order tracking with payment schedules', 'Partial dispatches and milestone-based GST invoicing', 'Customer acceptance tracking per milestone'], media: { type: 'component', name: 'manufacturingDispatch' } },
          { key: 'amc', label: 'Service & AMC', title: 'Post-Sale Service Without a Separate Tool', body: 'Industrial machinery and equipment need post-sale service, spare parts and AMC contracts. NNC Digital handles service tickets, AMC renewal reminders, spare-parts ordering and technician scheduling — on the same platform as sales, so customer history stays unified.', bullets: ['Service tickets linked to original equipment orders', 'AMC contract tracking with auto-renewal reminders', 'Spare-parts catalog and technician dispatch scheduling'], media: { type: 'component', name: 'manufacturingBilling' } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Industrial Businesses Pick NNC',
        lead: [
          'Industrial B2B sales cycles are longer, more technical and more multi-stakeholder than SaaS or retail sales. Generic CRMs built for monthly recurring revenue do not fit.',
          'NNC Digital is built for industrial sales motions — tenders, specifications, milestones and AMC.',
        ],
        items: [
          { icon: 'pipeline', title: 'Projects, Not Deals', body: 'Multi-stakeholder buying committees, specifications, drawings and competitive intelligence tracked per project. Decision-maker influence maps built into the opportunity.', image: '/case-studies-images/manufacturing-hero.jpg', imageAlt: 'Project-based tracking for industrial sales' },
          { icon: 'invoice', title: 'Milestone-Based Everything', body: 'Payments in installments, dispatches in batches, acceptance per milestone. Industrial orders are not single transactions and NNC treats them accordingly.', image: '/img/scene-planning.jpg', imageAlt: 'Milestone-based orders for industrial sellers' },
          { icon: 'help', title: 'Sales + Service, One Platform', body: 'AMC contracts, service tickets, spare parts and technician dispatch on the same CRM as sales. Customer history across the full equipment lifecycle stays unified.', image: '/case-studies-images/manufacturing-challenge.webp', imageAlt: 'Sales and service unified for industrial businesses' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Industrial CRM Software, Frequently Asked Questions',
        lead: 'Questions industrial manufacturers, engineering businesses and machinery sellers ask when evaluating a CRM for industrial B2B sales.',
        items: [
          { q: 'What is Industrial CRM Software?', a: "Industrial CRM Software serves manufacturers, engineering businesses, machinery sellers and industrial suppliers — handling the longer, more technical B2B sales cycles these businesses run. NNC Digital's Industrial CRM covers project qualification, technical quotations, milestone-based orders and post-sale service/AMC in one platform." },
          { q: 'How is Industrial CRM different from a sales CRM?', a: 'Industrial sales cycles involve multi-stakeholder buying committees, technical specifications, engineering drawings, tender responses and milestone-based delivery. Generic sales CRMs built for SaaS deal flow miss all of this. NNC Digital is built specifically for industrial B2B motions.' },
          { q: 'Does NNC handle technical quotations with drawings?', a: 'Yes. Multi-section quotes with technical specs, engineering drawings (PDF/CAD attachments), BOM line items, delivery schedules and installation scope. Quote revisions track through negotiations with change history preserved.' },
          { q: 'How are milestone-based industrial orders tracked?', a: 'Each order has milestones (advance → design → production → commissioning → final payment) with payment schedules, delivery dates and customer acceptance per milestone. Partial dispatches and milestone-based GST invoicing are handled natively.' },
          { q: 'Does NNC manage post-sale service and AMC for industrial equipment?', a: 'Yes. Service tickets link to original equipment orders. AMC contracts track renewal dates with auto-reminders. Spare-parts catalog with technician dispatch scheduling. All on the same platform as sales, so customer history stays unified across the equipment lifecycle.' },
          { q: 'Can field service engineers use NNC on mobile?', a: 'Yes. Android and iOS native apps give service engineers full access to tickets, equipment history, spare-parts catalog and customer sign-off. Offline mode captures updates that sync when back online — built for engineers working at customer sites without internet.' },
        ],
      },
    ],
    cta: {
      title: 'Industrial CRM for the Way Industrial Businesses Actually Sell',
      sub: [
        "NNC Digital's Industrial CRM Software handles the specifics generic CRMs miss: project qualification, technical quotations, milestone-based orders and post-sale service/AMC — all in one platform.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },
}

/* ========= Resolve 'FROM_TEMPLATE' sentinels against the first entry ===== */
// Any variant that leaves `blocks` or `cta` as the string 'FROM_TEMPLATE' will
// borrow those pieces from the manufacturing-crm-software entry so it still
// renders. Replace a variant's 'FROM_TEMPLATE' with a real array/object once
// unique copy is written for that angle.

const TEMPLATE = manufacturingPages['manufacturing-crm-software']
for (const key of Object.keys(manufacturingPages)) {
  if (key === 'manufacturing-crm-software') continue
  const v = manufacturingPages[key]
  if (v.blocks === 'FROM_TEMPLATE') v.blocks = TEMPLATE.blocks
  if (v.cta === 'FROM_TEMPLATE') v.cta = TEMPLATE.cta
}

export const manufacturingPageSlugs = Object.keys(manufacturingPages)
