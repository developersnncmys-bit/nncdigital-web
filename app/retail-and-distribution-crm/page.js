import IndustryCrmKeywordPage, { buildMetadata } from '@/components/industryCrm/IndustryCrmKeywordPage'

const SLUG = 'retail-and-distribution-crm'

export const metadata = buildMetadata(SLUG)

export default function Page() {
  return <IndustryCrmKeywordPage slug={SLUG} />
}
