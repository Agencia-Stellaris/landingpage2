import logoUrl from '@/assets/stellaris_Isologo.png'

/**
 * Configuración central del sitio y la campaña.
 * Un único lugar para URLs, endpoints y metadatos reutilizables.
 */

const ENDPOINT =
  'https://script.google.com/macros/s/AKfycbzrHfxczSEx0hS0feM-_QrOaMNaCxLxOl2IJv78QM006Wo76S8Je39SGIkUt1RdKKeaBA/exec'

export const siteConfig = {
  name: 'Stellaris',
  url: 'https://www.stellaris.com.co',
  locale: 'es_CO',
  email: 'hola@stellaris.com.co',
  /* Assets locales: el sitio anterior desaparece al desplegar este, así que
     nada puede apuntar a sus URLs hasheadas. */
  logo: logoUrl,
  ogImage: 'https://www.stellaris.com.co/og-default.png',
  privacyPath: '/politica-de-privacidad',
  social: {
    linkedin: 'https://www.linkedin.com/company/agenciastellaris/',
    instagram: 'https://www.instagram.com/agenciastellaris',
    facebook: 'https://www.facebook.com/agenciastellaris',
  },
} as const

/**
 * Endpoint del backend (Google Apps Script). Si está vacío, la landing
 * opera en MODO DEMO: valida y muestra el éxito sin enviar datos.
 */
export const leadConfig = {
  endpoint: ENDPOINT,
  demoMode: !ENDPOINT,
  privacyPath: siteConfig.privacyPath,
} as const
