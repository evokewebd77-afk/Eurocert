'use client'

import FoodPageTemplate from '../components/FoodPageTemplate'

const data = {
  heroImage: '/F14.png',
  heroTag: 'Brand Reputation through Compliance Global Standards',
  heroTitle: 'BRCGS',
  heroAccent: 'Certification',
  heroDescription: 'BRCGS Global Food Safety Standard is a GFSI-benchmarked certification recognized by leading retailers worldwide. It demonstrates your organization\'s commitment to product safety, integrity, legality, and quality.',
  introTitle: 'BRCGS Global Standard',
  introAccent: 'for Food Safety',
  introDescription: 'BRCGS (Brand Reputation through Compliance Global Standards), formerly known as BRC, was rebranded in 2019 by the British Retail Consortium. What began as a standard for retailer-branded product suppliers has now evolved into a globally accepted benchmark, with over 30,000 certified sites across 130+ countries.',
  introDescription2: 'The standard provides a structured framework to ensure food safety, quality, and operational excellence across the supply chain. As a GFSI-recognized scheme, it is widely accepted by major retailers in the UK, Europe, and globally. Eurocert Asia supports organizations with gap assessments, implementation guidance, and certification and surveillance audits.',
  introImage: '/bcrg.png',
  introImageFull: true,
  afterIntroImage: '/Gemini_Generated_Image_jbhid6jbhid6jbhi.png',
  whatIsTitle: 'What is BRCGS?',
  whatIsDescription: 'The BRCGS Global Standard for Food Safety defines detailed requirements for food safety management systems, HACCP-based food safety plans, quality management systems, and facility and operational controls. It emphasizes senior management commitment, risk-based thinking, process control and traceability, and staff training and competence. Certification assures stakeholders that your operations meet internationally recognized food safety standards.',
  servicesTag: 'Key BRCGS Requirements',
  servicesTitle: 'BRCGS',
  servicesAccent: 'Certification Areas',
  servicesSubtitle: 'Comprehensive BRCGS Audit and Certification Support',
  services: [
    { icon: 'fa-users', title: 'Senior Management & Continual Improvement', description: 'Strong leadership involvement in food safety culture and continuous improvement systems.' },
    { icon: 'fa-shield-alt', title: 'HACCP-Based Food Safety Plan', description: 'Implementation of a robust HACCP plan covering hazard analysis and critical control points.' },
    { icon: 'fa-clipboard-check', title: 'Food Safety & Quality Management', description: 'Effective documentation, internal audits, and corrective action systems.' },
    { icon: 'fa-building', title: 'Site Standards & Facility Audit', description: 'Evaluation of infrastructure, hygiene, product flow, and environmental controls.' },
    { icon: 'fa-barcode', title: 'Product Control & Traceability', description: 'Comprehensive systems for allergen control, product testing, and traceability.' },
    { icon: 'fa-cogs', title: 'Process Control & Personnel Training', description: 'Ensuring controlled processes and well-trained staff for consistent quality and safety.' }
  ],
  benefitsAccent: 'BRCGS Certification',
  benefits: [
    { icon: 'fa-globe', title: 'Global Recognition', desc: 'Accepted by major retailers worldwide.' },
    { icon: 'fa-certificate', title: 'GFSI Benchmarked', desc: 'Aligned with global food safety requirements.' },
    { icon: 'fa-store', title: 'Market Access', desc: 'Essential for suppliers targeting UK and European markets.' },
    { icon: 'fa-exclamation-triangle', title: 'Risk Reduction', desc: 'Minimizes operational and food safety risks.' },
    { icon: 'fa-chart-line', title: 'Continuous Improvement', desc: 'Enhances efficiency through structured processes.' }
  ],
  whyChooseText: 'Our qualified auditors bring deep industry expertise, offering thorough audits, practical recommendations, and clear and actionable reporting. We focus not just on compliance, but on long-term improvement and value creation.',
  whyEurocertText: 'Eurocert Asia provides end-to-end BRCGS certification support, including pre-audit gap analysis, implementation assistance, certification audits, and ongoing compliance support. With a strong global network and local expertise, we ensure a smooth and reliable certification journey.',
  relatedServices: [
    { title: 'IFS', subtitle: 'International Featured Standards', image: '/F1.png', link: '/food-certification/ifs' },
    { title: 'FSSC 22000', subtitle: 'Food Safety System Certification', image: '/F4.png', link: '/food-certification/fssc-22000' },
    { title: 'HACCP', subtitle: 'Hazard Analysis', image: '/F3.png', link: '/food-certification/haccp' }
  ],
  ctaDescription: 'Start your BRCGS certification journey. Our BRCGS-qualified auditors are ready to guide you through the process with comprehensive support.'
}

export default function BRC() {
  return <FoodPageTemplate data={data} />
}
