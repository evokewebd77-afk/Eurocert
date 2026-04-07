import Providers from './providers'
import { SITE_URL } from '@/seo/siteConfig'
import '../index.css'

export const metadata = {
  metadataBase: new URL(SITE_URL),
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
