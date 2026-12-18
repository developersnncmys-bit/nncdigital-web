import BlogIndex from '@/components/blog/BlogIndex'
import JsonLd from '@/components/seo/JsonLd'
import { POSTS_SORTED } from '@/data/blog'
import { breadcrumbList, itemList } from '@/lib/schema'

export const metadata = {
  title: 'Blog | NNC Digital',
  description:
    'Short reads on the sales process, WhatsApp-first workflows and what we learn running NNC CRM for real teams.',
  alternates: { canonical: '/blog/' },
}

const SCHEMA = [
  breadcrumbList([
    { label: 'Home', href: '/' },
    { label: 'Blog' },
  ]),
  itemList({
    name: 'NNC Digital Blog',
    items: POSTS_SORTED.map((p) => ({
      url: `/blog/${p.slug}/`,
      name: p.metaTitle || p.title,
    })),
  }),
]

export default function Page() {
  return (
    <>
      <JsonLd data={SCHEMA} />
      <BlogIndex posts={POSTS_SORTED} />
    </>
  )
}
