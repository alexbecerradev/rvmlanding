import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Models from './components/Models'
import Technology from './components/Technology'
import Experience from './components/Experience'
import ServiceNetwork from './components/ServiceNetwork'
import CTA from './components/CTA'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import { useScrollReveal } from './hooks/useScrollReveal'

export default function App() {
  // Trigger scroll reveal on all .fade-in-up and .fade-in elements
  useScrollReveal()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Models />
        <Technology />
        <Experience />
        <ServiceNetwork />
        <CTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
