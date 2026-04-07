import CodeOfConduct from '@/CodeOfConduct'
import { buildPageMetadata } from '@/app/seo/buildMetadata'
export const metadata = buildPageMetadata('/social-audits/code-of-conduct')

export default function Page() {
  return <CodeOfConduct />
}
