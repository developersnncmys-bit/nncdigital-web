import IndustryCrmKeywordPage, { buildMetadata } from '@/components/industryCrm/IndustryCrmKeywordPage'

const SLUG = 'real-estate-crm'

export const metadata = buildMetadata(SLUG)

export default function Page() {
  return <IndustryCrmKeywordPage slug={SLUG} />
}
