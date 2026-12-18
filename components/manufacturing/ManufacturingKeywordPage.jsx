import MarketingPage from '@/components/marketing/MarketingPage'
import { manufacturingPages } from '@/data/manufacturingPages'
import { softwareApplication } from '@/lib/schema'
import { SITE_URL } from '@/lib/site'

// Shared shell for every Manufacturing CRM keyword landing page.
// Same pattern as SmallBusinessKeywordPage — one slug → one entry in
// data/manufacturingPages.js → one route file at app/<slug>/page.js.

export function buildMetadata(slug) {
  const page = manufacturingPages[slug]
  if (!page) return {}
  const url = `${SITE_URL}/${slug}/`
  const canonical = page.canonical || url
  const image = {
    url: `${SITE_URL}/og/${slug}.png`,
    width: 1200,
    height: 630,
    alt: page.metaTitle,
  }
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      type: 'website',
      locale: 'en_IN',
      siteName: 'NNC Manufacturing CRM',
      url: canonical,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.metaTitle,
      description: page.metaDescription,
      images: [image.url],
    },
  }
}

export default function ManufacturingKeywordPage({ slug }) {
  const page = manufacturingPages[slug]
  if (!page) return null
  const schema = softwareApplication({
    name: page.productName || 'NNC Manufacturing CRM',
    description: page.metaDescription,
    url: `/${slug}/`,
  })
  return <MarketingPage page={{ ...page, schema }} />
}
