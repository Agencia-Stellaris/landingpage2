import { useEffect } from 'react'

export interface DocumentMeta {
  title: string
  description: string
  canonical: string
  robots?: string
  ogType?: string
}

type JsonLd = Record<string, unknown>

/**
 * Actualiza los metadatos del <head> (title, description, canonical, OG) y
 * opcionalmente inyecta JSON-LD para una ruta. Restaura los valores previos al
 * desmontar, de modo que volver a la home conserva los metadatos estáticos de
 * index.html. Pasa referencias estables (constantes de módulo) en `meta`/`jsonLd`.
 */
export function useDocumentMeta(meta: DocumentMeta, jsonLd?: JsonLd[]): void {
  useEffect(() => {
    const restorers: Array<() => void> = []

    const prevTitle = document.title
    document.title = meta.title
    restorers.push(() => {
      document.title = prevTitle
    })

    const set = (selector: string, attr: 'content' | 'href', value: string | undefined) => {
      if (value === undefined) return
      const el = document.head.querySelector(selector)
      if (!el) return
      const prev = el.getAttribute(attr)
      el.setAttribute(attr, value)
      restorers.push(() => {
        if (prev !== null) el.setAttribute(attr, prev)
      })
    }

    set('meta[name="description"]', 'content', meta.description)
    set('link[rel="canonical"]', 'href', meta.canonical)
    if (meta.robots) set('meta[name="robots"]', 'content', meta.robots)
    set('meta[property="og:title"]', 'content', meta.title)
    set('meta[property="og:description"]', 'content', meta.description)
    set('meta[property="og:url"]', 'content', meta.canonical)
    set('meta[property="og:type"]', 'content', meta.ogType ?? 'article')
    set('meta[name="twitter:title"]', 'content', meta.title)
    set('meta[name="twitter:description"]', 'content', meta.description)

    if (jsonLd?.length) {
      const nodes = jsonLd.map((item) => {
        const node = document.createElement('script')
        node.type = 'application/ld+json'
        node.dataset.pageJsonld = 'true'
        node.textContent = JSON.stringify(item)
        document.head.appendChild(node)
        return node
      })
      restorers.push(() => nodes.forEach((node) => node.remove()))
    }

    return () => {
      for (let i = restorers.length - 1; i >= 0; i--) restorers[i]?.()
    }
  }, [meta, jsonLd])
}
