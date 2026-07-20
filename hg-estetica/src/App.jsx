import Header from './components/Header.jsx'
import WhatsAppFab from './components/WhatsAppFab.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import BeforeAfter from './components/BeforeAfter.jsx'
import Info from './components/Info.jsx'
import FooterCta from './components/FooterCta.jsx'
import { useReveal } from './hooks/useReveal.js'
import './App.css'

function App() {
  useReveal()

  return (
    <>
      <Header />
      <WhatsAppFab />
      <main>
        <Hero />
        <Services />
        <BeforeAfter />
        <Info />
      </main>
      <FooterCta />
    </>
  )
}

export default App
