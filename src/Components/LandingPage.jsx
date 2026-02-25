import React from 'react'
import Hero from './Hero'
import PainPoints from './PainPoints'
import HowItWorks from './HowItWorks'
import ExamCoverage from './ExamCoverage'
import Pricing from './Pricing'
import MentalHealth from './MentalHealth'
import Footer from './Footer'
import Navbar from './Navbar'

const LandingPage = () => {
  return (
    <div>
        <Navbar />
        <Hero />
        <PainPoints />
        <HowItWorks />
        <ExamCoverage />
        <Pricing />
        <MentalHealth />
        <Footer />
    </div>
  )
}

export default LandingPage