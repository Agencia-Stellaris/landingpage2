import { siteConfig } from '@/config/site'
import type { Service } from '@/types'

/** Construye el JSON-LD (Service + Breadcrumb + FAQ) de una página de servicio. */
export function buildServiceJsonLd(service: Service): Record<string, unknown>[] {
  const url = `${siteConfig.url}/servicios/${service.slug}`

  const graph: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.schemaName,
      serviceType: service.schemaType,
      provider: {
        '@type': 'Organization',
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/favicon.png`,
      },
      areaServed: { '@type': 'Country', name: 'Colombia' },
      inLanguage: 'es-CO',
      description: service.schemaDescription,
      url,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Qué incluye',
        itemListElement: service.includes.map((feature, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: { '@type': 'Offer', itemOffered: { '@type': 'Service', name: feature.title } },
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${siteConfig.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Servicios', item: `${siteConfig.url}/#servicios` },
        { '@type': 'ListItem', position: 3, name: service.schemaName, item: url },
      ],
    },
  ]

  if (service.faqs?.length) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: service.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    })
  }

  return graph
}
