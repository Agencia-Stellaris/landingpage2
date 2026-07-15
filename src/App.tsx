import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Auras } from '@/components/background/Auras'
import { Starfield } from '@/components/background/Starfield'
import { CookieBanner } from '@/components/CookieBanner'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { ScrollProgress } from '@/components/ScrollProgress'
import { ScrollToTop } from '@/components/routing/ScrollToTop'
import { useCookieConsent } from '@/hooks/useCookieConsent'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { useVisitorTracking } from '@/hooks/useVisitorTracking'
import LandingPage from '@/pages/LandingPage'

const PrivacyPolicyPage = lazy(() => import('@/pages/PrivacyPolicyPage'))
const ServicePage = lazy(() => import('@/pages/ServicePage'))

export function App() {
  const { progress, isScrolled } = useScrollProgress()
  const { showBanner, onChoice } = useCookieConsent()
  useVisitorTracking()

  return (
    <>
      <ScrollToTop />
      <Starfield />
      <Auras />
      <ScrollProgress progress={progress} />
      <Header isScrolled={isScrolled} />

      <main id="top">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/servicios/:slug" element={<ServicePage />} />
            <Route path="/politica-de-privacidad" element={<PrivacyPolicyPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />

      {showBanner && <CookieBanner onChoice={onChoice} />}
    </>
  )
}
