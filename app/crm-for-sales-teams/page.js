import IndustryCrmKeywordPage, { buildMetadata } from '@/components/industryCrm/IndustryCrmKeywordPage'

const SLUG = 'crm-for-sales-teams'

export const metadata = buildMetadata(SLUG)

export default function Page() {
  return <IndustryCrmKeywordPage slug={SLUG} />
}
