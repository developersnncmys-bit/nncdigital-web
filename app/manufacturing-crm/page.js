import IndustryCrmKeywordPage, { buildMetadata } from '@/components/industryCrm/IndustryCrmKeywordPage'

const SLUG = 'manufacturing-crm'

export const metadata = buildMetadata(SLUG)

export default function Page() {
  return <IndustryCrmKeywordPage slug={SLUG} />
}
