/** Default meta description when a route has no custom copy. */
export const DEFAULT_SITE_DESCRIPTION =
  'Eurocert Inspection Services — certification, inspection, CE marking, ISO standards, food safety, social audits, sustainability and training across India and global operations.'

const ROUTE_META = {
  '/': {
    title: 'EUROCERT | Inspection & Certification Services',
    description:
      'Eurocert Asia — inspection, certification, CE marking, management systems and food safety. Trusted partner for ISO, GFSI, social audits and sustainability.',
  },
  '/about': {
    title: 'EUROCERT | About Us',
    description: 'Learn about Eurocert Inspection Services — our mission, accreditation, global presence and commitment to quality certification.',
  },
  '/contact': {
    title: 'EUROCERT | Contact Us',
    description: 'Contact Eurocert for certification enquiries, quotes and support. Offices in India with global reach.',
  },
  '/accreditations': {
    title: 'EUROCERT | Accreditations',
    description: 'Eurocert accreditations and recognitions — demonstrating competence and impartiality in certification and inspection services.',
  },
  '/ce-certification': {
    title: 'EUROCERT | CE Certification',
    description: 'CE marking and CE certification for products sold in the European Economic Area — conformity assessment and technical support.',
  },
  '/food-certification': {
    title: 'EUROCERT | Food Safety Certification',
    description: 'Food safety certification schemes including FSSC, BRC, HACCP, GlobalGAP and ISO 22000 for the food industry.',
  },
  '/social-audits': {
    title: 'EUROCERT | Social Audits & Responsibility',
    description: 'Social compliance audits — Sedex, SA8000, SMETA, WRAP and related ethical trade and labour standards.',
  },
  '/sustainability': {
    title: 'EUROCERT | Sustainability & ESG',
    description: 'Sustainability and ESG certification services — carbon footprint, sustainability reporting and environmental standards.',
  },
  '/management-systems': {
    title: 'EUROCERT | ISO Management Systems',
    description: 'ISO management system certification — ISO 9001, 14001, 45001, 27001, 22000 and more.',
  },
  '/product-catalogue': {
    title: 'EUROCERT | Product Catalogue',
    description: 'Browse Eurocert certification services and standards — product catalogue and quotation requests.',
  },
  '/grievance': {
    title: 'EUROCERT | Grievance Redressal',
    description: 'Submit a confidential grievance, complaint or suggestion to Eurocert. Appeals and redressal process.',
  },
  '/training': {
    title: 'EUROCERT | Training',
    description: 'Eurocert training courses on standards, certification, food safety and management systems.',
  },
  '/privacy-policy': {
    title: 'EUROCERT | Privacy Policy',
    description: 'Eurocert privacy policy — how we collect, use and protect personal data.',
  },
  '/certified-clients': {
    title: 'EUROCERT | Certified Clients',
    description: 'Eurocert certified clients and certified organisations worldwide.',
  },
  '/post': {
    title: 'EUROCERT | Article',
    description: 'Eurocert news and insights on certification, standards and compliance.',
  },
}

function slugToTitle(pathname) {
  if (pathname === '/') return 'Home'
  const last = pathname.split('/').filter(Boolean).pop() || 'Page'
  return last
    .split('-')
    .map((w) => {
      const lower = w.toLowerCase()
      if (lower === 'iso') return 'ISO'
      if (lower === 'en') return 'EN'
      if (lower === 'bs') return 'BS'
      if (/^\d+$/.test(w)) return w
      return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
    })
    .join(' ')
}

/**
 * @param {string} pathname — from useLocation().pathname
 */
export function getRouteMeta(pathname) {
  const normalized =
    pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
  if (ROUTE_META[normalized]) {
    return ROUTE_META[normalized]
  }
  if (normalized.startsWith('/post/')) {
    return ROUTE_META['/post']
  }
  return {
    title: `EUROCERT | ${slugToTitle(normalized)}`,
    description: DEFAULT_SITE_DESCRIPTION,
  }
}
