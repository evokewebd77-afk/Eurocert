/**
 * Canonical site URL for SEO (sitemap, canonical, Open Graph).
 * Set NEXT_PUBLIC_SITE_URL in .env for production (e.g. https://www.eurocert.asia).
 */
export const SITE_URL = (
  typeof process !== 'undefined' && process.env.NEXT_PUBLIC_SITE_URL
    ? process.env.NEXT_PUBLIC_SITE_URL
    : 'https://www.eurocert.asia'
).replace(/\/$/, '')

export const DEFAULT_OG_IMAGE =
  'https://i0.wp.com/www.eurocert.asia/wp-content/uploads/2020/06/cropped-LOGO_EUROCERT_v2-2.png?fit=12691181&ssl=1'

/** Used in metadata author / creator / publisher fields */
export const SITE_LEGAL_NAME = 'Eurocert Inspection Services Private Limited'

/** Broad keywords for meta keywords tag (minor ranking signal; helps audit tools). */
export const SITE_DEFAULT_KEYWORDS = [
  'Eurocert',
  'Eurocert Asia',
  'ISO certification',
  'CE marking',
  'food safety certification',
  'FSSC 22000',
  'BRCGS',
  'GFSI',
  'social audits',
  'Sedex',
  'SMETA',
  'SA8000',
  'inspection services',
  'certification body',
  'India',
  'management systems',
  'ISO 9001',
  'ISO 14001',
  'ISO 45001',
]
