// Keyword landing pages for NNC Car Studio CRM.
//
// 11-keyword plan approved 2026-12-14 (keywords #2-12 from the SEO brief;
// Primary keyword "Car Detailing Software" intentionally skipped per user
// decision, flagship /car-studio-crm/ left untouched). Secondary focus
// keyword "Car Detailing CRM Software" lives on /car-detailing-crm-software/
// and is the template page for the other 10 variants.
//
// One page per keyword. Each page is written from a DIFFERENT reader angle
// so they don't cannibalize each other in search results. The `angle` field
// on each entry is the editorial brief for that page's voice.

/* ============================== SHARED PIECES ============================ */

const heroCtas = [
  { label: 'Book a Demo', href: '#start', trial: true },
  { label: 'See Pricing', href: '/pricing', variant: 'ghost' },
]

// Same video shell the flagship /car-studio-crm/ uses. Blur overlay hides
// the recorded studio's own logo in the top-left of the dashboard.
const heroMedia = {
  type: 'video',
  src: '/videos/car-studio.mp4?v=3',
  framed: true,
  blurLogo: true,
}

// Reused across every keyword page. Matches the pricing on /car-studio-crm/.
// Keep numbers [bracketed] per the project content convention.
const SHARED_PLANS = {
  type: 'plans',
  title: 'Affordable Car Studio CRM Software Pricing for Your Business',
  lead: [
    'Choose a Car Studio CRM plan designed for single-branch detailing studios and multi-branch car care businesses.',
    'Our Car Spa Management Software offers flexible monthly and annual billing options without long-term contracts.',
  ],
  note: 'Prices are indicative, exclude 18% GST and are based on annual billing. Monthly billing is available at a premium. Final pricing is confirmed before launch.',
  plans: [
    {
      name: 'Studio',
      desc: 'For Single-Branch Detailing Studios · Manage bookings, jobs and billing from one screen.',
      price: 'Rs. 3,999',
      per: '/ month',
      priceNote: 'One Branch · Up to 8 Users · Billed Annually',
      cta: { label: 'Book a Demo', href: '#start', trial: true },
      featuresHeader: "What's Included",
      features: [
        'Customer Enquiries and WhatsApp Follow-Ups',
        'Appointment Booking with Bay Allocation',
        'Job Cards, Inventory and Spare Parts',
        'GST Invoicing and Payment Tracking',
        'Daily Dashboard with Business Overview',
        'Email and Chat Support',
      ],
    },
    {
      name: 'Chain',
      desc: 'For Multi-Branch Car Care Businesses · Scale with branch-wise reports and inter-branch visibility.',
      badge: 'Most Popular',
      highlight: true,
      price: 'Rs. 7,999',
      per: '/ month',
      priceNote: 'Up to 3 Branches · Up to 15 Users · Billed Annually',
      cta: { label: 'Book a Demo', href: '#start', trial: true },
      featuresHeader: 'Everything in Studio, plus',
      features: [
        'Multi-Branch Visibility and Transfers',
        'Branch-Wise Petty Cash and Expense Reports',
        'Staff Attendance and Shift Management',
        'Advanced Inventory Across Branches',
        'Custom Reports with Spreadsheet Export',
        'Priority Support and Onboarding',
      ],
    },
  ],
}

const SHARED_GET_STARTED = {
  type: 'cards',
  title: 'Three Simple Ways to Get Started with Car Studio CRM',
  lead: [
    "Explore NNC Digital's Car Studio CRM through a personalized walkthrough, expert consultation or recorded product demonstration.",
    'Discover how our Car Detailing Management Software supports bookings, job cards, billing and multi-branch operations.',
  ],
  items: [
    { icon: 'rocket', title: 'Book a Demo', body: 'Schedule a 30-minute walkthrough of our Car Studio CRM using your detailing workflow.', href: '#start' },
    { icon: 'phone', title: 'Talk to an Expert', body: 'Discuss your studio or chain and find the right plan for bookings, job cards and branch operations.', href: '/company/contact' },
    { icon: 'help', title: 'Watch a Demo', body: 'Explore our Car Detailing CRM features: enquiries, appointments, job cards, billing and dashboards.', href: '#demo' },
  ],
}

const SHARED_UPGRADE_SPLIT = {
  type: 'split',
  kicker: 'GROWING INTO A CAR CARE CHAIN?',
  title: 'Scale Your Car Studio CRM Across Every Branch',
  body: "Expand your Car Studio CRM across multiple branches, add staff attendance, inter-branch inventory and chain-wide reporting as you grow. NNC Digital's Car Detailing Business Management Software keeps every customer record and job history across the upgrade.",
  bullets: [
    'Carry bookings, customers, vehicles and job history forward',
    'Add multi-branch reporting, inter-branch transfers and petty cash',
    'Keep existing team logins, permissions and workflows',
    'Upgrade on the same subscription without re-onboarding',
  ],
  media: { type: 'image', src: '/showcase.jpg', alt: 'Multi-branch Car Studio CRM across car care chain locations' },
  flip: true,
}

const breadcrumbFor = (label) => [
  { label: 'Home', href: '/' },
  { label: 'Products' },
  { label },
]

/* ============================== PAGES ==================================== */

export const carStudioPages = {
  // ------------------------------------------------------------------------
  // 1 · SECONDARY FOCUS KEYWORD · Car Detailing CRM Software (Very High)
  //     Reader: car care business owner evaluating a CRM for detailing
  //     operations. Content emphasizes customer tracking + job workflow,
  //     the two capabilities a "CRM" buyer specifically wants.
  // ------------------------------------------------------------------------
  'car-detailing-crm-software': {
    keyword: 'car detailing crm software',
    angle: 'Detailing studio owner evaluating a CRM — customer + job workflow',
    productName: 'NNC Car Detailing CRM Software',
    metaTitle: 'Car Detailing CRM Software for Studios & Chains | NNC',
    metaDescription:
      "Manage customers, bookings, vehicles, job cards and billing with NNC Digital's Car Detailing CRM Software. Built for Indian detailing studios and multi-branch car care chains.",
    breadcrumb: breadcrumbFor('Car Detailing CRM Software'),

    hero: {
      eyebrow: 'Car Detailing CRM Software',
      title: 'Car Detailing CRM Software for Studios and Chains',
      lead: [
        "NNC Digital's Car Detailing CRM Software tracks every customer, vehicle, booking and job from first enquiry to final delivery. One platform for enquiries, appointments, job cards and billing.",
        'Our Car Detailing CRM combines customer history, vehicle records, WhatsApp follow-ups and multi-branch job workflows so your studio runs the same way every day.',
        'Built for Indian detailing businesses from single-branch studios to multi-city car care chains, with transparent INR pricing and 1-day setup.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },

    blocks: [
      SHARED_PLANS,

      // ------------------------------------------------------------------
      // FeatureTabs — the four capabilities a Detailing CRM buyer asks for:
      // customer records, job card workflow, inventory and billing.
      // ------------------------------------------------------------------
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What a Car Detailing CRM Actually Does',
        lead: "A closer look inside NNC Digital's Car Detailing CRM Software. Each module answers one of the four questions a detailing studio owner asks: who are my customers, what work is in the bay, what stock is low and what has been billed.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          {
            key: 'customers',
            label: 'Customer Records',
            title: 'Every Customer, Every Vehicle, One Record',
            body: "NNC Digital's Car Detailing CRM keeps a single record per customer with every vehicle they own, every service history, every WhatsApp conversation and every quote shared. The next visit opens on the same record.",
            bullets: [
              'Customer profile with phone, email, WhatsApp, address',
              'Multiple vehicles per customer with service history per vehicle',
              'WhatsApp thread, quotes and invoices linked to the customer',
            ],
            media: { src: '/img/product/cs-enquiries.mp4', alt: 'Customer record with vehicles and service history', blurLogo: true },
          },
          {
            key: 'jobs',
            label: 'Job Cards',
            title: 'Job Cards for Every Bay',
            body: "Each booking becomes a job card with assigned bay, assigned detailer, scheduled services, parts used and photos. The job card is the single record every team member updates, so nothing gets missed between morning and delivery.",
            bullets: [
              'Job card per booking with bay, detailer and service list',
              'Add parts and consumables as the job progresses',
              'Before and after photos attached to the job card',
            ],
            media: { src: '/img/product/cs-quotes.mp4', alt: 'Job card for an active detailing bay', blurLogo: true },
          },
          {
            key: 'inventory',
            label: 'Inventory',
            title: 'Spare Parts and Consumables Tracked Live',
            body: "Chemicals, polishes, ceramic coatings, films, pads and spare parts: every item that leaves the shelf gets deducted from inventory and added to the job card. Low-stock alerts fire before you run out.",
            bullets: [
              'Live stock levels per item, per branch',
              'Automatic deduction on job card completion',
              'Low-stock alerts and reorder suggestions',
            ],
            media: { src: '/img/product/cs-appointments.mp4', alt: 'Live inventory of detailing consumables and parts', blurLogo: true },
          },
          {
            key: 'billing',
            label: 'Billing',
            title: 'GST Invoices from the Job Card',
            body: "When the car is ready for delivery, generate the GST-compliant invoice from the job card in one click. Parts, labour, taxes and payment method attach to the invoice automatically.",
            bullets: [
              'One-click GST invoice from the completed job card',
              'CGST/SGST/IGST split by branch state',
              'WhatsApp share of invoice and payment link in one tap',
            ],
            media: { src: '/img/product/cs-jobcards.mp4', alt: 'GST invoice generated from a completed job card', blurLogo: true },
          },
        ],
      },

      // ------------------------------------------------------------------
      // FeatureGrid — three buyer concerns for a detailing CRM
      // ------------------------------------------------------------------
      {
        type: 'featureGrid',
        flat: true,
        title: 'Why Detailing Studios Choose NNC Car Detailing CRM',
        lead: [
          'The three capabilities every detailing studio owner compares in a CRM: customer visibility, job workflow and billing accuracy.',
          'NNC Digital delivers all three on one platform, with the same workflow across every branch.',
        ],
        items: [
          {
            icon: 'users',
            title: 'Customer Visibility',
            body: 'One record per customer, every vehicle tracked, every WhatsApp conversation logged. Walk-ins become repeat visits because nothing gets lost.',
            image: '/img/scene-office.jpg',
            imageAlt: 'Customer record with vehicle service history',
          },
          {
            icon: 'pipeline',
            title: 'Bay-to-Delivery Workflow',
            body: 'Every booking becomes a job card. Bay assignment, parts used, photos attached. The team knows what is next without a whiteboard.',
            image: '/img/scene-deal.jpg',
            imageAlt: 'Job card workflow from bay allocation to delivery',
          },
          {
            icon: 'pricing',
            title: 'GST Invoices in One Click',
            body: 'From completed job card to GST-compliant invoice in one tap. Parts, labour, taxes computed automatically. WhatsApp the invoice and payment link.',
            image: '/img/scene-planning.jpg',
            imageAlt: 'One-click GST invoicing from a Car Detailing CRM',
          },
        ],
      },

      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,

      // ------------------------------------------------------------------
      // FAQ — questions a detailing studio owner asks before adopting a CRM
      // ------------------------------------------------------------------
      {
        type: 'faq',
        title: 'Car Detailing CRM Software — Frequently Asked Questions',
        lead: "Questions detailing studio owners ask before choosing NNC Digital's Car Detailing CRM. Covering customer records, job workflow, inventory, billing and multi-branch operations.",
        items: [
          {
            q: 'What is Car Detailing CRM Software?',
            a: "Car Detailing CRM Software manages customers, vehicles, bookings, job cards, inventory and billing for car detailing studios. NNC Digital's Car Detailing CRM gives studio owners one platform for the full workflow from enquiry to invoice, with the same view across every branch.",
          },
          {
            q: 'How is NNC Car Detailing CRM different from a generic CRM?',
            a: "Generic CRMs are built around leads and deals. NNC Car Detailing CRM is built around vehicles, bays and job cards: the specifics of a detailing studio. Customer records track multiple vehicles per customer, job cards track parts and consumables, and invoicing pulls in GST-ready line items automatically.",
          },
          {
            q: 'Can NNC Car Detailing CRM handle multiple branches?',
            a: "Yes. The Chain plan supports up to 3 branches with branch-wise reports, inter-branch inventory transfers, consolidated petty cash and multi-branch customer visibility. Larger chains are handled with custom enterprise plans.",
          },
          {
            q: 'Does NNC generate GST invoices for detailing jobs?',
            a: "Yes. Every completed job card generates a GST-compliant invoice in one click, with CGST/SGST/IGST split automatically by branch state. HSN codes, GSTIN and parts line items attach to the invoice. GSTR-1-ready JSON export is included on both plans.",
          },
          {
            q: 'Can I track parts and consumable inventory?',
            a: "Yes. Chemicals, polishes, ceramic coatings, films, pads and spare parts are tracked per branch with live stock levels. Items consumed on a job card deduct from inventory automatically. Low-stock alerts fire before you run out.",
          },
          {
            q: 'How long does it take to set up NNC Car Detailing CRM?',
            a: "Most studios go live in a single day. Our onboarding covers customer CSV import, bay configuration, service catalog setup, inventory load and team training in one guided session. Single-branch studios typically finish setup in one working day.",
          },
        ],
      },
    ],

    cta: {
      title: 'Try Car Detailing CRM Software Free for 30 Days',
      sub: [
        "NNC Digital's Car Detailing CRM Software tracks every customer, vehicle, booking and job from first enquiry to final delivery.",
        'Start your 30-day free trial. No credit card, no long contract, no setup fee.',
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

  // 2 · Car Detailing Management Software — operations manager angle
  'car-detailing-management-software': {
    keyword: 'car detailing management software',
    angle: 'Operations-focused — bays, staff, inventory, branch operations',
    productName: 'NNC Car Detailing Management Software',
    metaTitle: 'Car Detailing Management Software for Studios | NNC',
    metaDescription:
      "Manage bays, staff, inventory and branches with NNC Digital's Car Detailing Management Software. Built for Indian detailing studios running daily operations.",
    breadcrumb: breadcrumbFor('Car Detailing Management Software'),
    hero: {
      eyebrow: 'Car Detailing Management Software',
      title: 'Car Detailing Management Software for Daily Operations',
      lead: [
        "NNC Digital's Car Detailing Management Software runs the operational side of a detailing studio: bay scheduling, staff allocation, inventory tracking and branch-wise reporting.",
        'Our Detailing Studio Management Software keeps the morning standup, the afternoon bay plan and the end-of-day report running from one dashboard.',
        'Built for Indian detailing studios that need less chaos and more throughput, every day.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What NNC Manages in Your Detailing Studio',
        lead: "NNC Digital's Car Detailing Management Software runs the four moving parts of a studio's day: bays, staff, service catalog and live operations. One screen for the morning plan, the afternoon progress and the end-of-day close.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'bays', label: 'Bay Scheduling', title: 'Every Bay, Every Slot, One Calendar', body: 'Visual bay calendar shows every slot across every bay for the day. Drag-and-drop bookings between bays. Prevent double-booking. See the day fill up in real time as new enquiries convert to appointments.', bullets: ['Visual multi-bay calendar with drag-and-drop', 'Hard block on double-booking a bay slot', 'Live fill indicator for the day, week and month'], media: { src: '/img/product/cs-enquiries.mp4', alt: 'Visual bay schedule across multiple detailing bays', blurLogo: true } },
          { key: 'staff', label: 'Staff Shifts', title: 'Staff Shifts, Attendance and Productivity', body: 'Every detailer has a shift, a bay assignment and a daily task list. Attendance logs in automatically from the mobile app with location. Managers see productivity per detailer per day without asking.', bullets: ['Daily shifts with bay and task assignments', 'Mobile attendance check-in with location', 'Productivity reports: jobs completed per detailer per day'], media: { src: '/img/product/cs-quotes.mp4', alt: 'Detailer shift schedule and productivity dashboard', blurLogo: true } },
          { key: 'catalog', label: 'Service Catalog', title: 'Services, Times and Consumables, All Priced', body: 'Define every service you offer with duration, price, consumables used and skill required. New bookings pull the service details automatically; new staff onboard against the same catalog.', bullets: ['Service catalog with duration, price and consumables', 'Skill-level tags route jobs to the right detailer', 'Catalog editable per branch for local pricing'], media: { src: '/img/product/cs-appointments.mp4', alt: 'Service catalog with duration and consumables', blurLogo: true } },
          { key: 'live', label: 'Live Operations', title: 'Live Operations Dashboard', body: 'One screen shows every job in progress, every bay occupied, every detailer at work. Managers walk the floor with the dashboard on a tablet. End-of-day close happens in two clicks.', bullets: ['Live dashboard with every bay and every active job', 'Tablet-friendly view for floor walks', 'One-click end-of-day close with revenue, jobs, expenses'], media: { src: '/img/product/cs-jobcards.mp4', alt: 'Live operations dashboard for a detailing studio', blurLogo: true } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Studios Run Smoother on NNC',
        lead: [
          'The three failure modes of a busy detailing studio: no morning plan, chaos mid-afternoon, loose numbers at close.',
          'NNC Digital addresses each one with bay planning, live operations and automatic close reports on one platform.',
        ],
        items: [
          { icon: 'rocket', title: 'Morning Starts With a Plan', body: 'Every bay allocated, every detailer assigned, every expected delivery timed. The morning standup runs on the calendar, not a whiteboard.', image: '/Car-studio/Card1-sm.webp', imageAlt: 'Morning bay plan for a detailing studio' },
          { icon: 'pipeline', title: 'Every Bay Visible', body: 'Live dashboard shows every bay, every active job, every detailer status. Managers walk the floor with a tablet, not a clipboard.', image: '/Car-studio/card2-sm.webp', imageAlt: 'Live bay status across every workstation' },
          { icon: 'reports', title: 'Day Ends With Clean Numbers', body: 'One-click end-of-day close consolidates revenue, jobs completed, parts consumed, petty cash and expenses. No Excel reconciliation at night.', image: '/Car-studio/card3-sm.webp', imageAlt: 'End-of-day close with revenue and expense totals' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Car Detailing Management Software, Frequently Asked Questions',
        lead: 'Questions operations managers ask before adopting Car Detailing Management Software. How bays, staff and daily workflow are handled.',
        items: [
          { q: 'What is Car Detailing Management Software?', a: "Car Detailing Management Software runs the operations side of a detailing studio: bay scheduling, staff shifts, service catalog, inventory, live dashboards and end-of-day reporting. NNC Digital combines all of these on one platform for daily use by studio managers." },
          { q: 'How does bay allocation work in NNC?', a: 'The visual bay calendar shows every bay and every slot for the day. Managers drag and drop bookings between bays. The system blocks double-booking and shows how full the day is in real time. New enquiries convert to bookings in the same view.' },
          { q: 'Can I track staff productivity and attendance?', a: 'Yes. Each detailer has a daily shift and task list. Attendance logs in from the mobile app with location. Productivity reports show jobs completed per detailer per day, average job time, and skill-level outcomes over time.' },
          { q: 'Does NNC support multi-bay planning?', a: "Yes. The bay calendar handles any number of bays. Each bay has its own pipeline of bookings. Managers can mark bays out-of-service for maintenance, and the system reroutes new bookings to available bays automatically." },
          { q: 'Can I customize services and pricing?', a: 'Yes. The service catalog is editable: add services, set duration, price and consumables, tag required skill level. Catalog can differ per branch for local pricing. New bookings pull the service details automatically.' },
          { q: 'How does Car Detailing Management Software reduce paperwork?', a: 'The whiteboard, the appointment book, the paper job card, the tally sheet and the Excel end-of-day are replaced with one dashboard. Managers stop writing the same number twice and spend their time on the floor instead.' },
        ],
      },
    ],
    cta: {
      title: 'Run Your Detailing Studio on NNC',
      sub: [
        "NNC Digital's Car Detailing Management Software runs bay scheduling, staff shifts, service catalog and live operations on one platform.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 3 · Car Detailing Software in India — India-first angle
  'car-detailing-software-in-india': {
    keyword: 'car detailing software in india',
    angle: 'India-first — GST, INR, WhatsApp, local support',
    productName: 'NNC Car Detailing Software in India',
    metaTitle: 'Car Detailing Software in India — Built for Indian Studios | NNC',
    metaDescription:
      "Car Detailing Software built for Indian studios: GST invoicing, INR pricing, WhatsApp Business bookings and multi-branch chain support. 1-day setup, India-based team.",
    breadcrumb: breadcrumbFor('Car Detailing Software in India'),
    hero: {
      eyebrow: 'Car Detailing Software in India',
      title: 'Car Detailing Software Built for Indian Studios',
      lead: [
        "NNC Digital's Car Detailing Software is built for Indian detailing studios: GST invoicing with CGST/SGST/IGST split, INR pricing, WhatsApp Business bookings and support from a team in India.",
        'Our India Car Detailing CRM handles regional preferences from WhatsApp first communication to state-wise tax to multi-city chain operations.',
        'Trusted by detailing studios and car care chains across Bengaluru, Mumbai, Hyderabad and beyond.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What Makes a Detailing Software India-Ready',
        lead: "NNC Digital's Car Detailing Software in India is built around the four things Indian detailing studios need day-to-day: GST invoicing, WhatsApp Business bookings, Indian payment integration and support from a team in India.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'gst', label: 'GST Invoicing', title: 'GST-Ready Invoicing Built In', body: "Every completed job card generates a GST-compliant invoice in one click. CGST/SGST/IGST split by branch state automatically, HSN codes attached, GSTIN on every bill. GSTR-1-ready JSON export for your CA.", bullets: ['GST-compliant invoice from every completed job card', 'CGST/SGST/IGST split by branch state', 'GSTR-1-ready JSON export on every plan'], media: { src: '/img/product/cs-enquiries.mp4', alt: 'GST-compliant invoice from a detailing job card', blurLogo: true } },
          { key: 'whatsapp', label: 'WhatsApp Bookings', title: 'Bookings From WhatsApp Business API', body: "Indian customers book detailing on WhatsApp, not web forms. NNC connects to WhatsApp Business API directly so a chat message becomes a booking, a booking becomes a bay slot, and the customer gets a WhatsApp confirmation and reminder.", bullets: ['Direct WhatsApp Business API connection, no reseller', 'Chat-to-booking flow with approved templates', 'Automatic WhatsApp confirmation and night-before reminder'], media: { src: '/img/product/cs-quotes.mp4', alt: 'WhatsApp booking flow for a detailing studio', blurLogo: true } },
          { key: 'payments', label: 'Indian Payments', title: 'UPI, Razorpay and Payment Links', body: "Share payment links on WhatsApp from the invoice. Customers pay via UPI, net banking or card. Payment status syncs back to the invoice so your branch cash register stays clean.", bullets: ['UPI, net banking and card payments via Razorpay', 'Payment links sent on WhatsApp from the invoice', 'Automatic reconciliation to the invoice when paid'], media: { src: '/img/product/cs-appointments.mp4', alt: 'Payment link sent on WhatsApp from a detailing invoice', blurLogo: true } },
          { key: 'support', label: 'India Support', title: 'Onboarding and Support From a Team in India', body: "Our teams in Bengaluru, Mumbai, Mysuru and Hyderabad handle onboarding, training and day-to-day support. Monday to Saturday, 10am to 7pm IST. No overseas ticket queues.", bullets: ['Teams in Bengaluru, Mumbai, Mysuru and Hyderabad', 'Phone, chat and email support in IST business hours', 'Dedicated onboarding success manager for every studio'], media: { src: '/img/product/cs-jobcards.mp4', alt: 'NNC Digital support team based in India', blurLogo: true } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Why Indian Studios Choose NNC Car Detailing Software',
        lead: [
          'Three things every Indian detailing studio owner asks about: tax, WhatsApp and support. NNC Digital is built around all three.',
          'Our India Car Detailing Software is designed for how Indian detailing businesses actually run, not an overseas tool with a currency switch.',
        ],
        items: [
          { icon: 'pricing', title: 'GST-Ready, INR-Native', body: 'Every invoice splits CGST/SGST/IGST automatically. HSN codes attached. INR pricing with 18% GST shown separately. GSTR-1 export included.', image: '/Car-studio/Card1-sm.webp', imageAlt: 'GST-compliant Indian detailing invoice' },
          { icon: 'whatsapp', title: 'WhatsApp Business API, Native', body: 'Direct connection to WhatsApp Business API, not a reseller. Approved templates for bookings, reminders and invoices. Chat-to-booking flow for Indian customers.', image: '/Car-studio/card2-sm.webp', imageAlt: 'WhatsApp Business integration for Indian detailing studios' },
          { icon: 'help', title: 'Support Team in India', body: 'Onboarding and daily support from a team in Bengaluru, Mumbai, Mysuru and Hyderabad. Monday to Saturday, IST hours. No night-shift waits.', image: '/Car-studio/card3-sm.webp', imageAlt: 'NNC Digital India-based support team' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Car Detailing Software in India, Frequently Asked Questions',
        lead: 'Questions Indian detailing studios ask before adopting Car Detailing Software. GST, WhatsApp, payments, data hosting and support.',
        items: [
          { q: 'Is NNC Car Detailing Software GST-compliant?', a: "Yes. Every completed job card generates a GST-compliant invoice with CGST/SGST/IGST split automatically by branch state. HSN codes and GSTIN appear on every bill. GSTR-1-ready JSON export is available for your CA on every plan." },
          { q: 'Does NNC support WhatsApp Business bookings for detailing?', a: 'Yes. NNC connects directly to WhatsApp Business API, not through a reseller. Customers can book detailing via chat, and all template messages (confirmations, reminders, follow-ups) are pre-approved per WhatsApp Business policy.' },
          { q: 'Which payment gateways does NNC Car Detailing Software work with?', a: 'NNC integrates with Razorpay for UPI, net banking, cards and payment links. Share payment links on WhatsApp from the invoice. When the customer pays, the invoice status updates automatically without manual reconciliation.' },
          { q: 'Where is my detailing studio data hosted?', a: "Your NNC Car Detailing Software data is hosted on servers inside India by default, with daily backups retained for 30 days. You own your data: one-click CSV and Excel export is available any time from the admin panel." },
          { q: 'Is NNC Digital support based in India?', a: 'Yes. Our teams are based in Bengaluru, Mumbai, Mysuru and Hyderabad. Phone, chat and email support are available Monday to Saturday, 10am to 7pm IST, with onboarding from a dedicated India-based success manager.' },
          { q: 'How is NNC pricing shown — in USD or INR?', a: 'All pricing is shown in INR with 18% GST displayed separately. Studio plan starts at Rs. 3,999 per month; Chain plan at Rs. 7,999 per month. NNC invoices in INR, accepts INR payments and supports annual or monthly billing. No USD conversion or cross-border payment fees.' },
        ],
      },
    ],
    cta: {
      title: 'Choose Car Detailing Software Built for India',
      sub: [
        "NNC Digital's Car Detailing Software is built for Indian studios: GST invoicing, WhatsApp Business bookings, Razorpay payments and support from a team in India.",
        'Start your 30-day free trial — INR pricing, no credit card, no USD conversion.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 4 · Automotive CRM Software — broader automotive angle
  'automotive-crm-software': {
    keyword: 'automotive crm software',
    angle: 'Automotive broader angle — service centers, workshops, detailing',
    productName: 'NNC Automotive CRM Software',
    metaTitle: 'Automotive CRM Software for Car Service Businesses | NNC',
    metaDescription:
      "Manage customer vehicles, services, bookings and billing with NNC Digital's Automotive CRM Software. Built for car detailing studios, car spas and car care businesses in India.",
    breadcrumb: breadcrumbFor('Automotive CRM Software'),
    hero: {
      eyebrow: 'Automotive CRM Software',
      title: 'Automotive CRM Software for Car Care Businesses',
      lead: [
        "NNC Digital's Automotive CRM Software tracks every customer, every vehicle and every service in one platform. Designed for car detailing studios, car spas and car care businesses.",
        'Our Automotive CRM combines customer history, vehicle records, WhatsApp bookings and GST billing so your car care business runs the same way every day.',
        'Built for Indian automotive service businesses from single-location studios to multi-branch chains.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: "What NNC's Automotive CRM Handles",
        lead: "NNC Digital's Automotive CRM Software is vehicle-first, not lead-first. Customer records, vehicles owned, services received and invoices paid live on the same thread, across detailing, car spa, quick service and multi-branch operations.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'vehicles', label: 'Vehicle Records', title: 'Every Vehicle, Every Owner, Every Service', body: 'A customer can own three cars. Each car has its own make, model, registration, service history and reminders. NNC tracks the full timeline per vehicle, so a customer bringing in Car 2 after a year on Car 1 is still a known record.', bullets: ['Multiple vehicles per customer with full service timeline', 'Registration, make, model, year and odometer tracked', 'Service reminders by time, odometer or coating life'], media: { src: '/img/product/cs-enquiries.mp4', alt: 'Vehicle record showing a service timeline', blurLogo: true } },
          { key: 'services', label: 'Multi-Service Operations', title: 'Handles Detailing, Spa, Quick Service and More', body: 'Your business may offer detailing, car wash, ceramic coating, PPF, polishing and quick service all under one roof. NNC handles each service type with its own duration, pricing, consumables and skill requirement. Cross-service bookings sit on one calendar.', bullets: ['Service catalog supports every car care offering', 'Per-service duration, price and consumables defined once', 'Cross-service bookings sit on one unified calendar'], media: { src: '/img/product/cs-quotes.mp4', alt: 'Service catalog for a mixed-service car care business', blurLogo: true } },
          { key: 'workflow', label: 'Workshop Workflow', title: 'Bay to Job to Invoice, One Thread', body: "A booking becomes a bay slot. The slot becomes a job card. The job card tracks parts, labour and photos. On completion, the GST invoice generates in one click. The customer gets the invoice and payment link on WhatsApp.", bullets: ['Booking → bay allocation → job card → invoice flow', 'Live job progress visible to managers on the floor', 'One-click GST invoice from completed job card'], media: { src: '/img/product/cs-appointments.mp4', alt: 'Workshop flow from booking through invoice', blurLogo: true } },
          { key: 'branches', label: 'Branch Reporting', title: 'Per-Branch Performance, All in One View', body: 'For multi-location businesses, each branch has its own bays, staff, service catalog and petty cash, but the owner sees consolidated revenue, jobs, bay utilization and staff productivity across branches on one dashboard.', bullets: ['Per-branch bays, staff and petty cash', 'Consolidated owner view across all branches', 'Branch-level benchmarks and league table'], media: { src: '/img/product/cs-jobcards.mp4', alt: 'Multi-branch reporting dashboard', blurLogo: true } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Car Care Businesses Choose NNC',
        lead: [
          'The three capabilities every car care business needs in a CRM: vehicle-level tracking, mixed-service support and multi-branch coordination.',
          "NNC Digital's Automotive CRM delivers all three on one platform, built for Indian car care operations from day one.",
        ],
        items: [
          { icon: 'users', title: 'Built for Vehicle-Centric Businesses', body: 'Customer owns the account; vehicles own the services. The right framing for detailing, spa and service businesses where the car is what gets worked on.', image: '/Car-studio/Card1-sm.webp', imageAlt: 'Vehicle-centric customer record in an automotive CRM' },
          { icon: 'pipeline', title: 'Handles Mixed Service Models', body: 'Detailing in one bay, quick service in another, car wash on the driveway. NNC supports multiple service types on one calendar with one invoice flow.', image: '/Car-studio/card2-sm.webp', imageAlt: 'Mixed-service calendar for an automotive business' },
          { icon: 'rocket', title: 'Scales Across Branches', body: 'Single location today, three branches next year. Per-branch bays and staff, consolidated owner reporting, no migration needed when you expand.', image: '/Car-studio/card3-sm.webp', imageAlt: 'Multi-branch scaling for an automotive CRM' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Automotive CRM Software, Frequently Asked Questions',
        lead: 'Questions car care business owners ask before adopting an Automotive CRM. What it tracks, what businesses it fits and how it handles multi-branch operations.',
        items: [
          { q: 'What is Automotive CRM Software?', a: "Automotive CRM Software manages customers, vehicles, services and operations for car care businesses. NNC Digital's Automotive CRM tracks every customer, every vehicle they own, every service received and every invoice paid on one platform, across detailing, car spa, quick service and multi-branch operations." },
          { q: 'What car businesses does NNC Automotive CRM work for?', a: "NNC Digital's Automotive CRM is designed for detailing studios, car spas, quick-service shops, car wash centers, ceramic coating specialists, PPF installers and mixed-service car care businesses. The same platform scales from single-location studios to multi-branch chains." },
          { q: 'Can I handle detailing AND service AND car wash on the same platform?', a: "Yes. The service catalog supports any mix of car care offerings with per-service duration, pricing, consumables and skill requirements. A customer who comes in for a quick wash this month and full detailing next month stays on the same vehicle record." },
          { q: 'How does vehicle tracking work in Automotive CRM?', a: 'Each customer can own multiple vehicles. Each vehicle has make, model, registration, year and odometer, with its own service timeline. Reminders fire by time (next service due), odometer (next service at X km) or product life (coating expiry).' },
          { q: 'Does NNC Automotive CRM work for multi-branch chains?', a: "Yes. The Chain plan supports up to 3 branches with branch-wise bays, staff, petty cash and service catalogs. Owners see consolidated revenue, jobs, bay utilization and staff productivity across branches on one dashboard. Larger chains are handled with custom enterprise plans." },
          { q: 'How is Automotive CRM different from a generic CRM?', a: "Generic CRMs are built around leads and deals, with customers as the primary object. Automotive CRM is built around vehicles, with multi-vehicle customers, service histories per vehicle, bay-based workflows and invoice-per-job patterns that fit car care operations natively." },
        ],
      },
    ],
    cta: {
      title: 'The Automotive CRM for Indian Car Care',
      sub: [
        "NNC Digital's Automotive CRM Software is built for the way Indian car care businesses actually work: vehicles over leads, bays over pipelines, invoices over deals.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 5 · Car Studio Management Software — studio-specific operations
  'car-studio-management-software': {
    keyword: 'car studio management software',
    angle: 'Studio owner — manage THE studio: bays, bookings, staff, billing',
    productName: 'NNC Car Studio Management Software',
    metaTitle: 'Car Studio Management Software for Detailing Centers | NNC',
    metaDescription:
      "Run your car studio on one platform. NNC Digital's Car Studio Management Software covers bookings, bays, staff, inventory, GST billing and daily reports.",
    breadcrumb: breadcrumbFor('Car Studio Management Software'),
    hero: {
      eyebrow: 'Car Studio Management Software',
      title: 'Car Studio Management Software for Detailing Centers',
      lead: [
        "NNC Digital's Car Studio Management Software runs your detailing center on one platform: customer enquiries, appointment bookings, bay allocation, staff shifts, inventory and GST billing.",
        'Our Detailing Center Management Software replaces the whiteboard, the appointment book, the paper job card and the Excel billing sheet with one live dashboard.',
        'Built for Indian detailing studios that are ready to run the business, not fight the paperwork.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What NNC Runs in Your Car Studio',
        lead: "NNC Digital's Car Studio Management Software replaces the whiteboard, the booking register, the paper job card and the end-of-day tally with one screen. Bookings, bays, jobs, invoices and daily close, all in one place.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'bookings', label: 'Bookings & Walk-Ins', title: 'Captures Every Booking, Every Walk-In', body: 'Bookings arrive from WhatsApp, calls, Google Maps enquiries and the Instagram DM. Walk-ins get entered at the counter in under a minute. Every booking has a customer, a vehicle, a service, a time and a bay.', bullets: ['Bookings auto-captured from WhatsApp and web', 'Counter walk-in entry in under a minute', 'Every booking carries customer + vehicle + service + bay'], media: { src: '/img/product/cs-enquiries.mp4', alt: 'Booking and walk-in entry for a car studio', blurLogo: true } },
          { key: 'bays', label: 'Bay Allocation', title: 'Every Booking Lands in a Bay', body: 'The visual bay calendar shows which bay is free when. Drag the booking into a bay, pick the detailer, done. The system blocks double-booking and shows how full tomorrow is.', bullets: ['Drag-and-drop bay allocation on a visual calendar', 'Hard block on double-booking a bay slot', 'Live preview of tomorrow\'s fill and the week ahead'], media: { src: '/img/product/cs-quotes.mp4', alt: 'Visual bay allocation calendar for a car studio', blurLogo: true } },
          { key: 'jobs', label: 'Job Cards & Progress', title: 'Live Job Cards for Every Active Bay', body: "Each bay has a live job card: services scheduled, parts added, photos taken, time elapsed. Detailers update the card from their mobile. The manager walks the floor with a tablet and sees every bay in one view.", bullets: ['Live job cards updated from the detailer mobile app', 'Before/after photos attached to the job card', 'Tablet-friendly bay overview for floor walks'], media: { src: '/img/product/cs-appointments.mp4', alt: 'Live job cards across multiple active bays', blurLogo: true } },
          { key: 'close', label: 'Daily Close with GST', title: 'End of Day in One Click', body: "At close, one tap generates the day's revenue report, the GST invoice list, the petty cash summary, the parts consumed and the staff productivity rollup. No Excel tally. No math at night.", bullets: ['One-click end-of-day report across revenue, jobs and cash', 'GST invoices consolidated for the day\'s filings', 'Owner summary delivered to WhatsApp or email'], media: { src: '/img/product/cs-jobcards.mp4', alt: 'End-of-day close report for a car studio', blurLogo: true } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Studio Owners Choose NNC',
        lead: [
          "The three jobs a single-location studio needs software to do: capture every booking, organize every bay, close the books cleanly.",
          'NNC Digital delivers all three on one platform, without needing an IT team or a six-week implementation.',
        ],
        items: [
          { icon: 'rocket', title: 'One Screen, Full Studio', body: 'Bookings, bays, job cards, invoices, petty cash and dashboards on one login. No more switching between apps during the day.', image: '/Car-studio/Card1-sm.webp', imageAlt: 'One-screen studio management dashboard' },
          { icon: 'pipeline', title: 'No More Whiteboard', body: 'The visual bay calendar replaces the whiteboard. Drag bookings between bays. See tomorrow at a glance. The morning standup runs from the calendar.', image: '/Car-studio/card2-sm.webp', imageAlt: 'Visual bay calendar replacing a whiteboard' },
          { icon: 'reports', title: 'Books Close Themselves', body: 'One-click end-of-day consolidates revenue, GST invoices, petty cash and parts. Owner gets the WhatsApp summary before leaving the studio.', image: '/Car-studio/card3-sm.webp', imageAlt: 'Automatic end-of-day close with WhatsApp summary' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Car Studio Management Software, Frequently Asked Questions',
        lead: 'Questions studio owners ask before adopting Car Studio Management Software. How bookings, bays and daily close are handled.',
        items: [
          { q: 'What is Car Studio Management Software?', a: "Car Studio Management Software runs a detailing studio's daily operations: bookings, bays, job cards, inventory, GST invoicing, petty cash and end-of-day reports. NNC Digital combines all of these on one screen so studio owners stop juggling multiple tools." },
          { q: 'Does it handle both booked appointments and walk-ins?', a: 'Yes. Bookings auto-capture from WhatsApp, calls and web forms. Walk-ins get entered at the counter in under a minute with customer, vehicle, service and bay. Both flows share the same bay calendar.' },
          { q: 'Can my team learn Car Studio Management Software in a day?', a: 'Yes. Most studio teams learn NNC in a 2-hour guided onboarding session covering bookings, bay allocation, job cards and billing. Detailers use a simple mobile app; managers use the desktop dashboard. Most studios are running NNC fully the same afternoon.' },
          { q: 'Does NNC generate GST invoices?', a: 'Yes. Every completed job card produces a GST-compliant invoice in one click with CGST/SGST/IGST split automatically by branch state. HSN codes, GSTIN and parts line items attach to the invoice. GSTR-1 export is included.' },
          { q: 'Does Car Studio Management Software support multiple branches?', a: 'Yes. The Chain plan supports up to 3 branches with branch-wise bays, staff, petty cash and consolidated owner reporting. Larger chains are handled with custom enterprise plans.' },
          { q: 'How is Car Studio Management Software different from a full CRM?', a: 'A full CRM includes lead capture, sales pipeline, forecasting and WhatsApp selling. Car Studio Management Software focuses on the operational side of a studio: bookings, bays, jobs, billing and daily close. NNC includes both: Studio Management is the operations module on top of the full Car Studio CRM platform.' },
        ],
      },
    ],
    cta: {
      title: 'Run Your Car Studio on One Screen',
      sub: [
        "NNC Digital's Car Studio Management Software replaces the whiteboard, the register and the Excel tally with one live dashboard.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 6 · Car Wash Management Software — car wash buyer angle
  'car-wash-management-software': {
    keyword: 'car wash management software',
    angle: 'Car wash operator — quick service, high volume, membership plans',
    productName: 'NNC Car Wash Management Software',
    metaTitle: 'Car Wash Management Software with Memberships | NNC',
    metaDescription:
      "Manage car wash bookings, memberships, loyalty and billing with NNC Digital's Car Wash Management Software. Built for high-volume car wash and detailing businesses in India.",
    breadcrumb: breadcrumbFor('Car Wash Management Software'),
    hero: {
      eyebrow: 'Car Wash Management Software',
      title: 'Car Wash Management Software for High-Volume Businesses',
      lead: [
        "NNC Digital's Car Wash Management Software handles high volumes of quick-service bookings, membership plans, loyalty cards and GST billing in one platform.",
        'Our Car Wash CRM supports drive-in bookings, pre-paid packages, membership renewals and WhatsApp reminders so every visit is captured and every repeat customer is remembered.',
        'Built for Indian car wash centers that run 50+ vehicles a day and need to track every one.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What NNC Handles in a Car Wash Business',
        lead: "NNC Digital's Car Wash Management Software is built for volume. Quick bookings, membership packages, loyalty tracking and 30-second GST billing so the queue keeps moving and every customer leaves a record.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'volume', label: 'High-Volume Bookings', title: 'Built for 50+ Cars a Day', body: "Drive-in bookings entered at the counter in under 30 seconds. Advance bookings flow in from WhatsApp and web. The visual bay calendar keeps the queue moving without double-booking a bay.", bullets: ['Counter entry in under 30 seconds per vehicle', 'WhatsApp and web bookings auto-slotted', 'Live bay calendar prevents double-booking'], media: { src: '/img/product/cs-enquiries.mp4', alt: 'High-volume car wash booking flow', blurLogo: true } },
          { key: 'memberships', label: 'Memberships & Packages', title: 'Monthly Unlimited, 10-Wash Packs, Prepaid', body: "Define membership plans (monthly unlimited, weekly premium, 10-wash pack) with their own validity, included services and member-only pricing. Every visit auto-redeems from the member's balance.", bullets: ['Monthly unlimited and prepaid pack membership plans', 'Auto-redemption at checkout — no manual math', 'Member renewal reminders over WhatsApp'], media: { src: '/img/product/cs-quotes.mp4', alt: 'Membership and package plans for a car wash', blurLogo: true } },
          { key: 'loyalty', label: 'Loyalty & Repeat Visits', title: 'Every Visit Logged, Every Repeat Rewarded', body: "Every wash attaches to the vehicle record. Repeat visits trigger loyalty rewards automatically — 10th wash free, VIP tag after 20 visits, birthday month discount. Returning customers get recognized at the counter.", bullets: ['Visit count per vehicle updated in real time', 'Rule-based loyalty rewards: free wash every N visits', 'Counter shows VIP status so staff recognize regulars'], media: { src: '/img/product/cs-appointments.mp4', alt: 'Loyalty program with visit-based rewards', blurLogo: true } },
          { key: 'billing', label: 'Quick GST Billing', title: '30-Second GST Invoice at Checkout', body: "Checkout generates the GST invoice in 30 seconds or less. Member balance auto-redeems. Payment collected via UPI, cash or card. Invoice goes to the customer on WhatsApp before they drive out.", bullets: ['Checkout in under 30 seconds per vehicle', 'Auto-redemption of membership balance at bill', 'WhatsApp invoice and payment link in one tap'], media: { src: '/img/product/cs-jobcards.mp4', alt: 'Quick GST billing at car wash checkout', blurLogo: true } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Car Wash Operators Choose NNC',
        lead: [
          'The three jobs a car wash needs software to do: move the queue, retain members and bill in seconds.',
          'NNC Digital delivers all three on one platform, built for Indian car wash volume.',
        ],
        items: [
          { icon: 'rocket', title: 'Built for Volume', body: 'Counter entry in 30 seconds. Bay allocation in one drag. 50+ cars a day with no queue pile-ups at checkout.', image: '/Car-studio/Card1-sm.webp', imageAlt: 'High-volume car wash operations' },
          { icon: 'users', title: 'Memberships That Stick', body: 'Monthly unlimited, weekly premium, prepaid packs. Auto-renewal reminders on WhatsApp. Members return because the balance is theirs.', image: '/Car-studio/card2-sm.webp', imageAlt: 'Car wash membership plans' },
          { icon: 'pricing', title: "Billing That Doesn't Slow You Down", body: '30-second GST invoice at checkout. Member balance auto-redeems. UPI, cash or card. WhatsApp copy to the customer. Next car pulls in.', image: '/Car-studio/card3-sm.webp', imageAlt: 'Quick car wash checkout billing' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Car Wash Management Software, Frequently Asked Questions',
        lead: 'Questions car wash operators ask before adopting Car Wash Management Software. How volume, memberships and quick billing are handled.',
        items: [
          { q: 'What is Car Wash Management Software?', a: "Car Wash Management Software handles the bookings, memberships, loyalty programs and billing for high-volume car wash businesses. NNC Digital runs the full counter-to-checkout flow for Indian car wash operators with WhatsApp bookings, membership redemption and 30-second GST invoices." },
          { q: 'Does NNC handle membership plans for car washes?', a: 'Yes. Define monthly unlimited, weekly premium, 10-wash prepaid packs or custom plans with their own validity, included services and member-only pricing. Every visit auto-redeems from the member\'s balance at checkout. Renewal reminders fire on WhatsApp.' },
          { q: 'Can I run a loyalty program for repeat customers?', a: 'Yes. Rule-based loyalty rewards: free wash after N visits, VIP status after X visits, birthday-month discount, referral rewards. Visit counts attach to the vehicle so the loyalty status recognizes the car, not just the owner.' },
          { q: 'How fast is checkout billing on NNC?', a: 'Most checkouts complete in under 30 seconds: select vehicle, auto-populated services, auto-redeemed member balance, payment method tapped, GST invoice generated and WhatsApp-shared. Designed for queues, not individual transactions.' },
          { q: 'Does NNC track vehicle-specific wash history?', a: 'Yes. Every wash logs against the vehicle record. Owners see each vehicle\'s wash history, average frequency and loyalty status. Counter staff see a regular customer\'s history when they drive in.' },
          { q: 'How is Car Wash Management Software different from Car Detailing Software?', a: "Car Wash Management Software is optimized for high-volume quick-service: 30-second checkout, memberships, loyalty, counter flow. Car Detailing Software is optimized for longer deeper work: multi-hour bookings, bay-specific job cards, parts and consumables. NNC Digital supports both patterns in the same platform — pick the modules your business needs." },
        ],
      },
    ],
    cta: {
      title: 'Run Your Car Wash on NNC',
      sub: [
        "NNC Digital's Car Wash Management Software handles high-volume bookings, membership plans, loyalty programs and 30-second GST billing on one platform.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 7 · Auto Detailing Business Software — business-owner angle
  'auto-detailing-business-software': {
    keyword: 'auto detailing business software',
    angle: 'Business owner — profit, cash flow, growth, not just operations',
    productName: 'NNC Auto Detailing Business Software',
    metaTitle: 'Auto Detailing Business Software for Owners | NNC Digital',
    metaDescription:
      "Run the business side of your auto detailing studio with NNC Digital's Auto Detailing Business Software: revenue, expenses, staff productivity and growth reporting.",
    breadcrumb: breadcrumbFor('Auto Detailing Business Software'),
    hero: {
      eyebrow: 'Auto Detailing Business Software',
      title: 'Auto Detailing Business Software for Studio Owners',
      lead: [
        "NNC Digital's Auto Detailing Business Software runs the business side of a detailing studio: revenue tracking, expense management, staff productivity and growth reports.",
        'Our Detailing Business Management Software goes beyond the job card to show owners the numbers that drive the business: service mix, repeat customer ratio, revenue per bay and cost per job.',
        'Built for Indian auto detailing owners who want to grow the studio, not just run it.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'What NNC Shows the Business Owner',
        lead: "NNC Digital's Auto Detailing Business Software goes beyond the job card. The owner sees revenue trends, expense patterns, customer lifetime value and growth reports — the numbers that drive the business, not just the ones that record it.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'revenue', label: 'Revenue Analytics', title: 'Revenue by Service, Branch, Time', body: "See revenue broken down by service type (detailing, ceramic coating, PPF, car spa), by branch and by time period. Spot which services drive margin, which branches underperform and which months swing hardest.", bullets: ['Revenue breakdown by service, branch and time period', 'Service-mix report: contribution of each service to monthly revenue', 'Trend view: this month vs last, this year vs last'], media: { src: '/img/product/cs-enquiries.mp4', alt: 'Revenue analytics by service type and branch', blurLogo: true } },
          { key: 'expenses', label: 'Expenses & Cash Flow', title: 'Where the Money Actually Goes', body: "Expenses tracked by category: consumables, salaries, rent, utilities, marketing. Petty cash reconciles per branch per day. Owners see net margin per month, not just top-line revenue.", bullets: ['Expense categorization: consumables, salaries, rent, utilities', 'Branch-wise petty cash reconciliation daily', 'Net margin report per month after all expenses'], media: { src: '/img/product/cs-quotes.mp4', alt: 'Expense tracking and net margin reporting', blurLogo: true } },
          { key: 'ltv', label: 'Customer Lifetime Value', title: 'Who Comes Back and Who Does Not', body: "Repeat customer ratio by month. Average lifetime value per customer. Churn flagged when a known customer stops returning. The numbers that matter if you want to grow repeat revenue over new-customer acquisition.", bullets: ['Repeat vs new customer ratio tracked monthly', 'Customer lifetime value per segment', 'Churn alerts for VIP customers who stopped visiting'], media: { src: '/img/product/cs-appointments.mp4', alt: 'Customer lifetime value and repeat ratio report', blurLogo: true } },
          { key: 'growth', label: 'Growth Reports', title: 'The Numbers Owners Actually Plan On', body: "Monthly growth MoM, year-over-year revenue, service-mix shift, average ticket size, branch league table. The owner dashboard that gets reviewed weekly, printed before board meetings, screenshotted to WhatsApp.", bullets: ['MoM and YoY growth across revenue, jobs and customers', 'Service-mix shift report: what is growing, what is shrinking', 'Branch league table ranks performance by net margin'], media: { src: '/img/product/cs-jobcards.mp4', alt: 'Growth and owner dashboard with weekly reports', blurLogo: true } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Detailing Owners Choose NNC',
        lead: [
          'Operations software tells you what happened today. Business software tells you whether the business is growing.',
          "NNC Digital gives detailing owners the growth view, not just the daily view, on the same platform.",
        ],
        items: [
          { icon: 'reports', title: 'The Business, Not Just the Studio', body: 'Revenue, expenses, margin, customer value, branch rankings. The owner view sits on top of the operations data without a second tool.', image: '/Car-studio/Card1-sm.webp', imageAlt: 'Business owner dashboard above operations data' },
          { icon: 'forecast', title: 'Numbers Owners Actually Use', body: 'Net margin per month. LTV per segment. MoM growth. Service-mix contribution. The numbers that go on the board deck, not just the P&L summary.', image: '/Car-studio/card2-sm.webp', imageAlt: 'Board-ready detailing business metrics' },
          { icon: 'rocket', title: 'Growth You Can Plan On', body: 'Branch league tables, service-mix shift, repeat ratio and churn alerts give owners the signals to invest in what works and fix what does not.', image: '/Car-studio/card3-sm.webp', imageAlt: 'Growth planning signals for detailing businesses' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Auto Detailing Business Software, Frequently Asked Questions',
        lead: 'Questions detailing studio owners ask before adopting Auto Detailing Business Software. What it reports, how it supports planning and how it differs from operations software.',
        items: [
          { q: 'What is Auto Detailing Business Software?', a: "Auto Detailing Business Software reports on the business side of a detailing studio — revenue trends, expense patterns, customer lifetime value, branch performance, growth rates. NNC Digital combines business reporting with operational data on one platform so owners see what happened today and whether the business is growing." },
          { q: 'What business reports does NNC provide?', a: 'Revenue by service, branch and time period. Expense categorization and net margin. Customer lifetime value and repeat ratio. Month-over-month and year-over-year growth. Service-mix contribution. Branch league tables. Owner dashboards delivered on WhatsApp weekly.' },
          { q: 'Can I track revenue per service type?', a: 'Yes. Every job card tags the services delivered (detailing, ceramic coating, PPF, polishing, car wash, spa). Revenue aggregates by service type so owners see which services drive the most margin and which are under-invested in.' },
          { q: 'Does NNC show customer lifetime value?', a: 'Yes. Customer lifetime value calculates from cumulative revenue per customer. The repeat vs new customer ratio tracks month over month. Churn alerts fire when VIP or regular customers stop visiting beyond their normal frequency.' },
          { q: 'Can I compare branches on profitability?', a: 'Yes. The branch league table ranks every location by net margin, revenue, bay utilization and customer retention. Owners spot underperforming branches and identify which practices in the top branch are worth spreading.' },
          { q: 'How is Auto Detailing Business Software different from Operations Software?', a: "Operations Software tracks the day: bookings, bays, job cards, invoices. Business Software tracks the business: revenue trends, expense patterns, growth rates. NNC Digital combines both — Operations is the data layer, Business is the reporting layer, on one platform with no second tool required." },
        ],
      },
    ],
    cta: {
      title: 'Grow Your Auto Detailing Business with NNC',
      sub: [
        "NNC Digital's Auto Detailing Business Software gives owners the growth view, not just the daily view. Revenue, expenses, LTV, branch league tables and owner dashboards.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 8 · Car Detailing Booking Software — bookings-focused angle
  'car-detailing-booking-software': {
    keyword: 'car detailing booking software',
    angle: 'Bookings-focused — appointment scheduling, bay allocation, calendar',
    productName: 'NNC Car Detailing Booking Software',
    metaTitle: 'Car Detailing Booking Software with Bay Scheduling | NNC',
    metaDescription:
      "Schedule car detailing appointments, allocate bays and send WhatsApp confirmations with NNC Digital's Car Detailing Booking Software. Built for Indian studios.",
    breadcrumb: breadcrumbFor('Car Detailing Booking Software'),
    hero: {
      eyebrow: 'Car Detailing Booking Software',
      title: 'Car Detailing Booking Software That Fills Every Bay',
      lead: [
        "NNC Digital's Car Detailing Booking Software captures appointments from WhatsApp, calls, Google and walk-ins into one calendar with bay allocation and automatic WhatsApp confirmations.",
        'Our Detailing Appointment Software shows bay availability live, prevents double bookings and reminds customers the night before and the morning of.',
        'Built for Indian detailing studios that want every bay filled and every customer on time.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'How NNC Handles Detailing Bookings',
        lead: "NNC Digital's Car Detailing Booking Software captures every enquiry from every channel, matches it to a free bay, sends automatic WhatsApp confirmations and chases no-shows before they happen. The calendar stays full without the staff chasing the calendar.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'capture', label: 'Multi-Channel Capture', title: 'Every Channel, One Booking Queue', body: 'Bookings arrive from WhatsApp Business, phone calls, Google Maps enquiries, Instagram DMs, web forms and walk-ins. All land in one queue with source tagged automatically. No channel gets ignored, no customer goes untracked.', bullets: ['WhatsApp, calls, web, Google and walk-ins in one queue', 'Source tagging on every booking', 'Counter entry for walk-ins in under a minute'], media: { src: '/img/product/cs-enquiries.mp4', alt: 'Multi-channel booking queue for a detailing studio', blurLogo: true } },
          { key: 'bays', label: 'Bay-Slot Matching', title: 'Every Booking Matched to a Free Bay', body: 'The visual calendar shows every bay and every slot across the day. A new booking gets dragged into a free slot in two seconds. The system blocks double-booking a bay and warns if a booking is scheduled past staff shift end.', bullets: ['Drag-and-drop bay allocation on a visual calendar', 'Hard block on double-booking a bay slot', 'Staff shift warning if a booking runs late'], media: { src: '/img/product/cs-quotes.mp4', alt: 'Bay-slot matching on a visual calendar', blurLogo: true } },
          { key: 'reminders', label: 'WhatsApp Reminders', title: 'Night-Before and Morning Reminders', body: "Every confirmed booking triggers an automatic WhatsApp reminder the night before and another on the morning of. Customers can reply to reschedule in one tap. No-shows drop because the customer saw the reminder.", bullets: ['Automatic night-before WhatsApp reminder', 'Morning-of reminder with bay and time', 'One-tap reschedule from the reminder message'], media: { src: '/img/product/cs-appointments.mp4', alt: 'WhatsApp booking reminder for a detailing appointment', blurLogo: true } },
          { key: 'reschedule', label: 'Reschedules & Cancels', title: 'Customers Reschedule on Their Own', body: "Customers tap the reschedule link on their WhatsApp reminder, see available slots, pick a new one. The booking updates and the bay frees up automatically. Cancellations work the same way. No phone tag required.", bullets: ['Customer-initiated reschedule via WhatsApp link', 'Available slots shown in real time to the customer', 'Cancellation frees up the bay slot instantly'], media: { src: '/img/product/cs-jobcards.mp4', alt: 'Customer self-service reschedule via WhatsApp', blurLogo: true } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Detailing Studios Fill Every Bay',
        lead: [
          'The three failure modes of a busy detailing booking system: lost enquiries, double-booked bays, customer no-shows.',
          'NNC Digital addresses each one with multi-channel capture, hard bay-slot blocking and automatic WhatsApp reminders.',
        ],
        items: [
          { icon: 'pipeline', title: 'Every Channel, One Booking Queue', body: 'WhatsApp, calls, Google, Instagram and web land in one queue. Walk-ins get counter-entered in 60 seconds. No enquiry gets lost to a missed email.', image: '/Car-studio/Card1-sm.webp', imageAlt: 'Unified booking queue across every channel' },
          { icon: 'help', title: 'Every Bay Slot Protected', body: 'Visual drag-and-drop bay calendar blocks double-booking by hard rule. Staff-shift warnings catch bookings that would run late.', image: '/Car-studio/card2-sm.webp', imageAlt: 'Visual bay calendar preventing double-bookings' },
          { icon: 'whatsapp', title: 'Every Customer Arrives on Time', body: 'Night-before and morning-of WhatsApp reminders keep no-shows low. Customers reschedule in one tap if they need to, without a phone call.', image: '/Car-studio/card3-sm.webp', imageAlt: 'WhatsApp reminders keeping customers on time' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Car Detailing Booking Software, Frequently Asked Questions',
        lead: 'Questions detailing studios ask before adopting Car Detailing Booking Software. Capture channels, bay allocation, reminders and reschedules.',
        items: [
          { q: 'What is Car Detailing Booking Software?', a: "Car Detailing Booking Software captures appointments from multiple channels, matches them to available bay slots, sends automatic reminders and tracks no-shows. NNC Digital runs the full capture-to-arrival flow for Indian detailing studios with WhatsApp Business bookings and automatic reminders." },
          { q: 'Which channels can NNC capture detailing bookings from?', a: 'WhatsApp Business, phone calls (with dialer integration), Google Maps enquiries, Instagram DMs, Facebook Messenger, web forms and counter walk-ins. Every booking lands in one queue with the source tagged automatically for attribution reporting.' },
          { q: 'How does bay allocation prevent double-bookings?', a: 'The visual calendar shows every bay and every slot in real time. New bookings drag into free slots. The system blocks assignment to an already-occupied bay with a hard rule. Staff-shift warnings fire if a booking would run past shift end.' },
          { q: 'Do customers get WhatsApp reminders for detailing appointments?', a: 'Yes. Every confirmed booking triggers an automatic WhatsApp reminder the night before and another on the morning of the appointment. Both include bay, time and service details. Both are pre-approved under WhatsApp Business policy.' },
          { q: 'Can customers reschedule their detailing appointments on their own?', a: 'Yes. The reminder message includes a reschedule link. Customers tap it, see available slots for the next week, pick a new one. The booking updates and the original bay slot frees up instantly. No phone tag required.' },
          { q: 'How is NNC different from a calendar app for detailing bookings?', a: "A calendar app shows a date and a time. NNC Car Detailing Booking Software captures the booking from any channel, matches it to a bay, assigns a detailer, sends the WhatsApp reminder, tracks the service outcome, generates the GST invoice and files it against the vehicle record. It's the full flow, not just the time slot." },
        ],
      },
    ],
    cta: {
      title: 'Fill Every Bay with NNC',
      sub: [
        "NNC Digital's Car Detailing Booking Software captures bookings from every channel, matches them to free bays and sends automatic WhatsApp reminders so no-shows drop and calendars stay full.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 9 · Car Detailing Billing Software — billing-focused angle
  'car-detailing-billing-software': {
    keyword: 'car detailing billing software',
    angle: 'Billing-focused — GST invoices, payments, pending collections',
    productName: 'NNC Car Detailing Billing Software',
    metaTitle: 'Car Detailing Billing Software with GST Invoices | NNC',
    metaDescription:
      "Generate GST-compliant invoices, track payments and manage pending collections with NNC Digital's Car Detailing Billing Software. Built for Indian detailing studios.",
    breadcrumb: breadcrumbFor('Car Detailing Billing Software'),
    hero: {
      eyebrow: 'Car Detailing Billing Software',
      title: 'Car Detailing Billing Software with GST Invoicing',
      lead: [
        "NNC Digital's Car Detailing Billing Software generates GST-compliant invoices from every completed job card in one click. CGST/SGST/IGST split automatically by branch state.",
        'Our Detailing Studio Billing Software tracks payments, pending collections, UPI links and branch-wise cash flow so you always know who owes what.',
        'Built for Indian detailing businesses that need clean books and faster collections.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'How NNC Handles Detailing Billing',
        lead: "NNC Digital's Car Detailing Billing Software generates GST-compliant invoices in one click, tracks every pending payment, shares UPI links on WhatsApp and reconciles branch petty cash automatically. Clean books, faster collections, no tally at night.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'invoice', label: 'One-Click Invoices', title: 'GST Invoices From the Job Card', body: "When the car is ready for delivery, tap Generate Invoice. The GST invoice pulls services, parts and labour from the job card, splits CGST/SGST/IGST by state, attaches HSN codes and your GSTIN. Invoice ready in under 15 seconds.", bullets: ['One-click invoice generation from completed job card', 'CGST/SGST/IGST split automatically by branch state', 'Parts and labour pulled from the job card without rekeying'], media: { src: '/img/product/cs-enquiries.mp4', alt: 'GST invoice generated from a detailing job card', blurLogo: true } },
          { key: 'pending', label: 'Pending Collections', title: "Know Who Owes What, Every Day", body: "The Pending Collections view shows every unpaid invoice with amount, days since billing and customer contact. Automatic WhatsApp reminders fire at day 3, day 7 and day 14. Nothing slips.", bullets: ['Unpaid invoice list sorted by age', 'Automatic WhatsApp reminders at day 3, 7, 14', 'Pending-collection total always visible on the dashboard'], media: { src: '/img/product/cs-quotes.mp4', alt: 'Pending collections tracker with aging report', blurLogo: true } },
          { key: 'payments', label: 'UPI & Payment Links', title: 'Payment Links on WhatsApp', body: "Share a payment link on WhatsApp from the invoice in one tap. Customer pays via UPI, net banking or card through Razorpay. The invoice updates to Paid automatically. No separate reconciliation.", bullets: ['UPI, net banking and card payments via Razorpay', 'Payment link shared on WhatsApp in one tap', 'Automatic reconciliation to the invoice when paid'], media: { src: '/img/product/cs-appointments.mp4', alt: 'UPI payment link shared on WhatsApp', blurLogo: true } },
          { key: 'petty', label: 'Branch Petty Cash', title: 'Branch-Wise Petty Cash, Reconciled Daily', body: "Every branch has its own petty cash register. Expenses log against the register with category and bill photo. End-of-day reconciliation shows opening balance, income, expenses and closing balance per branch in one view.", bullets: ['Per-branch petty cash register with running balance', 'Expense entries with category and bill photo', 'End-of-day reconciliation across every branch'], media: { src: '/img/product/cs-jobcards.mp4', alt: 'Branch-wise petty cash reconciliation view', blurLogo: true } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons Detailing Studios Trust NNC Billing',
        lead: [
          "The three failure modes of detailing billing: GST mistakes on invoices, forgotten collections, messy branch cash.",
          "NNC Digital addresses each one with one-click GST invoices, automatic WhatsApp payment reminders and daily petty cash reconciliation.",
        ],
        items: [
          { icon: 'pricing', title: 'Invoices Generate Themselves', body: 'One click from the job card produces a GST-compliant invoice with correct state split, HSN codes and GSTIN. Zero rekeying, zero math errors.', image: '/Car-studio/Card1-sm.webp', imageAlt: 'One-click GST invoice generation' },
          { icon: 'help', title: "Collections Don't Get Forgotten", body: 'Pending Collections shows every unpaid invoice sorted by age. Automatic WhatsApp reminders fire at day 3, day 7 and day 14. Nothing ages past recovery.', image: '/Car-studio/card2-sm.webp', imageAlt: 'Pending collections tracking with WhatsApp reminders' },
          { icon: 'reports', title: 'Branch Cash Reconciles Itself', body: 'Per-branch petty cash register logs every expense with category and bill photo. End-of-day shows opening, income, expense and closing balance across branches.', image: '/Car-studio/card3-sm.webp', imageAlt: 'Branch petty cash reconciliation report' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Car Detailing Billing Software, Frequently Asked Questions',
        lead: 'Questions detailing studios ask before adopting Car Detailing Billing Software. GST invoices, pending collections, payments and branch cash.',
        items: [
          { q: 'What is Car Detailing Billing Software?', a: "Car Detailing Billing Software generates GST-compliant invoices, tracks payments, reminds customers for pending collections and reconciles branch petty cash. NNC Digital runs the full billing-to-collection flow for Indian detailing studios in one platform." },
          { q: 'Are NNC Car Detailing invoices GST-compliant?', a: "Yes. Every invoice splits CGST/SGST/IGST automatically by branch state based on the customer's billing address. HSN codes and GSTIN appear on every bill. GSTR-1-ready JSON export is included for your CA on every plan." },
          { q: 'How does payment tracking work for detailing studios?', a: 'Every invoice carries a status: Pending, Partial, Paid. The Pending Collections view sorts unpaid invoices by age and shows the aging report. Automatic WhatsApp reminders fire at day 3, day 7 and day 14 to chase payment without staff involvement.' },
          { q: 'Can I accept UPI payments from detailing customers?', a: 'Yes. NNC integrates with Razorpay for UPI, net banking, cards and payment links. Share a payment link on WhatsApp from the invoice in one tap. When the customer pays, the invoice updates to Paid automatically without manual reconciliation.' },
          { q: 'Does NNC handle branch petty cash for detailing chains?', a: 'Yes. Each branch has its own petty cash register with a running balance. Expenses log against the register with category tag and bill photo. End-of-day reconciliation shows opening balance, income, expenses and closing balance per branch, all in one owner view.' },
          { q: 'How is Car Detailing Billing Software different from a generic Billing App?', a: "A generic billing app generates invoices from manual entry. NNC Car Detailing Billing Software generates invoices from completed job cards (parts and labour pre-filled), tracks pending collections against the customer record, shares UPI links on WhatsApp and ties branch petty cash to the operations platform. It is billing integrated into the workflow, not a standalone tool." },
        ],
      },
    ],
    cta: {
      title: 'Clean Billing for Your Detailing Studio',
      sub: [
        "NNC Digital's Car Detailing Billing Software generates GST invoices in one click, chases pending collections automatically and reconciles branch petty cash daily.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 10 · CRM Software for Car Detailing Businesses — "CRM for X" long tail
  'crm-software-for-car-detailing-businesses': {
    keyword: 'crm software for car detailing businesses',
    angle: 'Long-tail CRM buyer — looking specifically for detailing businesses',
    productName: 'NNC CRM Software for Car Detailing Businesses',
    metaTitle: 'CRM Software for Car Detailing Businesses in India | NNC',
    metaDescription:
      "Purpose-built CRM Software for car detailing businesses. NNC Digital tracks customers, vehicles, bookings, job cards and GST billing for Indian detailing studios.",
    breadcrumb: breadcrumbFor('CRM Software for Car Detailing Businesses'),
    hero: {
      eyebrow: 'CRM Software for Car Detailing Businesses',
      title: 'CRM Software Built Specifically for Car Detailing Businesses',
      lead: [
        "NNC Digital is a CRM Software for Car Detailing Businesses: purpose-built around vehicles, bays and job cards, not retrofitted from a generic sales tool.",
        'Our Detailing Business CRM tracks every customer across every vehicle they own, every service they received and every follow-up they need.',
        'Built for Indian car detailing owners who want a CRM that understands the business, not one they have to force into it.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'Why a General CRM Fails a Detailing Business',
        lead: "NNC Digital's CRM Software for Car Detailing Businesses is purpose-built around the specifics of car care work: vehicles as first-class records, bay-based workflow, job-card invoicing and multi-branch operations. Not retrofitted from a generic sales CRM.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'vehicles', label: 'Vehicles Are First-Class', title: 'Vehicles, Not Just Contacts', body: 'A detailing customer brings in a car, not a sales enquiry. NNC treats vehicles as first-class records with their own service history, coating life, odometer and reminders. A customer owning three cars shows three records with three timelines, all linked to one customer.', bullets: ['Multiple vehicles per customer, each with its own service timeline', 'Make, model, registration, year, odometer tracked', 'Service reminders by time, odometer or coating life'], media: { src: '/img/product/cs-enquiries.mp4', alt: 'Vehicle record with service history', blurLogo: true } },
          { key: 'jobs', label: 'Jobs Are Bay Work', title: 'Job Cards, Not Opportunities', body: 'A detailing job happens in a bay with services, parts, consumables and photos. NNC treats a job card as the primary unit of work, not a sales opportunity. The job card is what the detailer updates, what the manager watches and what the invoice pulls from.', bullets: ['Job cards with bay, detailer, services, parts and photos', 'Live status visible to managers walking the floor', 'Mobile-first for detailers updating from the bay'], media: { src: '/img/product/cs-quotes.mp4', alt: 'Bay-based job card for a detailing business', blurLogo: true } },
          { key: 'billing', label: 'Billing Pulls From Jobs', title: 'Invoices From Job Cards, Not Deals', body: "The GST invoice generates from the completed job card. Parts and labour pre-fill. Tax splits by branch state. The customer gets the invoice on WhatsApp with a payment link. No manual line-item entry, no quote-to-invoice conversion.", bullets: ['One-click GST invoice from completed job card', 'Parts and labour pre-filled from the job card', 'WhatsApp invoice and payment link to customer in one tap'], media: { src: '/img/product/cs-appointments.mp4', alt: 'GST invoice generated from a detailing job card', blurLogo: true } },
          { key: 'branches', label: 'Multi-Branch Standard', title: 'Chains Are Not an Afterthought', body: "Detailing businesses grow into chains. NNC supports multi-branch operations on every plan: per-branch bays, staff, petty cash and service catalogs. Owners see consolidated reports; branches run independently. No enterprise upgrade required to add a second location.", bullets: ['Multi-branch supported from the Chain plan onward', 'Per-branch bays, staff, petty cash and service catalogs', 'Consolidated owner view across branches'], media: { src: '/img/product/cs-jobcards.mp4', alt: 'Multi-branch detailing CRM', blurLogo: true } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: 'Three Reasons This Is a CRM for Detailing, Not a Generic Tool',
        lead: [
          'Generic CRMs organize leads, deals and sales pipelines. Detailing businesses do not operate in those units.',
          'NNC Digital organizes vehicles, bay work and job-based invoices, which is how a detailing business actually runs.',
        ],
        items: [
          { icon: 'users', title: 'Built Around Vehicles', body: 'A customer with three cars has three vehicle records, three timelines and three sets of reminders. Not three duplicate customers.', image: '/Car-studio/Card1-sm.webp', imageAlt: 'Multi-vehicle customer record' },
          { icon: 'pipeline', title: 'Built Around Bays', body: 'Bay calendar, bay-level job cards, bay-level productivity. The physical work environment of the studio is the primary unit of planning.', image: '/Car-studio/card2-sm.webp', imageAlt: 'Bay-level planning and operations' },
          { icon: 'rocket', title: 'Built Around Chains', body: 'Multi-branch on every plan beyond Studio. Per-branch bays, staff and petty cash. Consolidated owner view. No enterprise contract for a second location.', image: '/Car-studio/card3-sm.webp', imageAlt: 'Multi-branch detailing chain support' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'CRM Software for Car Detailing Businesses, Frequently Asked Questions',
        lead: "Questions detailing owners ask before adopting a purpose-built CRM instead of a generic one. Why specialization matters, migration considerations and what NNC knows about the business.",
        items: [
          { q: 'What is CRM Software for Car Detailing Businesses?', a: "CRM Software for Car Detailing Businesses is a CRM purpose-built for the specifics of detailing operations: vehicle-level records, bay-based job cards, job-card invoicing and multi-branch operations. NNC Digital is designed from the ground up for Indian detailing studios and chains." },
          { q: 'Why choose a purpose-built CRM instead of a generic one?', a: 'Generic CRMs are built around leads, deals and sales pipelines. Detailing businesses do not have leads, they have vehicles. They do not have deals, they have job cards. They do not have pipelines, they have bay calendars. A purpose-built CRM saves customization time and adoption pain.' },
          { q: "What does NNC know about detailing that other CRMs don't?", a: 'Vehicles outlive customer-record resets. Coatings have a life measured in months. Consumables deduct per job. Bay allocation prevents double-booking. Job cards generate GST invoices. Multi-branch chains have per-location cash. Every one of these is standard in NNC and missing or workaround-only in a generic CRM.' },
          { q: 'Can I migrate from a generic CRM to NNC?', a: "Yes. Our onboarding team migrates customers, vehicles, open jobs and existing invoice history via CSV in a single session. The generic CRM's contacts become NNC customers; the open deals become NNC job cards; the invoice history attaches to the vehicle records. Most studios complete migration in one working day." },
          { q: 'How long does NNC implementation take for a detailing business?', a: 'Single-branch studios typically go live in one working day: 2-hour guided onboarding covers customer import, bay configuration, service catalog setup, inventory load and team training. Chain plans take 2-3 working days to configure branch-wise catalogs, staff and petty cash.' },
          { q: 'Can I customize NNC for my service mix?', a: 'Yes. The service catalog is fully editable: detailing, ceramic coating, PPF, polishing, interior cleaning, car wash, quick service — add any mix with per-service duration, price and consumables. Admins change the catalog without a developer. Changes apply per branch.' },
        ],
      },
    ],
    cta: {
      title: 'A CRM Built for Car Detailing, Not Retrofitted',
      sub: [
        "NNC Digital's CRM Software for Car Detailing Businesses is purpose-built around vehicles, bays and job cards — the real operating units of a detailing business.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },

  // 11 · Car Detailing Business Management Software — full business angle
  'car-detailing-business-management-software': {
    keyword: 'car detailing business management software',
    angle: 'Full business management — operations + billing + staff + growth',
    productName: 'NNC Car Detailing Business Management Software',
    metaTitle: 'Car Detailing Business Management Software | NNC Digital',
    metaDescription:
      "Run every part of your car detailing business on one platform. NNC Digital's Car Detailing Business Management Software covers operations, billing, staff and growth.",
    breadcrumb: breadcrumbFor('Car Detailing Business Management Software'),
    hero: {
      eyebrow: 'Car Detailing Business Management Software',
      title: 'Car Detailing Business Management Software End to End',
      lead: [
        "NNC Digital's Car Detailing Business Management Software runs every part of the business: customer enquiries, bookings, job cards, inventory, billing, staff attendance, petty cash and daily reports.",
        'Our End-to-End Detailing Business Software replaces 5 separate tools with one platform, so the morning starts with one login and the evening ends with one dashboard.',
        'Built for Indian car detailing owners who are tired of switching between apps to run a single business.',
      ],
      ctas: heroCtas,
      media: heroMedia,
    },
    blocks: [
      SHARED_PLANS,
      {
        type: 'featureTabs',
        id: 'inside',
        title: 'Every Part of the Detailing Business, One Platform',
        lead: "NNC Digital's Car Detailing Business Management Software is end-to-end: operations, billing, staff and growth on one login. Replaces the booking register, the job-card book, the invoice app, the attendance sheet and the Excel report.",
        cta: { label: 'Book a Demo', href: '#start', trial: true },
        tabs: [
          { key: 'operations', label: 'Operations', title: 'Bookings, Bays, Job Cards', body: 'Bookings captured from WhatsApp, calls, Google and walk-ins. Bay calendar matches every booking to a slot. Job cards tracked live from the detailer mobile with photos, parts and progress updates. Floor managers walk the studio with a tablet, not a clipboard.', bullets: ['Multi-channel booking capture into one queue', 'Visual bay calendar with drag-and-drop allocation', 'Live job cards across every active bay'], media: { src: '/img/product/cs-enquiries.mp4', alt: 'Operations module with bookings, bays and job cards', blurLogo: true } },
          { key: 'billing', label: 'Billing', title: 'GST Invoices, Payments, Petty Cash', body: "GST invoices generate from completed job cards in one click. Pending collections tracker chases unpaid invoices on WhatsApp. UPI payment links go out from the invoice. Branch petty cash reconciles daily with expense categorization and bill-photo records.", bullets: ['One-click GST invoices from job cards', 'Pending collections automated with WhatsApp reminders', 'Branch-wise petty cash reconciled daily'], media: { src: '/img/product/cs-quotes.mp4', alt: 'Billing module with GST invoices and petty cash', blurLogo: true } },
          { key: 'staff', label: 'Staff', title: 'Shifts, Attendance, Productivity', body: "Staff shifts assigned with bay and task. Attendance logs in from the mobile app with location. Productivity reports show jobs completed per detailer, average job time and skill-level outcomes. Managers see who delivered what every day.", bullets: ['Daily shifts with bay and task assignment', 'Mobile attendance check-in with location', 'Productivity reports per detailer per day'], media: { src: '/img/product/cs-appointments.mp4', alt: 'Staff shifts and productivity reporting', blurLogo: true } },
          { key: 'growth', label: 'Growth', title: 'Revenue Trends, LTV, Branch Rankings', body: "Revenue by service, branch and time period. Customer lifetime value and repeat ratio. Month-over-month and year-over-year growth. Branch league tables rank locations by net margin. The owner dashboard goes to WhatsApp weekly.", bullets: ['Revenue trends by service, branch and time', 'Customer lifetime value and churn alerts', 'Branch league table on the owner dashboard'], media: { src: '/img/product/cs-jobcards.mp4', alt: 'Growth reports and owner dashboard', blurLogo: true } },
        ],
      },
      {
        type: 'featureGrid',
        flat: true,
        title: "Three Reasons Owners Pick an End-to-End Platform",
        lead: [
          'Running a detailing business on 5 separate tools means paying 5 subscriptions, training staff on 5 interfaces and reconciling 5 sources of data every night.',
          "NNC Digital replaces all 5 with one platform where every module shares the same customer, vehicle, job and invoice data.",
        ],
        items: [
          { icon: 'rocket', title: 'Replaces 5 Tools', body: 'Booking app, job-card book, billing app, attendance sheet and Excel reports — all replaced with one NNC login. No more subscription sprawl.', image: '/Car-studio/Card1-sm.webp', imageAlt: 'One platform replacing five separate tools' },
          { icon: 'pipeline', title: 'One Login, One Dashboard', body: 'Morning plan, afternoon progress, end-of-day close — all on one screen. Staff learn one interface. Owners reconcile one source.', image: '/Car-studio/card2-sm.webp', imageAlt: 'One-login unified business dashboard' },
          { icon: 'reports', title: 'Every Part Talks to Every Other', body: 'Operations data feeds billing. Billing data feeds growth reports. Staff productivity feeds owner dashboards. No data re-entry, no CSV exports between modules.', image: '/Car-studio/card3-sm.webp', imageAlt: 'Integrated modules sharing data across operations, billing and growth' },
        ],
      },
      SHARED_UPGRADE_SPLIT,
      SHARED_GET_STARTED,
      {
        type: 'faq',
        title: 'Car Detailing Business Management Software, Frequently Asked Questions',
        lead: 'Questions detailing owners ask before adopting an end-to-end business management platform. Scope, tool replacement, module integration and implementation.',
        items: [
          { q: 'What is Car Detailing Business Management Software?', a: "Car Detailing Business Management Software is end-to-end business software for detailing studios and chains: operations, billing, staff management and growth reporting on one platform. NNC Digital replaces the booking register, job-card book, billing app, attendance sheet and Excel reports with a single integrated system." },
          { q: 'Why switch to an end-to-end platform instead of best-of-breed tools?', a: 'Best-of-breed tools mean paying 5 subscriptions, training staff on 5 interfaces, reconciling 5 data sources every night and losing context between modules. End-to-end platforms trade a small feature premium for eliminating integration pain. For small-to-mid detailing businesses, the trade is worth it.' },
          { q: 'What tools does NNC Business Management Software replace?', a: 'Most detailing studios replace at least five tools with NNC: the booking register (paper or Google Calendar), the job-card book (paper), the billing app (Tally or Vyapar), the attendance sheet (paper or biometric log) and the Excel end-of-day tally. Some also replace a separate CRM and separate inventory tool.' },
          { q: 'How do operations and billing modules connect in NNC?', a: 'A booking becomes a bay slot. The bay slot becomes a job card. The job card tracks services, parts and consumables. On completion, the GST invoice generates from the job card in one click. The payment collected updates the invoice and the petty cash register. No re-entry between modules.' },
          { q: 'Can I add modules to NNC as I grow?', a: 'Yes. Start with Studio plan for single-location operations. Add multi-branch, staff productivity and growth reporting with Chain plan. Larger chains add enterprise modules: franchise management, custom reporting, API integration. The same subscription carries data forward across plan changes.' },
          { q: "What's the implementation timeline for an end-to-end platform?", a: 'Single-branch studios go live in 1 working day: 2-hour guided onboarding covers imports, catalog setup, bay configuration and team training. Chain plans take 2-3 working days to configure branches, staff and reporting. Full end-to-end deployment including growth dashboards is typically complete within the first month.' },
        ],
      },
    ],
    cta: {
      title: 'One Platform for Your Entire Detailing Business',
      sub: [
        "NNC Digital's Car Detailing Business Management Software is end-to-end: operations, billing, staff and growth on one login. Five tools replaced with one.",
        'Start your 30-day free trial, no credit card required.',
      ],
      primary: { label: 'Book a Demo', href: '#start' },
      secondary: { label: 'See Pricing', href: '/pricing' },
    },
  },
}

/* ========= Resolve 'FROM_TEMPLATE' sentinels against the first entry ===== */
// Any variant that leaves `blocks` or `cta` as the string 'FROM_TEMPLATE' will
// borrow those pieces from the car-detailing-crm-software entry so it still
// renders. Replace a variant's 'FROM_TEMPLATE' with a real array/object the
// moment its unique content lands.
const TEMPLATE = carStudioPages['car-detailing-crm-software']
for (const key of Object.keys(carStudioPages)) {
  if (key === 'car-detailing-crm-software') continue
  const v = carStudioPages[key]
  if (v.blocks === 'FROM_TEMPLATE') v.blocks = TEMPLATE.blocks
  if (v.cta === 'FROM_TEMPLATE') v.cta = TEMPLATE.cta
}

export const carStudioPageSlugs = Object.keys(carStudioPages)
