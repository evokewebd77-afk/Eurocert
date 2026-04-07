import ContactUs from '@/ContactUs'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/contact')

export default function Page() {
  return <ContactUs />
}
