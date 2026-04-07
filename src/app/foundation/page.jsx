import Foundation from '@/Foundation'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/foundation')

export default function Page() {
  return <Foundation />
}
