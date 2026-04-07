'use client'

import TopBar from './TopBar'
import Navbar from './Navbar'
import Hero from './Hero'
import ServiceBar from './ServiceBar'
import SectorsSlider from './SectorsSlider'
import AboutSection from './AboutSection'
import CoreServices from './CoreServices'
import GlobalPresenceMapLazy from './GlobalPresenceMapLazy'
import NewsSection from './NewsSection'
import WhyChooseUs from './WhyChooseUs'
import ProcessSection from './ProcessSection'
import Testimonials from './Testimonials'
import StandardsMarquee from './StandardsMarquee'
import HomeTrustSignals from './HomeTrustSignals'
import Footer from './Footer'

export default function HomePage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <Hero />
      <ServiceBar />
      <SectorsSlider />
      <AboutSection />
      <CoreServices />
      <GlobalPresenceMapLazy />
      <NewsSection />
      <WhyChooseUs />
      <ProcessSection />
      <Testimonials />
      <StandardsMarquee />
      <HomeTrustSignals />
      <Footer />
    </>
  )
}
