import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import type { Service } from '@/types'
import styles from '@/styles/ServicePage.module.css'
import { serviceIcons } from './serviceIcons'
import { TitleParts } from './TitleParts'

interface ServiceHeroProps {
  service: Service
}

/** Hero de la página de servicio: breadcrumb, título, lead, CTAs y pilares. */
export function ServiceHero({ service }: ServiceHeroProps) {
  return (
    <section className={styles.hero} id="top" aria-labelledby="service-heading">
      <div className={`wrap ${styles.heroGrid}`}>
        <div>
          <nav aria-label="Migas de pan" className={styles.breadcrumbs}>
            <ol>
              <li>
                <Link to="/#nosotros">← Servicios</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{service.name}</li>
            </ol>
          </nav>

          <Reveal as="h1" delay={1}>
            <span id="service-heading">
              <TitleParts parts={service.heroTitle} />
            </span>
          </Reveal>
          <Reveal as="p" delay={2} className={styles.lead}>
            {service.heroLead}
          </Reveal>
          <Reveal delay={3} className={styles.actions}>
            <Button href="/#diagnostico" variant="primary">
              {service.ctaLabel} →
            </Button>
            <Button href="#incluye" variant="ghost">
              Ver qué incluye
            </Button>
          </Reveal>
        </div>

        <Reveal delay={2} className={styles.pillarStack}>
          {service.pillars.map((pillar) => {
            const Icon = serviceIcons[pillar.icon]
            return (
              <div key={pillar.title} className={styles.pillarCard}>
                <span className={styles.pillarIcon}>
                  <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <h2>{pillar.title}</h2>
                  <p>{pillar.description}</p>
                </div>
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
