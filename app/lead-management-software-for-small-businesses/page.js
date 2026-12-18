import SmallBusinessKeywordPage, { buildMetadata } from '@/components/smallBusiness/SmallBusinessKeywordPage'

const SLUG = 'lead-management-software-for-small-businesses'

export const metadata = buildMetadata(SLUG)

export default function Page() {
  return <SmallBusinessKeywordPage slug={SLUG} />
}
