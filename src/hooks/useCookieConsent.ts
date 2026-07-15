import { useCallback, useEffect, useState } from 'react'
import { readConsent, writeConsent, type CookieConsent } from '@/lib/consent'
import { loadMetaPixel } from '@/lib/metaPixel'

interface UseCookieConsent {
  /** true mientras el visitante no haya decidido. */
  showBanner: boolean
  onChoice: (consent: CookieConsent) => void
}

/**
 * Gobierna el banner de cookies y la carga del Meta Pixel:
 * solo se inyecta el tracking de terceros si el visitante acepta.
 */
export function useCookieConsent(): UseCookieConsent {
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    const consent = readConsent()
    if (consent === null) {
      setShowBanner(true)
      return
    }
    if (consent === 'accepted') {
      // Diferido fuera del render crítico (no afecta el LCP).
      // Safari aún no implementa requestIdleCallback → fallback a setTimeout.
      if (typeof window.requestIdleCallback === 'function') {
        const id = window.requestIdleCallback(loadMetaPixel, { timeout: 4000 })
        return () => window.cancelIdleCallback(id)
      }
      const id = window.setTimeout(loadMetaPixel, 2000)
      return () => window.clearTimeout(id)
    }
  }, [])

  const onChoice = useCallback((consent: CookieConsent) => {
    writeConsent(consent)
    setShowBanner(false)
    if (consent === 'accepted') loadMetaPixel()
  }, [])

  return { showBanner, onChoice }
}
