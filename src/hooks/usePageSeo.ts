import { useEffect } from 'react'

export const SITE_URL = 'https://www.votagency.info.az'

export const HOME_SEO = {
  title: 'VOT Agency — Rəqəmsal Həllər',
  description:
    'Bakıda SMM xidməti, SEO optimizasiya, veb-sayt hazırlanması, Instagram Reels çəkilişi, target reklam, CRM və AI avtomatlaşdırma. VOT Agency — pulsuz SWOT analizi.',
  keywords:
    'smm xidməti, smm bakı, smm agentliyi, seo xidməti, seo optimizasiya, google-da önə çıxmaq, veb sayt hazırlanması, sayt hazırlanması bakı, reels çəkilişi, video çəkiliş, mobiloqrafiya, instagram reklam, target reklam, tanıtım videosu, crm sistemi, ai avtomatlaşdırma, VOT Agency, Bakı, Azərbaycan',
  path: '/',
}

interface PageSeoOptions {
  title: string
  description: string
  keywords?: string
  path: string
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

function setLink(rel: string, href: string, extraAttr?: [string, string]) {
  const selector = extraAttr
    ? `link[rel="${rel}"][${extraAttr[0]}="${extraAttr[1]}"]`
    : `link[rel="${rel}"]`
  let el = document.querySelector<HTMLLinkElement>(selector)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    if (extraAttr) el.setAttribute(extraAttr[0], extraAttr[1])
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function usePageSeo({ title, description, keywords, path }: PageSeoOptions) {
  useEffect(() => {
    const cleanPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`
    const fullUrl = `${SITE_URL}${cleanPath}`

    document.title = title
    setMeta('name', 'title', title)
    setMeta('name', 'description', description)
    if (keywords) setMeta('name', 'keywords', keywords)

    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', fullUrl)

    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)

    setLink('canonical', fullUrl)
    setLink('alternate', fullUrl, ['hreflang', 'az'])
    setLink('alternate', fullUrl, ['hreflang', 'x-default'])
  }, [title, description, keywords, path])
}
