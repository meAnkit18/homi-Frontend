import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import Features from '@/components/Features'
import Providers from '@/components/Providers'
import TechDecisions from '@/components/TechDecisions'
import QuickStart from '@/components/QuickStart'
import CTABand from '@/components/CTABand'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <Providers />
        <TechDecisions />
        <QuickStart />
        <CTABand />
      </main>
      <Footer />
    </>
  )
}
