import { getRouteMeta } from '@/seo/routeMeta'
import {
  SITE_URL,
  DEFAULT_OG_IMAGE,
  SITE_LEGAL_NAME,
  SITE_DEFAULT_KEYWORDS,
} from '@/seo/siteConfig'

export function buildPageMetadata(pathname) {
  const m = getRouteMeta(pathname)
  const absoluteUrl = `${SITE_URL}${pathname === '/' ? '' : pathname}`
  return {
    title: m.title,
    description: m.description,
    keywords: SITE_DEFAULT_KEYWORDS,
    authors: [{ name: SITE_LEGAL_NAME, url: SITE_URL }],
    creator: SITE_LEGAL_NAME,
    publisher: SITE_LEGAL_NAME,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: { canonical: absoluteUrl },
    openGraph: {
      title: m.title,
      description: m.description,
      url: absoluteUrl,
      siteName: 'Eurocert',
      locale: 'en_IN',
      type: 'website',
      images: [{ url: DEFAULT_OG_IMAGE, alt: SITE_LEGAL_NAME }],
    },
    twitter: {
      card: 'summary_large_image',
      title: m.title,
      description: m.description,
      images: [DEFAULT_OG_IMAGE],
    },
  }
}
