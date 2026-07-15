import { Link } from 'react-router-dom'
import { siteConfig } from '@/config/site'
import { useDocumentMeta, type DocumentMeta } from '@/hooks/useDocumentMeta'
import styles from '@/styles/PrivacyPolicy.module.css'

const CANONICAL = `${siteConfig.url}${siteConfig.privacyPath}`
const LAST_UPDATED = '2026-07-14'

const META: DocumentMeta = {
  title: 'Política de Privacidad | Stellaris',
  description:
    'Política de Tratamiento de Datos Personales y Privacidad de Stellaris. Conoce qué datos recopilamos, para qué los usamos, cómo los protegemos y cuáles son tus derechos según la Ley 1581 de 2012.',
  canonical: CANONICAL,
  ogType: 'article',
}

const JSONLD: Record<string, unknown>[] = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Política de Tratamiento de Datos Personales y Privacidad',
    description: META.description,
    url: CANONICAL,
    inLanguage: 'es-CO',
    dateModified: LAST_UPDATED,
    publisher: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${siteConfig.url}/` },
      { '@type': 'ListItem', position: 2, name: 'Política de privacidad', item: CANONICAL },
    ],
  },
]

/** Política de Tratamiento de Datos Personales (portada del sitio anterior). */
export default function PrivacyPolicyPage() {
  useDocumentMeta(META, JSONLD)

  return (
    <>
      <section className={styles.header} aria-labelledby="privacy-heading">
        <div className={`wrap ${styles.inner}`}>
          <nav aria-label="Migas de pan" className={styles.breadcrumbs}>
            <ol>
              <li>
                <Link to="/">← Inicio</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Política de privacidad</li>
            </ol>
          </nav>

          <h1 id="privacy-heading">Política de Tratamiento de Datos Personales y Privacidad</h1>
          <p className={styles.meta}>
            Stellaris — Especialistas en Marketing Digital · <a href={siteConfig.url}>stellaris.com.co</a>
          </p>
          <p className={styles.meta}>
            Última actualización: <time dateTime={LAST_UPDATED}>14 de julio de 2026</time>
          </p>
        </div>
      </section>

      <article className={`wrap ${styles.article}`} aria-labelledby="privacy-heading">
        <section aria-labelledby="quienes-somos">
          <h2 id="quienes-somos">1. ¿Quiénes somos?</h2>
          <p>
            Stellaris es un colectivo de profesionales independientes (freelancers) especializados en
            servicios de marketing digital, que incluyen: gestión de redes sociales, diseño y desarrollo de
            sitios web, gestión de WhatsApp Marketing y email marketing. Operamos bajo la marca «Stellaris» y
            a través del sitio web stellaris.com.co.
          </p>
          <p>
            No somos una sociedad comercial constituida ante Cámara de Comercio en Colombia. Somos un grupo de
            personas naturales que prestan servicios de manera independiente y coordinada bajo un propósito
            común: generar impacto digital real para nuestros clientes.
          </p>
        </section>

        <section aria-labelledby="por-que-existe">
          <h2 id="por-que-existe">2. ¿Por qué existe esta política?</h2>
          <p>
            En Stellaris valoramos profundamente la privacidad de las personas que interactúan con nosotros a
            través de nuestro sitio web, redes sociales, formularios de contacto o cualquier otro canal de
            comunicación. Esta política tiene como objetivo explicar de manera detallada:
          </p>
          <ul>
            <li>Qué datos personales podemos recopilar.</li>
            <li>Por qué los recopilamos y para qué los usamos.</li>
            <li>Cómo los protegemos.</li>
            <li>Cuáles son tus derechos sobre tu información.</li>
          </ul>
        </section>

        <section aria-labelledby="que-datos">
          <h2 id="que-datos">3. ¿Qué datos recopilamos y cómo lo hacemos?</h2>

          <h3>3.1 Datos que tú nos proporcionas voluntariamente</h3>
          <p>
            Stellaris recopila datos personales únicamente cuando tú decides compartirlos de manera activa y
            voluntaria. Esto puede ocurrir cuando:
          </p>
          <ul>
            <li>Diligencias un formulario de contacto en nuestro sitio web.</li>
            <li>Nos escribes directamente por WhatsApp, email u otro canal de comunicación.</li>
            <li>Solicitas información sobre nuestros servicios, una cotización o un diagnóstico.</li>
            <li>Te suscribes a cualquier comunicación nuestra (boletín, lista de difusión, entre otros).</li>
            <li>Interactúas con nosotros en redes sociales y nos proporcionas datos de contacto.</li>
          </ul>
          <p>
            Los datos que típicamente recopilamos son: nombre, dirección de correo electrónico, número de
            teléfono o WhatsApp, nombre de la empresa u organización (si aplica), tu cargo y el mensaje o
            consulta que nos envías.
          </p>

          <h3>3.2 Datos de navegación (no personales)</h3>
          <p>
            Nuestro sitio web puede registrar información técnica y de navegación de forma anónima, como el
            tipo de dispositivo, el navegador utilizado, páginas visitadas y tiempo de permanencia, con fines
            de análisis y mejora del sitio. Esta información no permite identificarte personalmente.
          </p>
        </section>

        <section aria-labelledby="para-que">
          <h2 id="para-que">4. ¿Para qué usamos tus datos?</h2>
          <p>Los datos que compartes con nosotros se utilizan exclusivamente para:</p>
          <ul>
            <li>Responderte y gestionar tu consulta o solicitud de información.</li>
            <li>Enviarte la propuesta, cotización o diagnóstico que hayas solicitado.</li>
            <li>
              Mantenerte informado sobre nuestros servicios, novedades o contenido relevante, siempre que
              hayas dado tu consentimiento para ello.
            </li>
            <li>
              Contactarte a través de los canales que nos has facilitado (email, WhatsApp o llamada) para dar
              seguimiento a tu interés en nuestros servicios.
            </li>
            <li>
              Mejorar la calidad de nuestras comunicaciones y servicios basándonos en tus comentarios y
              preferencias.
            </li>
          </ul>
        </section>

        <section aria-labelledby="caracter-voluntario">
          <h2 id="caracter-voluntario">5. Carácter voluntario del suministro de datos</h2>
          <p>
            <strong>Importante:</strong> el suministro de tus datos personales es completamente voluntario.
            Nadie está obligado a proporcionarnos información personal para navegar en nuestro sitio web. Solo
            te pediremos datos cuando tú decidas contactarnos de forma activa. Al completar un formulario o
            escribirnos directamente, entendemos que nos estás otorgando tu consentimiento explícito para
            contactarte con la finalidad que nos indicaste.
          </p>
          <p>
            En cualquier momento puedes retirar tu consentimiento, solicitarnos que dejemos de contactarte o
            que eliminemos tus datos de nuestros registros, sin que esto tenga ninguna consecuencia negativa
            para ti.
          </p>
        </section>

        <section aria-labelledby="compartir-terceros">
          <h2 id="compartir-terceros">6. ¿Compartimos tus datos con terceros?</h2>
          <p>
            <strong>No.</strong> Stellaris no vende, distribuye, alquila, cede ni comparte tus datos
            personales con terceros ajenos al colectivo. Tus datos permanecen dentro de nuestros canales y
            herramientas internas de trabajo.
          </p>
          <p>
            Los miembros de Stellaris que tienen acceso a la información de contacto solo la utilizan en el
            marco de la prestación de los servicios que nos has solicitado o en las comunicaciones que hayas
            autorizado. No existe ningún proceso de transferencia de datos a bases externas, plataformas de
            terceros comerciales o entidades ajenas a nuestra operación.
          </p>
        </section>

        <section aria-labelledby="almacenamiento">
          <h2 id="almacenamiento">7. ¿Cómo almacenamos y protegemos tus datos?</h2>
          <p>
            Los datos de contacto que nos compartes se almacenan en nuestros canales internos de comunicación
            y gestión (herramientas de mensajería, correo electrónico, hojas de trabajo internas), los cuales
            cuentan con medidas básicas de seguridad propias de cada plataforma.
          </p>
          <p>
            Aunque somos un grupo independiente y no contamos con una infraestructura corporativa formal,
            adoptamos prácticas de manejo responsable de la información, que incluyen:
          </p>
          <ul>
            <li>Acceso restringido a los datos, solo por los miembros del equipo que los requieren.</li>
            <li>
              No almacenamos información sensible (datos bancarios, documentos de identidad, contraseñas,
              entre otros).
            </li>
            <li>
              Usamos plataformas reconocidas con sus propias políticas de seguridad para gestionar las
              comunicaciones (Google Workspace, WhatsApp Business, entre otros).
            </li>
          </ul>
        </section>

        <section aria-labelledby="conservacion">
          <h2 id="conservacion">8. ¿Cuánto tiempo conservamos tus datos?</h2>
          <p>
            Conservamos tu información de contacto el tiempo necesario para atender la solicitud que nos
            realizaste y, si es el caso, durante el tiempo de la relación comercial activa. Si en algún
            momento nos indicas que no deseas seguir siendo contactado, eliminamos tu información de nuestros
            registros activos en un plazo razonable.
          </p>
        </section>

        <section aria-labelledby="derechos">
          <h2 id="derechos">9. Tus derechos sobre tu información</h2>
          <p>En cualquier momento tienes derecho a:</p>
          <ul>
            <li>Conocer qué datos tuyos tenemos en nuestros registros.</li>
            <li>Solicitar la corrección de datos inexactos o desactualizados.</li>
            <li>Pedir la eliminación de tus datos de nuestras bases de contacto.</li>
            <li>Revocar el consentimiento para recibir comunicaciones nuestras.</li>
            <li>Solicitar que dejemos de contactarte por cualquier canal.</li>
          </ul>
          <p>
            Para ejercer cualquiera de estos derechos, puedes escribirnos directamente a través de los canales
            de contacto disponibles en stellaris.com.co, o mediante el correo{' '}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. Atenderemos tu solicitud a la mayor
            brevedad posible.
          </p>
        </section>

        <section aria-labelledby="canales">
          <h2 id="canales">10. Canales de contacto y comunicación</h2>
          <p>
            Cuando nos dejas tus datos, autorizas a Stellaris a contactarte por los canales que hayas
            facilitado, con los siguientes propósitos, según lo que tú hayas indicado:
          </p>
          <ul>
            <li>Responderte consultas o solicitudes de información sobre nuestros servicios.</li>
            <li>Enviarte propuestas, diagnósticos o materiales que hayas pedido.</li>
            <li>
              Informarte sobre contenido, ofertas o novedades relevantes de Stellaris, si así lo autorizaste.
            </li>
          </ul>
          <p>
            En ningún caso te contactaremos de forma masiva, invasiva o sin que hayas iniciado algún tipo de
            interacción previa con nosotros o sin tu consentimiento expreso.
          </p>
        </section>

        <section aria-labelledby="cookies">
          <h2 id="cookies">11. Uso de cookies y herramientas de análisis</h2>
          <p>
            Nuestro sitio web puede utilizar cookies propias o de terceros —como herramientas de analítica y
            el píxel de Meta (Facebook) para la medición de campañas publicitarias— con el fin de entender el
            comportamiento de los visitantes, medir resultados y mejorar la experiencia del sitio.
          </p>
          <p>
            Estas herramientas de terceros solo se activan si las aceptas en el aviso de cookies que se
            muestra al visitar el sitio. Puedes rechazarlas sin que esto afecte tu navegación, y también
            puedes configurar tu navegador para bloquearlas si así lo prefieres.
          </p>
        </section>

        <section aria-labelledby="cambios">
          <h2 id="cambios">12. Cambios en esta política</h2>
          <p>
            Stellaris se reserva el derecho de actualizar esta política cuando sea necesario para reflejar
            cambios en nuestras prácticas o en la normativa aplicable. Cualquier cambio relevante será
            comunicado a través de nuestro sitio web. Te recomendamos revisar esta página de manera periódica.
          </p>
        </section>

        <section aria-labelledby="marco-legal">
          <h2 id="marco-legal">13. Marco legal de referencia</h2>
          <p>
            Esta política se enmarca en el espíritu de la{' '}
            <strong>Ley 1581 de 2012 (Ley de Protección de Datos Personales de Colombia)</strong> y su{' '}
            <strong>Decreto Reglamentario 1377 de 2013</strong>, así como en las buenas prácticas
            internacionales de manejo responsable de información personal.
          </p>
          <p>
            Dado que Stellaris opera como un grupo de personas naturales independientes y no como persona
            jurídica registrada, esta política refleja nuestro compromiso ético con la privacidad de quienes
            interactúan con nosotros, más allá de cualquier obligación formal de registro ante autoridades
            competentes.
          </p>
        </section>

        <section aria-labelledby="contacto">
          <h2 id="contacto">14. Contacto</h2>
          <p>
            Si tienes preguntas sobre esta política o sobre el manejo de tus datos personales, puedes
            contactarnos a través de:
          </p>
          <ul>
            <li>
              Nuestro <a href="/#diagnostico">formulario de contacto</a> en stellaris.com.co
            </li>
            <li>Nuestro WhatsApp de atención (disponible en el sitio web)</li>
            <li>
              Nuestro correo electrónico <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li>Nuestras redes sociales oficiales</li>
          </ul>
        </section>
      </article>
    </>
  )
}
