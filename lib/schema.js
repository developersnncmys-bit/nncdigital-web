// JSON-LD schema builders for structured data.
//
// The sitewide @graph (Organization + generic SoftwareApplication + home-page
// FAQPage) is emitted by components/layout/SiteChrome.jsx. Per-page schemas —
// BreadcrumbList, FAQPage for pages with real FAQ blocks, per-product
// SoftwareApplication, BlogPosting, Article, ItemList — are composed from the
// builders here and rendered via components/seo/JsonLd.jsx.
//
// Every builder returns a plain object (no @context — JsonLd.jsx attaches it
// once per script tag, which is also valid when multiple blocks are emitted).
import { SITE_URL } from '@/lib/site'

const abs = (path) => {
  if (!path) return SITE_URL
  if (/^https?:\/\//i.test(path)) return path
  return `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`
}

// BreadcrumbList from the page's `breadcrumb` array, which is already the
// source of truth for the visual trail (see MarketingPage + Breadcrumbs).
// Each entry: { label, href? }. The last entry typically has no href.
export function breadcrumbList(items) {
  if (!items?.length) return null
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.label,
      ...(it.href ? { item: abs(it.href) } : {}),
    })),
  }
}

// FAQPage from an array of { q, a } — matches the FAQ block shape used by
// MarketingPage and the industries / products / case-studies data.
export function faqPage(items) {
  if (!items?.length) return null
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  }
}

// Per-product SoftwareApplication. Complements the sitewide generic one by
// declaring each CRM product as its own application with its own Offer.
export function softwareApplication({ name, description, url, price, priceCurrency = 'INR', priceNote }) {
  return {
    '@type': 'SoftwareApplication',
    name,
    description,
    url: abs(url),
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    publisher: { '@id': `${SITE_URL}/#org` },
    ...(price
      ? {
          offers: {
            '@type': 'Offer',
            price: String(price),
            priceCurrency,
            ...(priceNote ? { description: priceNote } : {}),
          },
        }
      : {}),
  }
}

// BlogPosting from the POSTS catalog shape in data/blog.js.
export function blogPosting(post) {
  const url = abs(`/blog/${post.slug}/`)
  return {
    '@type': 'BlogPosting',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: { '@type': 'Organization', name: post.author?.name || 'NNC Digital' },
    publisher: { '@id': `${SITE_URL}/#org` },
    ...(post.cover?.src ? { image: abs(post.cover.src) } : {}),
    url,
  }
}

// Article schema for case-study child pages. They are representative scenarios
// (labelled so in the hero lead) — the Article type with articleSection
// "Case Studies" matches the content honestly without implying a verified
// customer win the Review type would.
export function article({ title, description, url, image }) {
  return {
    '@type': 'Article',
    headline: title,
    description,
    articleSection: 'Case Studies',
    author: { '@id': `${SITE_URL}/#org` },
    publisher: { '@id': `${SITE_URL}/#org` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': abs(url) },
    ...(image ? { image: abs(image) } : {}),
    url: abs(url),
  }
}

// ItemList for index pages (blog, case-studies). `items` is [{ url, name }].
export function itemList({ name, items }) {
  return {
    '@type': 'ItemList',
    name,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: abs(it.url),
      name: it.name,
    })),
  }
}
