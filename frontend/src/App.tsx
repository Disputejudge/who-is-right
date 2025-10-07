import React, { useState } from 'react'
import type { AnalysisResponse } from './lib/types'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { MotionLogoHero } from './components/MotionLogoHero'
import ImportPanel from './components/ImportPanel'
import VerdictPanel from './components/VerdictPanel'
import ConductHeatmap from './components/ConductHeatmap'
import EvidenceList from './components/EvidenceList'
import FeatureGrid from './components/FeatureGrid'
import HowItWorks from './components/HowItWorks'
import TrustRibbon from './components/TrustRibbon'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'

export default function App(){
  const [data, setData] = useState<AnalysisResponse | null>(null)

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <main className="flex-1">
        <TrustRibbon />
        <MotionLogoHero />
        <FeatureGrid />
        <ImportPanel onResult={setData} />
        {data && (
          <section id="analysis" className="max-w-6xl mx-auto p-4 md:p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <VerdictPanel data={data} />
              <ConductHeatmap data={data} />
            </div>
            <EvidenceList data={data} />
          </section>
        )}
        <section id="pricing" className="max-w-6xl mx-auto p-4 md:p-8">
          <Pricing />
        </section>
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
