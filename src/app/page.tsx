'use client'

import Navbar from '@/components/layout/Navbar'
import HeroSection from '@/components/hero/HeroSection'
// import HeroSection2 from '@/components/hero/HeroSection2'
// import FeaturesSection from '@/components/features/FeaturesSection'
import ReportsSection from '@/components/reports/ReportsSection'
import PropertySection from '@/components/property/PropertySection'
import AiConnectorsSection from '@/components/ai/AiConnectorsSection'
import PlansSection from '@/components/plans/PlansSection'
import ApiSection from '@/components/api/ApiSection'
import Footer from '@/components/layout/Footer'
import ScrollSnapController from '@/components/ScrollSnapController'

export default function Home() {
  return (
    <>
      {/* ── Dev-only hero variant tabs — commented out ──
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 300, height: 36, backgroundColor: '#0f0f0f', borderBottom: '1px solid #252525', display: 'flex', alignItems: 'center', gap: 6, padding: '0 16px' }}>
        <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#555', letterSpacing: '0.08em', textTransform: 'uppercase', marginRight: 6 }}>Hero variant</span>
        {([1, 2] as const).map((v) => (
          <button key={v} style={{ fontFamily: 'monospace', fontSize: 11, padding: '2px 12px', borderRadius: 3, border: 'none', cursor: 'pointer' }}>hero{v}</button>
        ))}
      </div>
      ── */}

      <ScrollSnapController />
      <Navbar />
      <HeroSection />
      {/* <HeroSection2 /> */}
      {/* <FeaturesSection /> */}
      <ReportsSection />
      <PropertySection />
      <AiConnectorsSection />
      <ApiSection />
      <PlansSection />
      <Footer />
    </>
  )
}
