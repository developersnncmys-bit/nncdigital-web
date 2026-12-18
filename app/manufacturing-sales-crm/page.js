import ManufacturingKeywordPage, { buildMetadata } from '@/components/manufacturing/ManufacturingKeywordPage'

const SLUG = 'manufacturing-sales-crm'

export const metadata = buildMetadata(SLUG)

export default function Page() {
  return <ManufacturingKeywordPage slug={SLUG} />
}
