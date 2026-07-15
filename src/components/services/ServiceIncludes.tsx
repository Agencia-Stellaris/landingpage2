import { Reveal } from '@/components/ui/Reveal'
import { SectionHead } from '@/components/ui/SectionHead'
import type { Service } from '@/types'
import styles from '@/styles/ServicePage.module.css'
import { serviceIcons } from './serviceIcons'

interface ServiceIncludesProps {
  service: Service
}

type RevealDelay = 1 | 2 | 3

/** Grid de "qué incluye" el servicio. */
export function ServiceIncludes({ service }: ServiceIncludesProps) {
  return (
    <section id="incluye" aria-labelledby="service-includes-heading">
      <div className="wrap">
        <SectionHead
          kicker="Qué incluye"
          title={
            <span id="service-includes-heading">
              Todo lo que necesitas, <span className="grad-text">en un solo lugar</span>
            </span>
          }
          description="Un servicio completo, sin piezas sueltas: cada entregable conectado a tu objetivo."
        />
        <div className={styles.includesGrid}>
          {service.includes.map((feature, index) => {
            const Icon = serviceIcons[feature.icon]
            const delay = ((index % 3) + 1) as RevealDelay
            return (
              <Reveal key={feature.title} delay={delay} className={styles.feature}>
                <div className={styles.featureTop}>
                  <span className={styles.featureIcon}>
                    <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className={styles.featureTag}>{feature.tag}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
