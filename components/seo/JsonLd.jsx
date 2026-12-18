// Renders one or more JSON-LD nodes as a single <script type="application/ld+json">
// using @graph. Null/undefined entries are dropped so callers can pass
// conditional values without pre-filtering.
export default function JsonLd({ data }) {
  const graph = (Array.isArray(data) ? data : [data]).filter(Boolean)
  if (!graph.length) return null
  const payload = graph.length === 1
    ? { '@context': 'https://schema.org', ...graph[0] }
    : { '@context': 'https://schema.org', '@graph': graph }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  )
}
