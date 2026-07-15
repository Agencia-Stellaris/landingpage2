import type { Service } from '@/types'

/**
 * Contenido de las páginas de servicio, portado del sitio anterior.
 * Un único origen tipado que alimenta el template genérico de servicio.
 */
export const services: Service[] = [
  {
    slug: 'redes-sociales',
    name: 'Gestión de Redes Sociales',
    metaTitle: 'Gestión de Redes Sociales en Colombia | Stellaris',
    metaDescription:
      'Gestión profesional de redes sociales: estrategia de contenido, producción visual, community management, pauta paga, métricas y reputación. Construimos comunidades que generan resultados.',
    schemaName: 'Gestión de Redes Sociales',
    schemaType: 'Social Media Management',
    schemaDescription:
      'Gestión profesional de redes sociales en Instagram, Facebook, LinkedIn, TikTok y más, con estrategia, producción de contenido, community management, pauta paga y métricas.',
    heroTitle: [
      { text: 'Convierte tus redes en tu canal más ' },
      { text: 'poderoso', highlight: true },
      { text: '.' },
    ],
    heroLead:
      'Construimos comunidades reales, narrativas que conectan y estrategias de contenido que generan conversaciones, prospectos y ventas.',
    ctaLabel: 'Diagnóstico gratuito',
    introKicker: 'Comunidad & contenido',
    introHeading: [{ text: 'Más que ' }, { text: 'publicar.', highlight: true }],
    introParagraphs: [
      'La gestión profesional de redes sociales va mucho más allá de publicar contenido. Con un objetivo estratégico para tu marca construimos comunidades reales, narrativas que conectan y estrategias de contenido que generan conversaciones, prospectos y ventas.',
      'Nuestro equipo diseña contenidos estratégicos y visuales de alto impacto, gestionando tu presencia en Instagram, Facebook, LinkedIn, TikTok y más plataformas, con un único objetivo: hacer crecer tu marca.',
    ],
    pillars: [
      { title: 'Comunidades reales', description: 'Más allá de publicar contenido: relaciones que se sostienen.', icon: 'community' },
      { title: 'Narrativas que conectan', description: 'Estrategias de contenido alineadas a tu marca y a tus objetivos.', icon: 'strategy' },
      { title: 'Conversaciones, prospectos y ventas', description: 'Cada publicación con intención: hacer crecer tu marca.', icon: 'metrics' },
    ],
    includes: [
      { tag: 'Estrategia', title: 'Estrategia de contenido', description: 'Estrategia personalizada y alineada a tus objetivos de negocio, con enfoque en conversión.', icon: 'strategy' },
      { tag: 'Creativo', title: 'Producción visual y copy', description: 'Producción de contenido visual de alto impacto y redacción de textos persuasivos.', icon: 'content' },
      { tag: 'Comunidad', title: 'Community management', description: 'Gestión activa de tu comunidad: respondemos, dinamizamos y construimos relación.', icon: 'community' },
      { tag: 'Ads', title: 'Pauta paga', description: 'Campañas en Meta Ads, TikTok Ads y LinkedIn Ads gestionadas y optimizadas por nuestro equipo.', icon: 'ads' },
      { tag: 'Datos', title: 'Métricas y reportes', description: 'Análisis de métricas y reportes de rendimiento mensuales con lectura accionable.', icon: 'metrics' },
      { tag: 'Reputación', title: 'Reputación de marca', description: 'Monitoreo de reputación y respuesta a comentarios para cuidar la conversación pública.', icon: 'reputation' },
    ],
  },
  {
    slug: 'desarrollo-web',
    name: 'Diseño y Desarrollo Web',
    metaTitle: 'Diseño y Desarrollo Web en Colombia | Stellaris',
    metaDescription:
      'Diseño y desarrollo web profesional: UX/UI estratégica, SEO/AEO/GEO, performance, landings y e-commerce. Sitios que atraen, convencen y convierten.',
    schemaName: 'Diseño y Desarrollo Web',
    schemaType: 'Web Design and Development',
    schemaDescription:
      'Diseño y desarrollo web profesional con foco en UX/UI estratégica, SEO/AEO/GEO, performance, landing pages y e-commerce.',
    heroTitle: [
      { text: 'Tu sitio web no es un gasto. Es tu ' },
      { text: 'mejor', highlight: true },
      { text: ' vendedor, siempre disponible.' },
    ],
    heroLead:
      'Diseñamos y desarrollamos sitios que no solo se ven bien: trabajan estratégicamente para tu negocio. Cada elemento, pensado para atraer, convencer y convertir.',
    ctaLabel: 'Diagnóstico gratuito',
    introKicker: 'Estrategia & conversión',
    introHeading: [{ text: 'Sitios que ' }, { text: 'trabajan', highlight: true }, { text: ' por tu negocio.' }],
    introParagraphs: [
      'En Stellaris diseñamos y desarrollamos sitios web que no solo se ven bien, sino que trabajan estratégicamente para tu negocio. Cada elemento visual, cada estructura de navegación y cada línea de código está pensada para atraer, convencer y convertir.',
      'Combinamos neuromarketing, UX/UI de vanguardia y optimización técnica SEO, AEO y GEO para entregar sitios que se posicionan en Google y en las búsquedas creadas por modelos de IA: páginas que cargan rápido y generan confianza desde el primer segundo. Porque la primera impresión digital define si el usuario se queda o se va con la competencia.',
    ],
    pillars: [
      { title: 'Atraer, convencer, convertir', description: 'Cada elemento visual y cada línea de código está pensada para ese objetivo.', icon: 'ux' },
      { title: 'Neuromarketing + UX/UI', description: 'Combinamos principios de neuromarketing y UX/UI de vanguardia.', icon: 'landing' },
      { title: 'SEO, AEO y GEO', description: 'Posicionamiento sólido en Google y en las búsquedas creadas por modelos de IA.', icon: 'seo' },
    ],
    includes: [
      { tag: 'UX/UI', title: 'Diseño UX/UI personalizado', description: 'Adaptado a la identidad y objetivos de tu marca, con foco en experiencia y conversión.', icon: 'ux' },
      { tag: 'Responsive', title: 'Desarrollo responsivo', description: 'Optimizado para móviles, tabletas y escritorio. Funciona donde tu cliente esté.', icon: 'responsive' },
      { tag: 'SEO', title: 'Optimización SEO técnica', description: 'SEO desde la construcción del sitio: estructura, semántica y rendimiento.', icon: 'seo' },
      { tag: 'AEO · GEO', title: 'Optimización AEO y GEO', description: 'Visibilidad en respuestas de IA y en búsquedas generativas, no solo en Google clásico.', icon: 'aeo' },
      { tag: 'Performance', title: 'Velocidad de carga', description: 'Core Web Vitals optimizados: páginas que cargan rápido y generan confianza.', icon: 'speed' },
      { tag: 'Integración', title: 'Integración con tu stack', description: 'CRM, herramientas de automatización y analítica web conectadas desde el lanzamiento.', icon: 'crm' },
      { tag: 'Landings', title: 'Landing pages de conversión', description: 'Landings de alta conversión diseñadas para campañas específicas.', icon: 'landing' },
      { tag: 'E-commerce', title: 'Tiendas online', description: 'E-commerce funcionales y optimizadas para vender, no solo para mostrar.', icon: 'shop' },
      { tag: 'Soporte', title: 'Mantenimiento y soporte', description: 'Soporte y actualizaciones continuas para que tu sitio nunca se quede atrás.', icon: 'support' },
    ],
  },
  {
    slug: 'whatsapp-marketing',
    name: 'WhatsApp Marketing',
    metaTitle: 'WhatsApp Marketing en Colombia | Stellaris',
    metaDescription:
      'Estrategia de WhatsApp Marketing con Business API, automatizaciones, segmentación, campañas de difusión y chatbots. Convertimos conversaciones en ventas.',
    schemaName: 'WhatsApp Marketing',
    schemaType: 'WhatsApp Marketing',
    schemaDescription:
      'Estrategias de WhatsApp Marketing con WhatsApp Business API, automatizaciones, segmentación y campañas de difusión para empresas en Colombia.',
    heroTitle: [
      { text: 'El canal más poderoso de comunicación ' },
      { text: 'directa', highlight: true },
      { text: ', al servicio de tu ' },
      { text: 'estrategia', highlight: true },
      { text: '.' },
    ],
    heroLead:
      'Convertimos WhatsApp en una máquina de conversión: estrategia, automatización y datos en un solo flujo.',
    ctaLabel: 'Empezar ahora',
    introKicker: 'Comunicación & ventas',
    introHeading: [{ text: 'Donde tu cliente ' }, { text: 'sí responde.', highlight: true }],
    introParagraphs: [
      'Convertimos el potencial de WhatsApp en conversaciones reales que generan ventas, fidelizan clientes y construyen relaciones duraderas con tu audiencia.',
      'Diseñamos estrategias con WhatsApp Business API, automatizaciones inteligentes, flujos personalizados, segmentación y campañas que llevan el mensaje correcto, a la persona correcta.',
    ],
    pillars: [
      { title: 'Conversaciones reales', description: 'Que generan ventas y fidelizan.', icon: 'strategy' },
      { title: 'Mensaje correcto', description: 'A la persona correcta, en el momento correcto.', icon: 'segment' },
      { title: 'WhatsApp Business API', description: 'Automatizaciones inteligentes y flujos personalizados.', icon: 'api' },
    ],
    includes: [
      { tag: 'API', title: 'WhatsApp Business API', description: 'Configuración, verificación y optimización de la API oficial de Meta para escalar sin restricciones.', icon: 'api' },
      { tag: 'Estrategia', title: 'Estrategia de comunicación', description: 'Definimos tono, flujos de conversación y journey por etapa del embudo, alineado a tu marca.', icon: 'strategy' },
      { tag: 'CRM', title: 'Segmentación inteligente', description: 'Organizamos tu base por intereses, etapa, comportamiento y datos demográficos para impactar mejor.', icon: 'segment' },
      { tag: 'Auto', title: 'Automatizaciones y flujos', description: 'Respuestas automáticas, secuencias de seguimiento y disparadores en tiempo real, sin que muevas un dedo.', icon: 'automate' },
      { tag: 'Broadcast', title: 'Campañas de difusión', description: 'Envíos masivos segmentados por perfil de cliente, con plantillas aprobadas y métricas en vivo.', icon: 'broadcast' },
      { tag: 'Integración', title: 'Integración con CRM', description: 'Conectamos WhatsApp con tu CRM para gestionar leads, pipeline y atención comercial en un solo lugar.', icon: 'crm' },
      { tag: 'IA', title: 'Chatbots inteligentes', description: 'Atención 24/7 con NLP que clasifica, responde y escala a un humano cuando hace falta.', icon: 'bot' },
      { tag: 'Datos', title: 'Métricas y analytics', description: 'Dashboards de entrega, apertura, respuesta y conversión. Decisiones con datos, no con intuición.', icon: 'metrics' },
    ],
  },
  {
    slug: 'email-marketing',
    name: 'Email Marketing',
    metaTitle: 'Email Marketing en Colombia | Automatización y CRM | Stellaris',
    metaDescription:
      'Email marketing profesional: estrategia, automatización, segmentación y deliverability. HubSpot, Mailchimp, ActiveCampaign. Convierte tu base de datos en ventas predecibles.',
    schemaName: 'Email Marketing',
    schemaType: 'Email Marketing',
    schemaDescription:
      'Email marketing profesional con foco en estrategia, automatización, segmentación, deliverability y reportes. Trabajamos con HubSpot, Mailchimp, ActiveCampaign y CRMs.',
    heroTitle: [
      { text: 'El email sigue siendo el canal con ' },
      { text: 'mayor ROI', highlight: true },
      { text: ' del marketing digital.' },
    ],
    heroLead:
      'Y nosotros lo sabemos usar. Convertimos tu base de datos en un activo que nutre leads, reactiva clientes y genera ingresos predecibles.',
    ctaLabel: 'Hablemos',
    introKicker: 'Tu base como activo',
    introHeading: [{ text: 'El canal de tus ' }, { text: 'datos.', highlight: true }],
    introParagraphs: [
      'El email marketing es uno de los canales más rentables del ecosistema digital, porque opera sobre el activo más importante de tu organización: los datos de tus usuarios. En Stellaris diseñamos estrategias que nutren leads, reactivan clientes y generan ingresos predecibles.',
      'Desde la gestión avanzada de HubSpot, Mailchimp, ActiveCampaign —o el CRM que prefieras— hasta el diseño de flujos de automatización complejos y segmentaciones por comportamiento, convertimos tu base en un activo generador de ventas e interacción constante.',
    ],
    pillars: [
      { title: 'Nutrir leads', description: 'Conversaciones automatizadas que llevan al usuario hacia la compra.', icon: 'nurture' },
      { title: 'Reactivar clientes', description: 'Recuperar contactos inactivos con mensajes y ofertas relevantes.', icon: 'reactivate' },
      { title: 'Ingresos predecibles', description: 'Tu base de datos como activo que genera ventas e interacción constante.', icon: 'revenue' },
    ],
    includes: [
      { tag: 'Estrategia', title: 'Estrategia alineada a tu embudo', description: 'Estrategia de email marketing pensada desde tu funnel de ventas, no desde la plantilla.', icon: 'strategy' },
      { tag: 'Diseño', title: 'Plantillas profesionales', description: 'Diseño responsive mobile-first, listas para verse bien en cualquier cliente de correo.', icon: 'template' },
      { tag: 'Segmentación', title: 'Segmentación avanzada', description: 'Listas segmentadas por comportamiento, etapa del buyer y perfil de usuario.', icon: 'segment' },
      { tag: 'Automatización', title: 'Flujos de automatización', description: 'Bienvenida, lead nurturing, reactivación y cierre, conectados como una sola conversación.', icon: 'automation' },
      { tag: 'Optimización', title: 'Test A/B', description: 'Pruebas de asuntos, contenidos y CTAs para mejorar continuamente cada envío.', icon: 'abtest' },
      { tag: 'Plataformas', title: 'Gestión de plataformas', description: 'Configuración y operación de HubSpot, Mailchimp, ActiveCampaign y otras herramientas.', icon: 'platform' },
      { tag: 'Reportes', title: 'Reportes accionables', description: 'Aperturas, clics, conversiones y ventas generadas, con lectura clara y aplicable.', icon: 'reports' },
      { tag: 'Entregabilidad', title: 'Deliverability e higiene de base', description: 'SPF, DKIM, DMARC y limpieza periódica de la base. Tus correos llegan a la bandeja, no a spam.', icon: 'deliverability' },
      { tag: 'E-commerce', title: 'Recuperación de carritos abandonados', description: 'Flujos automatizados que rescatan ventas perdidas y convierten visitantes en clientes.', icon: 'cart' },
    ],
    faqs: [
      { question: '¿Qué es el email marketing y por qué sigue siendo rentable?', answer: 'El email marketing es la práctica de enviar comunicaciones comerciales y de relacionamiento por correo electrónico, sobre una base de datos propia. Sigue siendo uno de los canales más rentables del marketing digital porque opera sobre una audiencia que ya consintió recibir mensajes: su ROI suele superar al de redes sociales y publicidad pagada, especialmente cuando se combina con segmentación y automatización.' },
      { question: '¿Con qué plataformas de email marketing trabajan?', answer: 'Trabajamos principalmente con HubSpot, Mailchimp y ActiveCampaign, y también nos integramos con el CRM que tu organización ya esté utilizando, como Salesforce, Zoho o Pipedrive. La elección depende del volumen de envíos, la complejidad de los flujos y el nivel de integración con ventas. Recomendamos la opción que mejor se ajusta a tu operación, no la que más nos conviene.' },
      { question: '¿Qué incluye un servicio profesional de email marketing?', answer: 'Cubre el ciclo completo: estrategia alineada al embudo de ventas, diseño de plantillas responsive, segmentación por comportamiento y perfil, flujos de automatización (bienvenida, nurturing, reactivación y cierre), pruebas A/B, deliverability con autenticación SPF, DKIM y DMARC, y reportes accionables que muestran aperturas, clics, conversiones e ingresos atribuidos a cada campaña.' },
      { question: '¿Cómo se mide el éxito de una campaña de email marketing?', answer: 'Más allá de aperturas y clics, el éxito se mide por conversiones y por ingresos atribuidos a cada flujo. Configuramos el seguimiento para conectar cada envío con su resultado en tu CRM o tienda online, lo que permite calcular el ROI real, identificar qué segmentos compran más y optimizar continuamente subject lines, frecuencia y contenidos.' },
      { question: '¿Qué es deliverability y por qué importa?', answer: 'Deliverability es la capacidad de que tus correos lleguen a la bandeja de entrada y no a spam. Depende de la autenticación del dominio (SPF, DKIM, DMARC), la reputación del remitente, la calidad de la lista y el comportamiento de los destinatarios. Sin un deliverability adecuado, todo el trabajo de estrategia y diseño se pierde: por eso lo tratamos como infraestructura, no como detalle.' },
      { question: '¿Pueden integrarse las campañas con mi tienda online o CRM existente?', answer: 'Sí. Conectamos las plataformas de email con tu tienda (Shopify, WooCommerce, VTEX) y tu CRM para activar flujos basados en comportamiento real: carritos abandonados, post-compra, reactivación de clientes inactivos, recompra y upsell. La integración permite que cada correo dispare por el evento correcto y se atribuya a la conversión correspondiente.' },
    ],
  },
]

const serviceBySlug = new Map(services.map((service) => [service.slug, service]))

export function getService(slug: string | undefined): Service | undefined {
  return slug ? serviceBySlug.get(slug) : undefined
}
