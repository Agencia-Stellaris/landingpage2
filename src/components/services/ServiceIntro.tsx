import { Kicker } from '@/components/ui/Kicker'
import { Reveal } from '@/components/ui/Reveal'
import type { Service } from '@/types'
import styles from '@/styles/ServicePage.module.css'
import { TitleParts } from './TitleParts'

interface ServiceIntroProps {
  service: Service
}

/** Introducción del servicio: kicker, titular y párrafos narrativos. */
export function ServiceIntro({ service }: ServiceIntroProps) {
  return (
    <section className={styles.intro} aria-labelledby="service-intro-heading">
      <div className="wrap">
        <Reveal className={styles.introGrid}>
          <div>
            <Kicker>{service.introKicker}</Kicker>
            <h2 id="service-intro-heading" className={styles.introHeading}>
              <TitleParts parts={service.introHeading} />
            </h2>
          </div>
          <div className={styles.introBody}>
            {service.introParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
