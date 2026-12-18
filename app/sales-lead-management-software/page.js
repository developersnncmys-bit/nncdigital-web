import SalesKeywordPage, { buildMetadata } from '@/components/sales/SalesKeywordPage'

const SLUG = 'sales-lead-management-software'

export const metadata = buildMetadata(SLUG)

export default function Page() {
  return <SalesKeywordPage slug={SLUG} />
}
