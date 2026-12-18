import ManufacturingKeywordPage, { buildMetadata } from '@/components/manufacturing/ManufacturingKeywordPage'

const SLUG = 'manufacturing-crm-software'

export const metadata = buildMetadata(SLUG)

export default function Page() {
  return <ManufacturingKeywordPage slug={SLUG} />
}
