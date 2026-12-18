import ManufacturingKeywordPage, { buildMetadata } from '@/components/manufacturing/ManufacturingKeywordPage'

const SLUG = 'best-crm-for-manufacturing-companies'

export const metadata = buildMetadata(SLUG)

export default function Page() {
  return <ManufacturingKeywordPage slug={SLUG} />
}
