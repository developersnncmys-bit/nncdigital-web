import SmallBusinessKeywordPage, { buildMetadata } from '@/components/smallBusiness/SmallBusinessKeywordPage'

const SLUG = 'small-business-crm-software-in-india'

export const metadata = buildMetadata(SLUG)

export default function Page() {
  return <SmallBusinessKeywordPage slug={SLUG} />
}
