import ManufacturingKeywordPage, { buildMetadata } from '@/components/manufacturing/ManufacturingKeywordPage'

const SLUG = 'crm-for-small-manufacturing-businesses'

export const metadata = buildMetadata(SLUG)

export default function Page() {
  return <ManufacturingKeywordPage slug={SLUG} />
}
