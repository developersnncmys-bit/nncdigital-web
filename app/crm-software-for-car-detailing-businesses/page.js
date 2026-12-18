import CarStudioKeywordPage, { buildMetadata } from '@/components/carStudio/CarStudioKeywordPage'

const SLUG = 'crm-software-for-car-detailing-businesses'

export const metadata = buildMetadata(SLUG)

export default function Page() {
  return <CarStudioKeywordPage slug={SLUG} />
}
