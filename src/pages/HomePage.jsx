import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { usePageEffects } from '../hooks/usePageEffects'
import SplashIntro from '../components/SplashIntro'
import AppHeader from '../components/AppHeader'
import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutSection'
import SkillsSection from '../components/SkillsSection'
import WorkSection from '../components/WorkSection'
import ContactSection from '../components/ContactSection'
import AppFooter from '../components/AppFooter'

const SPLASH_KEY = 'portfolio-splash-done'

export default function HomePage() {
  const location = useLocation()
  const [showSplash, setShowSplash] = useState(() => {
    try {
      return sessionStorage.getItem(SPLASH_KEY) !== '1'
    } catch {
      return true
    }
  })
  usePageEffects()

  useEffect(() => {
    if (showSplash || !location.hash) return
    const id = location.hash.slice(1)
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
    return () => window.clearTimeout(timer)
  }, [location.hash, showSplash])

  return (
    <>
      {showSplash && (
        <SplashIntro
          onDone={() => {
            try {
              sessionStorage.setItem(SPLASH_KEY, '1')
            } catch {
              /* ignore */
            }
            setShowSplash(false)
          }}
        />
      )}
      <div className="scroll-progress" />
      <AppHeader />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <WorkSection />
      <ContactSection />
      <AppFooter />
    </>
  )
}
