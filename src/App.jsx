import Hero from './components/Hero'
import PainSection from './components/PainSection'
import SolutionSection from './components/SolutionSection'
import WhatInside from './components/WhatInside'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import Author from './components/Author'
import Pricing from './components/Pricing'
import Guarantee from './components/Guarantee'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import SocialProof from './components/SocialProof'

// TODO: Replace with your actual Hotmart checkout URL
const HOTMART_URL = 'https://pay.hotmart.com/XXXXXXXXX?checkoutMode=10'

export default function App() {
  return (
    <div className="bg-dark text-text-primary min-h-screen overflow-x-hidden">
      <Hero />
      <PainSection />
      <SolutionSection />
      <WhatInside />
      <HowItWorks />
      <Testimonials />
      <Author />
      <Pricing hotmartUrl={HOTMART_URL} />
      <Guarantee />
      <FAQ />
      <FinalCTA hotmartUrl={HOTMART_URL} />
      <Footer hotmartUrl={HOTMART_URL} />
      <SocialProof />
    </div>
  )
}
