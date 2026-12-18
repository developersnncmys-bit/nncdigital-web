import CarStudioKeywordPage, { buildMetadata } from '@/components/carStudio/CarStudioKeywordPage'

const SLUG = 'car-detailing-business-management-software'

export const metadata = buildMetadata(SLUG)

export default function Page() {
  return <CarStudioKeywordPage slug={SLUG} />
}
