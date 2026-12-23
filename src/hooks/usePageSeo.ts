import { useEffect } from 'react'
import { DIL, DILLER, t, yol } from '../dil'

export const SITE_URL = 'https://www.votagency.info.az'

export const HOME_SEO = {
  title: 'Rəqəmsal agentlik Bakıda: AI, CRM, ERP, QR, sayt | VOT Agency',
  description:
    'VOT Agency biznesə A-dan Z-yə rəqəmsal sistemlər qurur: AI avtomatlaşdırma, CRM, ERP, anbar, QR menyu, sayt, SMM və reklam. Bakı, 10 canlı demo.',
  keywords:
    'rəqəmsal agentlik, digital agentlik bakı, ai avtomatlaşdırma, qr menyu, crm sistemi, crm baku, erp sistemi, erp baku, anbar proqramı, ai çatbot, whatsapp bot, biznes avtomatlaşdırılması, smm xidməti, smm baku, smm agentliyi, target reklam, targetolog baku, sayt hazırlanması, veb sayt hazırlanması, seo baku, reels çəkilişi, tanıtım videosu, restoran üçün proqram, klinika üçün crm, otel üçün proqram, tədris mərkəzi üçün proqram, VOT Agency, Bakı, Azərbaycan',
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

export function usePageSeo({ title: xamT, description: xamD, keywords, path }: PageSeoOptions) {
  const title = t(xamT), description = t(xamD)
  useEffect(() => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`
    const fullUrl = SITE_URL + yol(cleanPath)

    document.title = title
    setMeta('name', 'title', title)
    setMeta('name', 'description', description)
    if (keywords && DIL === 'az') setMeta('name', 'keywords', keywords)

    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', fullUrl)

    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)

    setLink('canonical', fullUrl)
    if (!cleanPath.startsWith('/demo')) for (const d of DILLER) setLink('alternate', SITE_URL + yol(cleanPath, d), ['hreflang', d])
    setLink('alternate', SITE_URL + cleanPath, ['hreflang', 'x-default'])
  }, [title, description, keywords, path])
}
