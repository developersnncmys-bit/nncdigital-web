import SalesKeywordPage, { buildMetadata } from '@/components/sales/SalesKeywordPage'

const SLUG = 'sales-automation-software'

export const metadata = buildMetadata(SLUG)

export default function Page() {
  return <SalesKeywordPage slug={SLUG} />
}
