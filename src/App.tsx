import './index.css'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ManifestoSection from './components/ManifestoSection'
import ChallengeSection from './components/ChallengeSection'
import ShiftSection from './components/ShiftSection'
import LivingArchitectureSection from './components/LivingArchitectureSection'
import DeploymentsSection from './components/DeploymentsSection'
import PhilosophySection from './components/PhilosophySection'
import CareersSection from './components/CareersSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function App() {
  return (
    <div style={{ background: '#050816', minHeight: '100vh' }}>
      <div className="noise-overlay" />
      <Navbar />
      <HeroSection />
      <ManifestoSection />
      <ChallengeSection />
      <ShiftSection />
      <LivingArchitectureSection />
      <DeploymentsSection />
      <PhilosophySection />
      <CareersSection />
      <ContactSection />
      <Footer />
    </div>
  )
}

export default App
