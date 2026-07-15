import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import styles from '@/styles/ServicePage.module.css'

interface ServiceCtaProps {
  serviceName: string
}

/** Banda final que dirige al formulario de diagnóstico de la home. */
export function ServiceCta({ serviceName }: ServiceCtaProps) {
  return (
    <section className={styles.finalCta} aria-labelledby="service-cta-heading">
      <div className="wrap">
        <Reveal>
          <h2 id="service-cta-heading">
            ¿Listo para potenciar <span className="grad-text">{serviceName.toLowerCase()}</span>?
          </h2>
          <p>
            Déjanos tus datos y un estratega de Stellaris preparará un diagnóstico gratuito con oportunidades
            concretas para tu marca. Sin compromiso.
          </p>
          <Button href="/#diagnostico" variant="primary">
            Solicitar diagnóstico gratuito →
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
