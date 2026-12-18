import MarketingPage from '@/components/marketing/MarketingPage'
import { softwareApplication } from '@/lib/schema'

// NNC Sales CRM landing page.
//
// Positions the Sales CRM as a dedicated product page in the same
// "Starter Suite" style as Small Business CRM and Car Studio CRM —
// animated hero + plans + featureTabs showcase + image benefit grid
// + upgrade split + 3-way CTA + FAQ + final CTA band.
//
// Media: the hero uses the shared `crmDashboardFlat` animated component
// (same one on the homepage pipeline reel) inside the scenic+glass framed
// hero. FeatureTabs reuse the Small Business product recordings in
// /img/product/sb-*.mp4 — they already show a sales pipeline, so they
// are a direct fit until a dedicated sales-crm recording set is captured.
//
// Pricing in the plans block uses [bracketed] placeholders per the project
// content convention — swap in real numbers before launch.
export const metadata = {
  title: 'Sales CRM Software for Leads, Pipelines & Deals | NNC',
  description:
    "Manage leads, sales pipelines, deals, WhatsApp follow-ups and revenue forecasts with NNC Digital's Sales CRM. Explore features, pricing and book a demo.",
  alternates: { canonical: '/sales-crm/' },
}

const PRODUCT_SCHEMA = softwareApplication({
  name: 'NNC Sales CRM',
  description:
    "Manage leads, sales pipelines, deals, WhatsApp follow-ups and revenue forecasts with NNC Digital's Sales CRM Software for growing teams in India.",
  url: '/sales-crm/',
})

const PAGE = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Products' },
    { label: 'Sales CRM' },
  ],

  hero: {
    eyebrow: 'Sales CRM',
    title: 'Sales CRM to Manage Leads, Pipelines and Deals in One Place',
    lead: [
      "Simplify sales operations with NNC Digital's Sales CRM. Capture leads, track deals, schedule follow-ups and manage sales opportunities in one platform.",
      'Our Sales Management CRM combines Sales Pipeline CRM, Lead Management CRM and WhatsApp Sales CRM to streamline daily sales activities.',
      'Designed for growing teams, our CRM Software for Sales in India improves Sales Lead Tracking and Sales Performance Tracking.',
    ],
    ctas: [
      { label: 'Book a Demo', href: '#start', trial: true },
      { label: "See What's Inside", href: '#inside', variant: 'ghost' },
    ],
    media: {
      type: 'component',
      name: 'salesDashboardFlat',
      framed: true,
    },
  },

  blocks: [
    // -----------------------------------------------------------------------
    // Pricing — two tiers, [bracketed] placeholder figures. Replace with real
    // pricing before launch.
    // -----------------------------------------------------------------------
    {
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
    },

    // -----------------------------------------------------------------------
    // Tabbed feature showcase. Reuses the Small Business product-recording
    // videos (they already show a sales pipeline). Forecasting and WhatsApp
    // tabs fall back to scene stills until dedicated recordings exist.
    // -----------------------------------------------------------------------
    {
      type: 'featureTabs',
      id: 'inside',
      title: 'A Closer Look Inside Sales CRM Software',
      lead: "NNC Digital's Sales CRM brings lead capture, pipeline tracking, forecasting and WhatsApp selling into one workspace. Our Sales Management CRM and Sales Pipeline Management Software help teams move more deals to close.",
      cta: { label: 'Book a Demo', href: '#start', trial: true },
      tabs: [
        {
          key: 'leads',
          label: 'Lead Management',
          title: 'Capture Every Lead with Lead Management CRM',
          body: "Bring every enquiry — WhatsApp, forms, calls, ads, walk-ins — into one inbox with NNC Digital's Lead Management Software. Assign owners, tag sources and schedule the first follow-up before the lead goes cold.",
          bullets: [
            'Capture leads from WhatsApp, web forms, phone and ads',
            'Auto-assign enquiries to the right sales rep',
            'Track source attribution and lead quality',
          ],
          media: { type: 'component', name: 'salesLeadInbox' },
        },
        {
          key: 'pipeline',
          label: 'Sales Pipeline',
          title: 'Move Every Deal Forward with Sales Pipeline CRM',
          body: "Track every opportunity by stage, value and owner with NNC Digital's Sales Pipeline Management Software. See what is closing this week and what is slipping, in one visual board.",
          bullets: [
            'Drag-and-drop deal stages tailored to your sales motion',
            'Weighted pipeline value by stage and probability',
            'Deal owner, value and age visible at a glance',
          ],
          media: { type: 'component', name: 'salesPipeline' },
        },
        {
          key: 'forecast',
          label: 'Forecasting',
          title: 'Forecast Revenue with Sales Forecasting CRM',
          body: "Read your live pipeline and project revenue 3, 6 and 12 months out with NNC Digital's Sales Forecasting CRM. Plan hiring, cash and targets with numbers your team actually works from.",
          bullets: [
            'Revenue forecasts updated live from pipeline changes',
            'Best-case vs committed vs worst-case scenario views',
            'Team-level target tracking against monthly quotas',
          ],
          media: { type: 'component', name: 'salesForecast' },
        },
        {
          key: 'whatsapp',
          label: 'WhatsApp Selling',
          title: 'Sell on WhatsApp with Sales CRM',
          body: "Reply, broadcast, qualify and follow up directly from the deal with NNC Digital's WhatsApp Sales CRM. Every message is logged against the lead so the next rep picks up where the last one left off.",
          bullets: [
            'Two-way WhatsApp inbox linked to every deal',
            'Template replies and quote-sharing in one tap',
            'Broadcast campaigns and lead-qualifying auto-replies',
          ],
          media: { type: 'component', name: 'salesWhatsApp' },
        },
      ],
    },

    // -----------------------------------------------------------------------
    // 3-up benefit cards with image backgrounds.
    // -----------------------------------------------------------------------
    {
      type: 'featureGrid',
      flat: true,
      title: 'Sales CRM Software Built for the Way Sales Teams Work',
      lead: [
        "NNC Digital's Sales CRM simplifies lead capture, pipeline tracking and sales reporting.",
        'Our Sales Management CRM combines Deal Management Software, WhatsApp Sales CRM and Sales Forecasting CRM in one platform.',
      ],
      items: [
        {
          icon: 'pipeline',
          title: 'One Pipeline for Every Deal',
          body: 'Track every opportunity by stage, value and owner with Sales Pipeline Management Software — the day starts with what to chase today.',
          image: '/Sales/card1.png',
          imageAlt: 'A sales rep moving a deal across stages of the pipeline',
        },
        {
          icon: 'whatsapp',
          title: 'Close Deals on WhatsApp',
          body: 'Reply, share quotes and book meetings on WhatsApp with CRM with WhatsApp Integration for Sales — every message logged against the deal.',
          image: '/Sales/card2.png',
          imageAlt: 'A WhatsApp conversation attached to an open sales deal',
        },
        {
          icon: 'forecast',
          title: 'Know What Next Quarter Looks Like',
          body: 'Read your live pipeline and project revenue 3, 6 and 12 months ahead with Sales Forecasting CRM — plan hiring and cash with confidence.',
          image: '/Sales/card3.png',
          imageAlt: 'A sales manager reviewing live revenue forecasts',
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Upgrade split — "Growing beyond? Meet full NNC CRM"
    // -----------------------------------------------------------------------
    {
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
    },

    // -----------------------------------------------------------------------
    // "Get started" 3-up CTA block (Book / Talk / Watch) — same pattern as
    // Small Business CRM and Car Studio CRM.
    // -----------------------------------------------------------------------
    {
      type: 'cards',
      title: 'Three Simple Ways to Get Started with Sales CRM',
      lead: [
        "Explore NNC Digital's Sales CRM through a personalized walkthrough, expert consultation or recorded product demonstration.",
        'Discover how our Sales Pipeline CRM supports lead management, pipeline tracking, forecasting and WhatsApp selling.',
      ],
      items: [
        {
          icon: 'rocket',
          title: 'Book a Demo',
          body: 'Schedule a 30-minute walkthrough of our Sales Management CRM using your sales workflow.',
          href: '#start',
        },
        {
          icon: 'phone',
          title: 'Talk to an Expert',
          body: 'Discuss your team structure and find the right Sales CRM plan for lead management and pipeline tracking.',
          href: '/company/contact',
        },
        {
          icon: 'help',
          title: 'Watch a Demo',
          body: 'Explore our Sales Pipeline CRM features — lead capture, deal stages, forecasting and WhatsApp selling.',
          href: '#demo',
        },
      ],
    },

    // -----------------------------------------------------------------------
    // FAQ
    // -----------------------------------------------------------------------
    {
      type: 'faq',
      title: 'Sales CRM – Frequently Asked Questions',
      lead: "Find answers about NNC Digital's Sales CRM, sales management features, WhatsApp selling and pricing.",
      items: [
        {
          q: 'What is a Sales CRM?',
          a: "A Sales CRM helps sales teams capture leads, manage deals, schedule follow-ups and monitor opportunities. NNC Digital's Sales Management CRM centralizes sales activities, customer information and team performance in one platform.",
        },
        {
          q: 'How is NNC Sales CRM different from the full NNC CRM?',
          a: "NNC Digital's Sales CRM focuses on lead capture, sales pipeline tracking, forecasting and WhatsApp selling. The full NNC CRM adds invoicing, service management and additional modules for cross-functional business operations.",
        },
        {
          q: 'Does NNC Sales CRM support WhatsApp conversations?',
          a: "Yes. Our WhatsApp Sales CRM and CRM with WhatsApp Integration for Sales keep buyer communication linked to each lead and deal — every message is stored against the record so no handover loses context.",
        },
        {
          q: 'Can I forecast sales revenue with NNC Sales CRM?',
          a: 'Yes. Our Sales Forecasting CRM supports revenue projections for 3, 6 and 12 months. Sales Performance Tracking and Sales Reporting Software help managers monitor team targets and make informed planning decisions.',
        },
        {
          q: 'How quickly can my team start using NNC Sales CRM?',
          a: "Most sales teams go live in a single day. NNC Digital's Easy-to-Use Sales CRM supports CSV lead imports, pipeline configuration and team training in one onboarding session.",
        },
      ],
    },
  ],

  // Final CTA band rendered by MarketingPage's CtaBand.
  cta: {
    title: 'Grow Your Sales with NNC Sales CRM',
    sub: [
      "Manage leads, sales pipelines, deals, forecasts and customer follow-ups with NNC Digital's Sales CRM.",
      'Our Sales Management CRM combines Lead Management CRM, Sales Follow-Up CRM, Sales Forecasting CRM and WhatsApp Sales CRM to simplify sales operations.',
      'Start your free 30-day trial. No credit card required.',
    ],
    primary: { label: 'Book a Demo', href: '#start' },
    secondary: { label: "See What's Inside", href: '#inside' },
  },
}

export default function Page() {
  return <MarketingPage page={{ ...PAGE, schema: PRODUCT_SCHEMA }} />
}
