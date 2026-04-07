'use client'

import { useState } from 'react';
import { addContact } from '../hooks/useContacts';
import { sendToSheet } from '../utils/sendToSheet';

/**
 * Shared contact form — used in ContactSection (full page) and engagement sidebar (compact).
 */
export default function ContactFormBlock({ source = 'Contact Form', compact = false }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'CE Certification',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    const payload = { ...formData, source };
    await addContact(payload);
    await sendToSheet('ContactFormBlock', payload);
    setLoading(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', service: 'CE Certification', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  }

  const cardClass = compact
    ? 'bg-white/5 border border-white/10 rounded-2xl p-5 shadow-none'
    : 'bg-white border border-slate-100 shadow-[0_32px_80px_-15px_rgba(0,0,0,0.1)] rounded-[3rem] p-8 md:p-14';

  const labelClass = compact
    ? 'block text-[9px] font-bold uppercase tracking-widest text-eurogold-400/70 mb-2'
    : 'block text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-4';

  const inputClass = compact
    ? 'w-full rounded-xl bg-white/10 border border-white/15 px-3 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-eurogold-400/40'
    : 'form-input';

  const gridClass = compact ? 'grid grid-cols-1 gap-4' : 'grid grid-cols-1 md:grid-cols-2 gap-6';

  if (submitted) {
    return (
      <div
        className={`${cardClass} flex flex-col items-center justify-center text-center ${compact ? 'py-10' : 'py-16'}`}
      >
        <div
          className={`rounded-full flex items-center justify-center mb-4 ${compact ? 'w-14 h-14 bg-emerald-500/20' : 'w-20 h-20 bg-emerald-50'}`}
        >
          <i
            className={`fas fa-check-circle text-emerald-500 ${compact ? 'text-2xl' : 'text-4xl'}`}
          ></i>
        </div>
        <h3
          className={`heading-font font-bold mb-2 ${compact ? 'text-lg text-white' : 'text-2xl text-slate-900'}`}
        >
          Message Sent!
        </h3>
        <p className={compact ? 'text-white/50 text-xs max-w-xs' : 'text-slate-500 max-w-sm'}>
          Thank you for reaching out. Our team will get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <div className={cardClass}>
      <form className={gridClass} onSubmit={handleSubmit}>
        <div className="col-span-1">
          <label className={labelClass}>Full Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className={inputClass}
            placeholder="John Doe"
          />
        </div>
        <div className="col-span-1">
          <label className={labelClass}>Email Address *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className={inputClass}
            placeholder="name@company.com"
          />
        </div>
        <div className="col-span-1">
          <label className={labelClass}>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={inputClass}
            placeholder="+91 9876543210"
          />
        </div>
        <div className="col-span-1">
          <label className={labelClass}>Service Type *</label>
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
            className={`${inputClass} ${compact ? 'appearance-none' : 'form-input appearance-none'}`}
          >
            <option className={compact ? 'bg-[#030a16] text-white' : ''}>CE Certification</option>
            <option className={compact ? 'bg-[#030a16] text-white' : ''}>ISO Certifications</option>
            <option className={compact ? 'bg-[#030a16] text-white' : ''}>Social Responsibility</option>
            <option className={compact ? 'bg-[#030a16] text-white' : ''}>Food Safety Audits</option>
            <option className={compact ? 'bg-[#030a16] text-white' : ''}>Sustainability & ESG</option>
            <option className={compact ? 'bg-[#030a16] text-white' : ''}>Inspection & Testing</option>
            <option className={compact ? 'bg-[#030a16] text-white' : ''}>Other</option>
          </select>
        </div>
        <div className="col-span-full">
          <label className={labelClass}>Message *</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={compact ? 4 : 5}
            className={inputClass}
            placeholder="How can we help?"
          ></textarea>
        </div>
        <div className="col-span-full pt-1">
          <button
            type="submit"
            disabled={loading}
            className={
              compact
                ? 'w-full py-3 bg-eurogold-400 text-[#030a16] heading-font text-[10px] font-bold rounded-xl hover:bg-eurogold-300 transition uppercase tracking-widest disabled:opacity-50'
                : 'w-full md:w-auto px-12 py-4 bg-euro-600 text-white heading-font text-xs font-bold rounded-2xl hover:bg-euro-700 transition shadow-2xl uppercase tracking-widest disabled:opacity-50'
            }
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </div>
      </form>
    </div>
  );
}
