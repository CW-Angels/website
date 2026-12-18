import { useCallback, useRef, useState } from 'react'
import AboutFaqSection from './components/AboutFaqSection'
import AngelTrioSection from './components/AngelTrioSection'
import ClosingEndCard from './components/ClosingEndCard'
import Footer from './components/Footer'
import HelperNotebookSection from './components/HelperNotebookSection'
import HeroSection from './components/HeroSection'
import LearnSection from './components/LearnSection'
import Navbar from './components/Navbar'
import VolunteerSection from './components/VolunteerSection'
import WeekLabSection from './components/WeekLabSection'
import { scrollToId } from './utils/motion'

export default function App() {
  const heroEmailRef = useRef(null)
  const [activeNotebookTab, setActiveNotebookTab] = useState('newsletters')
  const [kitchenTablePlayTrigger, setKitchenTablePlayTrigger] = useState(0)

  const handleFocusSignup = useCallback(() => {
    const focusTarget =
      heroEmailRef.current || document.querySelector('#hero-signup-status [tabindex="-1"]')
    scrollToId('signup', focusTarget, 'center')
  }, [])

  const handleWatchKitchenTable = useCallback(() => {
    setKitchenTablePlayTrigger((n) => n + 1)
  }, [])

  const handleOpenNotebookTask = useCallback((notebookId) => {
    setActiveNotebookTab(notebookId)
    window.requestAnimationFrame(() => {
      const tabEl = document.getElementById(`notebook-tab-${notebookId}`)
      scrollToId('notebook-tablist', tabEl, 'start')
    })
  }, [])

  return (
    <div id="top" className="min-h-screen bg-blue-mist text-robot-black">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar onFocusSignup={handleFocusSignup} />

      <main id="main-content">
        <HeroSection
          heroEmailRef={heroEmailRef}
          onFocusSignup={handleFocusSignup}
          onWatchKitchenTable={handleWatchKitchenTable}
        />

        <WeekLabSection onOpenNotebookTask={handleOpenNotebookTask} />

        <HelperNotebookSection
          activeTab={activeNotebookTab}
          onSelectTab={setActiveNotebookTab}
          onFocusSignup={handleFocusSignup}
          kitchenTablePlayTrigger={kitchenTablePlayTrigger}
        />

        <AngelTrioSection />

        <LearnSection onFocusSignup={handleFocusSignup} />

        <VolunteerSection />

        <AboutFaqSection />

        <ClosingEndCard />
      </main>

      <Footer />
    </div>
  )
}
