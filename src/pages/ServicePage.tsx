import { useMemo } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { ServiceCta } from '@/components/services/ServiceCta'
import { ServiceFaq } from '@/components/services/ServiceFaq'
import { ServiceHero } from '@/components/services/ServiceHero'
import { ServiceIncludes } from '@/components/services/ServiceIncludes'
import { ServiceIntro } from '@/components/services/ServiceIntro'
import { siteConfig } from '@/config/site'
import { getService } from '@/data/services'
import { useDocumentMeta, type DocumentMeta } from '@/hooks/useDocumentMeta'
import { buildServiceJsonLd } from '@/lib/serviceSchema'

/** Página de servicio genérica, resuelta por slug. */
export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>()
  const service = getService(slug)

  const meta = useMemo<DocumentMeta | null>(
    () =>
      service
        ? {
            title: service.metaTitle,
            description: service.metaDescription,
            canonical: `${siteConfig.url}/servicios/${service.slug}`,
            ogType: 'article',
          }
        : null,
    [service],
  )
  const jsonLd = useMemo(() => (service ? buildServiceJsonLd(service) : undefined), [service])

  useDocumentMeta(meta ?? EMPTY_META, jsonLd)

  if (!service) return <Navigate to="/" replace />

  return (
    <>
      <ServiceHero service={service} />
      <ServiceIntro service={service} />
      <ServiceIncludes service={service} />
      {service.faqs && <ServiceFaq faqs={service.faqs} />}
      <ServiceCta serviceName={service.name} />
    </>
  )
}

/** Placeholder para mantener estable el orden de hooks cuando el slug es inválido. */
const EMPTY_META: DocumentMeta = {
  title: 'Stellaris',
  description: '',
  canonical: `${siteConfig.url}/`,
}
