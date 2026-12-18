import SmallBusinessKeywordPage, { buildMetadata } from '@/components/smallBusiness/SmallBusinessKeywordPage'

const SLUG = 'crm-software-for-startups'

export const metadata = buildMetadata(SLUG)

export default function Page() {
  return <SmallBusinessKeywordPage slug={SLUG} />
}
