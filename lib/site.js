// Single source of truth for the production origin.
// Used by metadataBase, canonical tags, og:url, robots.txt and sitemap.xml so
// they can never drift apart. Override per environment with NEXT_PUBLIC_SITE_URL.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nncdigital.co.in').replace(
  /\/$/,
  ''
)

// True ONLY when deployed to the production domain. Any other host (localhost,
// Vercel preview, custom staging URL set via NEXT_PUBLIC_SITE_URL) is treated
// as non-production and gets a sitewide noindex. This is what guarantees that
// staging stays private while the live site is fully indexable.
export const IS_LIVE = /nncdigital\.co\.in$/i.test(new URL(SITE_URL).hostname)

// Launch-ready, indexable routes. On the LIVE domain these are allowed in
// robots.txt and listed in sitemap.xml. On staging, the sitewide disallow in
// robots.js still blocks them (the per-page `index: false` is skipped only
// when IS_LIVE is true).
//
// Pages NOT in this list that should also stay noindex on live keep their own
// explicit `robots: { index: false, follow: false }` metadata override — e.g.
// /net-zero-crm (stub), /features/*, /thank-you.
export const INDEXABLE_PREFIXES = [
  // Home + core marketing
  '/',
  '/pricing',
  '/small-business-crm',
  '/car-studio-crm',
  '/sales-crm',
  '/blog',
  '/blog/best-crm-software-in-india-2026',
  '/blog/lead-management-software-sales-follow-ups',
  '/blog/crm-software-with-whatsapp-integration',
  '/case-studies',
  '/case-studies/travel-agency-multi-branch',
  '/case-studies/training-institute-multi-center',
  '/case-studies/small-business-whatsapp-first',
  '/case-studies/manufacturing-order-to-cash',
  '/case-studies/service-business-renewals',
  '/case-studies/retail-distribution-collections',
  '/industries',
  '/industries/sales-teams',
  '/industries/service-businesses',
  '/industries/manufacturing',
  '/industries/retail',
  '/industries/healthcare',
  '/industries/education',
  '/industries/real-estate',
  // Live products
  '/multi-center-training-institutes-crm',
  // Small Business CRM — flagship + 11 keyword landing pages (approved 2026-12-14)
  '/small-business-crm',
  '/small-business-crm-software',
  '/best-crm-software-for-small-businesses',
  '/small-business-crm-software-in-india',
  '/affordable-crm-software-for-small-businesses',
  '/small-business-management-software',
  '/customer-management-software-for-small-businesses',
  '/crm-software-for-startups',
  '/lead-management-software-for-small-businesses',
  '/sales-crm-for-small-businesses',
  '/all-in-one-crm-software-for-small-businesses',
  '/small-business-crm-with-whatsapp-integration',
  // Car Studio CRM — flagship + 11 keyword landing pages (approved 2026-12-14)
  '/car-studio-crm',
  '/car-detailing-crm-software',
  '/car-detailing-management-software',
  '/car-detailing-software-in-india',
  '/automotive-crm-software',
  '/car-studio-management-software',
  '/car-wash-management-software',
  '/auto-detailing-business-software',
  '/car-detailing-booking-software',
  '/car-detailing-billing-software',
  '/crm-software-for-car-detailing-businesses',
  '/car-detailing-business-management-software',
  // Sales CRM — flagship + 12 keyword landing pages (approved 2026-12-14)
  '/sales-crm',
  '/sales-crm-software',
  '/sales-crm-software-in-india',
  '/best-sales-crm-software',
  '/sales-management-software',
  '/sales-pipeline-management-software',
  '/sales-lead-management-software',
  '/sales-automation-software',
  '/sales-tracking-software',
  '/crm-software-for-sales-teams',
  '/sales-forecasting-software',
  '/sales-crm-software-for-small-businesses',
  '/best-sales-crm-software-in-india',
  // CRM by Industry — 7 dedicated keyword landing pages (approved 2026-12-18)
  // Travel + Training reuse their existing product pages (/travel-crm/, /multi-center-training-institutes-crm/)
  '/manufacturing-crm',
  '/crm-for-sales-teams',
  '/crm-for-service-businesses',
  '/retail-and-distribution-crm',
  '/healthcare-crm',
  '/education-crm',
  '/real-estate-crm',
  // Manufacturing keyword pilot paused 2026-12-18 — revive by uncommenting
  // '/manufacturing-crm-software',
  // '/best-crm-for-manufacturing-companies',
  // '/crm-software-for-manufacturers',
  // '/b2b-manufacturing-crm',
  // '/manufacturing-sales-crm',
  // '/manufacturing-order-management-software',
  // '/manufacturing-lead-management-software',
  // '/crm-for-small-manufacturing-businesses',
  // '/industrial-crm-software',
  // Travel CRM — flagship + keyword siblings
  '/travel-crm',
  '/travel-crm-software',
  '/travel-agency-crm',
  '/travel-agency-crm-software',
  '/crm-for-travel-agencies',
  '/travel-agent-crm',
  '/travel-agent-software',
  '/travel-management-software',
  '/tour-operator-crm',
  '/tour-operator-crm-software',
  '/crm-for-tour-operators',
  '/travel-quotation-software',
  '/travel-itinerary-software',
]
