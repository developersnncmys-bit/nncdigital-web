import styles from './KeywordCloud.module.css'
import { salesPages } from '@/data/salesPages'
import { travelPages, travelPageSlugs } from '@/data/travelPages'
import { carStudioPages, carStudioPageSlugs } from '@/data/carStudioPages'
import { smallBusinessPages, smallBusinessPageSlugs } from '@/data/smallBusinessPages'
// Manufacturing keyword pages paused 2026-12-18 — revive by uncommenting
// the import + manufacturingLinks + manufacturing group below.
// import { manufacturingPages, manufacturingPageSlugs } from '@/data/manufacturingPages'

// Sitewide keyword interlinking block. Renders just above the Footer on every
// page via SiteChrome. The goal is SEO: distribute PageRank to every keyword
// landing page, and keep Googlebot aware of the full URL inventory on every
// crawl. Pattern mirrors the dense keyword cloud used on
// nakshatranamahacreations.com, with category pills and pipe-separated links.
//
// Keep each category's link list in sync with:
//  - INDEXABLE_PREFIXES in lib/site.js (what Google is allowed to see)
//  - The actual page data files (salesPages, travelPages, data/pages.js)

// "sales crm software" → "Sales CRM Software". Keeps CRM uppercase.
const titleCase = (kw) =>
  kw
    .split(' ')
    .map((w) => {
      if (w === 'crm') return 'CRM'
      if (w === 'b2b') return 'B2B'
      if (w === 'in') return 'in'
      if (w === 'for') return 'for'
      if (w === 'of') return 'of'
      return w[0].toUpperCase() + w.slice(1)
    })
    .join(' ')

// Keyword page link lists. Sales + Travel are driven from the data files so
// adding a new keyword page automatically shows up here. Industries and the
// business-size products are hand-listed because their labels are their own
// product names, not URL-derived keywords.

const SALES_SLUGS_ORDERED = [
  'sales-crm-software',
  'sales-crm-software-in-india',
  'best-sales-crm-software',
  'best-sales-crm-software-in-india',
  'sales-management-software',
  'sales-pipeline-management-software',
  'sales-lead-management-software',
  'sales-automation-software',
  'sales-tracking-software',
  'sales-forecasting-software',
  'crm-software-for-sales-teams',
  'sales-crm-software-for-small-businesses',
]

const TRAVEL_SLUGS_ORDERED = travelPageSlugs

const CAR_STUDIO_SLUGS_ORDERED = carStudioPageSlugs

const SMALL_BUSINESS_SLUGS_ORDERED = smallBusinessPageSlugs

const INDUSTRY_LINKS = [
  { label: 'CRM for Sales Teams', href: '/crm-for-sales-teams/' },
  { label: 'CRM for Service Businesses', href: '/crm-for-service-businesses/' },
  { label: 'Manufacturing CRM', href: '/manufacturing-crm/' },
  { label: 'Retail and Distribution CRM', href: '/retail-and-distribution-crm/' },
  { label: 'Healthcare CRM', href: '/healthcare-crm/' },
  { label: 'Education CRM', href: '/education-crm/' },
  { label: 'Real Estate CRM', href: '/real-estate-crm/' },
  { label: 'Travel and Tourism CRM', href: '/travel-crm/' },
  { label: 'Training Institutes CRM', href: '/multi-center-training-institutes-crm/' },
]

const PRODUCT_LINKS = [
  { label: 'NNC CRM Platform', href: '/' },
  { label: 'Sales CRM', href: '/sales-crm/' },
  { label: 'Travel CRM', href: '/travel-crm/' },
  { label: 'Small Business CRM', href: '/small-business-crm/' },
  { label: 'Multi-Center Training Institutes CRM', href: '/multi-center-training-institutes-crm/' },
  { label: 'Car Studio CRM', href: '/car-studio-crm/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Industries', href: '/industries/' },
  { label: 'Case Studies', href: '/case-studies/' },
  { label: 'Blog', href: '/blog/' },
]

// Build the link-list for each group. Each item: { label, href }.
const salesLinks = SALES_SLUGS_ORDERED.map((slug) => {
  const p = salesPages[slug]
  if (!p) return null
  return { label: titleCase(p.keyword), href: `/${slug}/` }
}).filter(Boolean)

const travelLinks = TRAVEL_SLUGS_ORDERED.map((slug) => {
  const p = travelPages[slug]
  if (!p) return null
  return { label: titleCase(p.keyword), href: `/${slug}/` }
}).filter(Boolean)

const carStudioLinks = CAR_STUDIO_SLUGS_ORDERED.map((slug) => {
  const p = carStudioPages[slug]
  if (!p) return null
  return { label: titleCase(p.keyword), href: `/${slug}/` }
}).filter(Boolean)

const smallBusinessLinks = SMALL_BUSINESS_SLUGS_ORDERED.map((slug) => {
  const p = smallBusinessPages[slug]
  if (!p) return null
  return { label: titleCase(p.keyword), href: `/${slug}/` }
}).filter(Boolean)

// const manufacturingLinks = manufacturingPageSlugs.map((slug) => {
//   const p = manufacturingPages[slug]
//   if (!p) return null
//   return { label: titleCase(p.keyword), href: `/${slug}/` }
// }).filter(Boolean)

// Pill colors are 4 shades of the brand navy family (see KeywordCloud.module.css
// for the hex values). Kept inside the palette instead of inventing new hues.
const GROUPS = [
  { key: 'sales', pill: 'Sales CRM Software', color: 'navyDeep', links: salesLinks },
  { key: 'travel', pill: 'Travel CRM Software', color: 'navy', links: travelLinks },
  { key: 'carStudio', pill: 'Car Detailing CRM', color: 'navySoft', links: carStudioLinks },
  { key: 'smallBusiness', pill: 'Small Business CRM', color: 'navyBright', links: smallBusinessLinks },
  // { key: 'manufacturing', pill: 'Manufacturing CRM', color: 'navySoft', links: manufacturingLinks },
  { key: 'industries', pill: 'CRM by Industry', color: 'navyDeep', links: INDUSTRY_LINKS },
  { key: 'products', pill: 'Explore NNC Digital', color: 'navy', links: PRODUCT_LINKS },
]

export default function KeywordCloud() {
  return (
    <section className={styles.cloud} aria-label="Browse NNC Digital CRM solutions">
      <div className={`container ${styles.inner}`}>
        {GROUPS.map((g) => (
          <div key={g.key} className={styles.row}>
            <span className={`${styles.pill} ${styles[`pill_${g.color}`]}`}>{g.pill}</span>
            <span className={styles.links}>
              {g.links.map((l, i) => (
                <span key={l.href}>
                  <a href={l.href} className={styles.link}>
                    {l.label}
                  </a>
                  {i < g.links.length - 1 && <span className={styles.sep} aria-hidden="true"> | </span>}
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
