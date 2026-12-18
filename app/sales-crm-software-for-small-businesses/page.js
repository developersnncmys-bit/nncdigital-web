import SalesKeywordPage, { buildMetadata } from '@/components/sales/SalesKeywordPage'

const SLUG = 'sales-crm-software-for-small-businesses'

export const metadata = buildMetadata(SLUG)

export default function Page() {
  return <SalesKeywordPage slug={SLUG} />
}
