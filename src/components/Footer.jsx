'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react';
import { addContact } from '../hooks/useContacts';
import { sendToSheet } from '../utils/sendToSheet';
import { GMAIL_COMPOSE_URL } from '../constants/gmailComposeUrl';

const LOGO_URL = 'https://i0.wp.com/www.eurocert.asia/wp-content/uploads/2020/06/cropped-LOGO_EUROCERT_v2-2.png?fit=12691181&ssl=1';

const expertiseLinks = [
  { label: 'CE Certification', href: '/ce-certification' },
  { label: 'Social Responsibility', href: '/social-audits' },
  { label: 'Food Safety', href: '/food-certification' },
  { label: 'Sustainability', href: '/sustainability' },
  { label: 'GMP+ Certification', href: '/gmp-certification' },
  { label: 'Training', href: '/training' },
];

const policyLinks = [
  { label: 'Foundation', href: '/foundation' },
  { label: 'Child Labour Policy', href: '/child-labour-policy' },
  { label: 'Forced Labour Policy', href: '/forced-labour-policy' },
  { label: 'Quality Policy', href: '/quality-policy' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Clients', href: '/certified-clients' },
  { label: 'Product Catalogue', href: '/product-catalogue' },
  { label: 'Grievance', href: '/grievance' },
];

const socialLinks = [
  { icon: 'fab fa-facebook-f', label: 'Facebook', href: 'https://www.facebook.com/people/Eurocert-Inspection-Services-Pvt-Ltd/100095339032882/' },
  { icon: 'fab fa-instagram', label: 'Instagram', href: 'https://www.instagram.com/euro_cert/' },
  { icon: 'fab fa-linkedin-in', label: 'LinkedIn', href: 'https://www.linkedin.com/company/eurocert-inspection-services-pvt-ltd/' },
  { icon: 'fab fa-x-twitter', label: 'X (Twitter)', href: 'https://x.com/EUROCERT3' },
  { icon: 'fab fa-youtube', label: 'YouTube', href: 'https://www.youtube.com/@eurocert' },
];

function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /** All floating FABs — same gold border + glow as the envelope */
  const floatingFabClass =
    'w-12 h-12 rounded-xl bg-[#030a16] border border-eurogold-400/40 flex items-center justify-center shadow-[0_0_24px_rgba(212,168,67,0.35)] hover:border-eurogold-400 hover:shadow-[0_0_36px_rgba(212,168,67,0.55)] active:shadow-[0_0_28px_rgba(212,168,67,0.45)] transition-all duration-400 group cursor-pointer';
  const floatingFabIconClass = 'text-eurogold-400 text-sm group-hover:text-eurogold-300 transition-colors';
  const phoneNum = '919316012883';

  return (
    <div className={`fixed bottom-8 right-8 z-50 flex flex-col gap-3 transition-all duration-400 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
      <a href={`tel:+${phoneNum}`} className={floatingFabClass} aria-label="Call us">
        <i className={`fas fa-phone ${floatingFabIconClass}`} aria-hidden />
      </a>
      <a href={`https://wa.me/${phoneNum}`} target="_blank" rel="noopener noreferrer" className={floatingFabClass} aria-label="WhatsApp">
        <i className={`fab fa-whatsapp ${floatingFabIconClass}`} aria-hidden />
      </a>
      <a
        href={GMAIL_COMPOSE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={floatingFabClass}
        aria-label="Compose email in Gmail to info@eurocert.in (cc kkarvounakis@eurocert.gr)"
      >
        <i className={`fas fa-envelope ${floatingFabIconClass}`} aria-hidden />
      </a>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={floatingFabClass}
        aria-label="Scroll to top"
      >
        <i className={`fas fa-chevron-up ${floatingFabIconClass}`} aria-hidden />
      </button>
    </div>
  );
}

function CallbackForm() {
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  async function handleSubmit(e) {
    e.preventDefault();
    const payload = { name: 'Callback Request', phone, email: '', service: 'Quick Callback', message: message.trim(), source: 'Footer Callback' };
    await addContact(payload);
    await sendToSheet('FooterCallback', payload);
    setPhone('');
    setMessage('');
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  }
  if (sent) return <p className="text-emerald-400 text-sm"><i className="fas fa-check-circle mr-2"></i>We'll call you back!</p>;
  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="Your Phone *" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-eurogold-400 transition text-white" />
      <textarea value={message} onChange={(e) => setMessage(e.target.value)} required minLength={10} rows={3} placeholder="How can we help? (required) *" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-eurogold-400 transition text-white placeholder-white/40 resize-none" />
      <button type="submit" className="w-full bg-eurogold-400 text-black heading-font text-[10px] font-bold py-2.5 rounded-xl uppercase tracking-widest hover:bg-white transition">Submit</button>
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="footer-premium">
      <ScrollToTopButton />
      <div className="container mx-auto px-6 text-center md:text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block group">
              <img
                src={LOGO_URL}
                alt="EUROCERT Logo"
                className="h-16 w-auto mx-auto md:mx-0 mb-3 drop-shadow-[0_0_15px_rgba(212,168,67,0.4)] group-hover:drop-shadow-[0_0_25px_rgba(212,168,67,0.7)] transition-all duration-500 group-hover:scale-105"
              />
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              Eurocert Inspection Services is a leading independent certification and inspection body, helping businesses meet global standards with trusted audits and internationally recognised certifications.
            </p>
          </div>

          {/* Expertise */}
          <div>
            <h4 className="heading-font text-[10px] font-bold uppercase tracking-widest text-eurogold-400 mb-4">
              Expertise
            </h4>
            <ul className="space-y-2">
              {expertiseLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/50 hover:text-eurogold-400 text-xs transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies & Resources */}
          <div>
            <h4 className="heading-font text-[10px] font-bold uppercase tracking-widest text-eurogold-400 mb-4">
              Policies & Resources
            </h4>
            <ul className="space-y-2">
              {policyLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/50 hover:text-eurogold-400 text-xs transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="heading-font text-[10px] font-bold uppercase tracking-widest text-eurogold-400 mb-4">
              Connect
            </h4>
            <ul className="space-y-2 text-xs text-white/50">
              <li className="flex items-start justify-center md:justify-start gap-3">
                <i className="fas fa-map-marker-alt text-eurogold-400 mt-0.5 shrink-0"></i>
                Panchkula, Haryana, India
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3">
                <i className="fas fa-phone text-eurogold-400 shrink-0"></i>
                +91 9316012883
              </li>
              <li className="flex items-start justify-center md:justify-start gap-3">
                <i className="fas fa-envelope text-eurogold-400 shrink-0 mt-0.5"></i>
                <span className="text-left space-y-1">
                  <a href="mailto:kkarvounakis@eurocert.gr" className="block hover:text-eurogold-400 transition-colors break-all">
                    kkarvounakis@eurocert.gr
                  </a>
                  <a href="mailto:info@eurocert.in" className="block hover:text-eurogold-400 transition-colors break-all">
                    info@eurocert.in
                  </a>
                </span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2 pt-1">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg bg-white/5 border border-eurogold-400/30 flex items-center justify-center text-eurogold-400 hover:border-eurogold-400 hover:bg-eurogold-400/10 transition-all"
                    aria-label={s.label}
                  >
                    <i className={`${s.icon} text-xs`}></i>
                  </a>
                ))}
              </li>
            </ul>
          </div>

          {/* Quick Callback */}
          <div>
            <h4 className="heading-font text-[10px] font-bold uppercase tracking-widest text-eurogold-400 mb-4">
              Quick Callback
            </h4>
            <CallbackForm />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-white/20">
          <div>&copy; 2024 Eurocert Inspection Services Pvt. Ltd.</div>
          <div className="flex space-x-6">
            <Link href="/privacy-policy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <Link href="/quality-policy" className="hover:text-white transition">
              Quality Policy
            </Link>
            <Link href="/grievance" className="hover:text-white transition">
              Grievance
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
