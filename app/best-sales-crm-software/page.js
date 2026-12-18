import SalesKeywordPage, { buildMetadata } from '@/components/sales/SalesKeywordPage'

const SLUG = 'best-sales-crm-software'

export const metadata = buildMetadata(SLUG)

export default function Page() {
  return <SalesKeywordPage slug={SLUG} />
}
