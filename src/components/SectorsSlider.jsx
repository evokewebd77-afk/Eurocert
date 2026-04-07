'use client'

/**
 * Featured Sectors – Moving image gallery (11 items).
 * Add these images to your /public folder (or /public/sectors/):
 *
 *  1. l1.jpeg         – Construction / CE Marking (already used)
 *  2. l2.jpeg         – Food & Agriculture (already used)
 *  3. l3.webp         – Social Audits (already used)
 *  4. l4.jpeg         – Sustainability & ESG (already used)
 *  5. sector-5.jpg    – ISO & Management Systems (factory/office, documents)
 *  6. sector-6.jpg   – GMP+ & Feed Safety (feed/food production)
 *  7. sector-7.jpg   – Machinery & Industrial (machinery, manufacturing)
 *  8. sector-8.jpg   – Training & Compliance (training room, people learning)
 *  9. sector-9.jpg   – Pressure Equipment & PED (industrial pipes/valves)
 * 10. sector-10.jpg  – Marine & Maritime (ships, port, or marine equipment)
 * 11. sector-11.jpg  – Information Security (server room, data, IT)
 *
 * Use high-quality landscape images (e.g. 800×500px or 16:10) for best results.
 */

const slides = [
  { img: '/l1.jpeg', alt: 'Construction Products', category: 'CE Marking', title: 'Construction Products & Services' },
  { img: '/l2.jpeg', alt: 'Food & Agriculture', category: 'Food Safety', title: 'Food & Agriculture Ecosystem' },
  { img: '/l3.webp', alt: 'Social Accountability', category: 'Social Audits', title: 'Social Accountability & Audits' },
  { img: '/l4.jpeg', alt: 'Sustainability & ESG', category: 'Sustainability', title: 'Sustainability & ESG' },
  { img: '/sector-5.jpg', alt: 'ISO & Management', category: 'Management Systems', title: 'ISO & Management Systems' },
  { img: '/sector-6.jpg', alt: 'GMP+ Feed Safety', category: 'GMP+', title: 'GMP+ & Feed Safety' },
  { img: '/sector-7.jpg', alt: 'Machinery', category: 'Machinery', title: 'Machinery & Industrial' },
  { img: '/sector-8.jpg', alt: 'Training', category: 'Training', title: 'Training & Compliance' },
  { img: '/sector-9.jpg', alt: 'Pressure Equipment', category: 'PED', title: 'Pressure Equipment & PED' },
  { img: '/sector-10.jpg', alt: 'Marine', category: 'Maritime', title: 'Marine & Maritime' },
  { img: '/sector-11.jpg', alt: 'Information Security', category: 'ISO 27001', title: 'Information Security & Data' },
];

const duration = 60; // seconds for one full loop

export default function SectorsSlider() {
  const duplicated = [...slides, ...slides];

  return (
    <section className="slider-section">
      <div className="container mx-auto px-6 mb-8 text-center md:text-left">
        <h4 className="heading-font text-[11px] text-euro-600 tracking-[0.5em] uppercase mb-3 font-bold">
          Featured Sectors
        </h4>
        <h2 className="heading-font text-4xl font-bold text-slate-900 tracking-tight">
          Global Impact &amp; Expertise
        </h2>
      </div>

      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-[#f8fafc] to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-[#f8fafc] to-transparent pointer-events-none" />

        <div
          className="flex gap-6 items-stretch w-max sectors-marquee-track"
          style={{ animationDuration: `${duration}s` }}
        >
          {duplicated.map((slide, i) => (
            <div key={`${slide.category}-${i}`} className="rect-slide sectors-slide">
              <img src={slide.img} alt={slide.alt} />
              <div className="rect-overlay">
                <div className="text-[10px] font-extrabold text-euro-600 mb-2 heading-font tracking-widest uppercase">
                  {slide.category}
                </div>
                <div className="text-lg font-black uppercase text-slate-900 leading-tight">
                  {slide.title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
