import type { ElementType, Key } from 'react'
import { Link } from 'react-router'
import { DIL, t, yol, yox } from './index'

// JSX-in içindəki mətni və oxunan atributları tərcümə edir. Data faylları və məntiq Azərbaycanca qalır.
type P = Record<string, unknown>
type F = (type: ElementType, props: P, key?: Key, ...q: unknown[]) => unknown
const ATR = ['alt', 'aria-label', 'title', 'placeholder', 'aria-roledescription']
const usaq = (c: unknown): unknown => (typeof c === 'string' ? t(c) : Array.isArray(c) ? c.map(usaq) : c)
export const sar = (f: F): F => DIL === 'az' ? f : (type, props, key, ...q) => {
  const link = (type as unknown) === Link
  if (!link && typeof type !== 'string') return f(type, props, key, ...q)
  if (type === 'script' || type === 'style' || props['data-xam']) return f(type, props, key, ...q)
  const p: P = { ...props }
  if ('children' in p) p.children = usaq(p.children)
  for (const a of ATR) if (typeof p[a] === 'string') p[a] = t(p[a] as string)
  if (type === 'a' && typeof p.href === 'string') p.href = yol(p.href)
  if (link && typeof p.to === 'string' && DIL === 'ru') p.to = yol(p.to).replace(/^\/ru(?=\/|$)/, '') || '/'
  if (link && typeof p.to === 'string' && (p.to.startsWith('/demo') || yox(p.to))) { const { to, ...qalan } = p; return f('a', { ...qalan, href: to }, key, ...q) }
  return f(type, p, key, ...q)
}
