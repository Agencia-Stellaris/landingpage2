import { Link } from 'react-router-dom'
import { siteConfig } from '@/config/site'
import type { CookieConsent } from '@/lib/consent'
import styles from '@/styles/CookieBanner.module.css'

interface CookieBannerProps {
  onChoice: (consent: CookieConsent) => void
}

/** Aviso de cookies: el tracking de terceros solo se activa al aceptar. */
export function CookieBanner({ onChoice }: CookieBannerProps) {
  return (
    <div role="dialog" aria-modal="false" aria-label="Aviso de cookies" className={styles.banner}>
      <p className={styles.text}>
        Usamos cookies de análisis y publicidad (Meta Pixel) para entender cómo navegas el sitio y medir
        nuestras campañas. Consulta nuestra{' '}
        <Link to={`${siteConfig.privacyPath}#cookies`}>política de privacidad</Link>.
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.reject} onClick={() => onChoice('rejected')}>
          Rechazar
        </button>
        <button type="button" className={styles.accept} onClick={() => onChoice('accepted')}>
          Aceptar
        </button>
      </div>
    </div>
  )
}
