import { SectionHead } from '@/components/ui/SectionHead'
import type { ServiceFaq as ServiceFaqType } from '@/types'
import styles from '@/styles/ServicePage.module.css'

interface ServiceFaqProps {
  faqs: ServiceFaqType[]
}

/** Preguntas frecuentes del servicio (con datos estructurados FAQPage). */
export function ServiceFaq({ faqs }: ServiceFaqProps) {
  return (
    <section aria-labelledby="service-faq-heading">
      <div className="wrap">
        <SectionHead
          kicker="Preguntas frecuentes"
          title={
            <span id="service-faq-heading">
              Resolvemos tus <span className="grad-text">dudas</span>
            </span>
          }
        />
        <div className={styles.faq}>
          {faqs.map((faq) => (
            <details key={faq.question} className={styles.faqItem}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
