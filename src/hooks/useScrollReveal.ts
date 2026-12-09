import { useEffect, useRef, useState } from 'react'

// SSR/prerender-safe scroll reveal: starts visible so static HTML & LCP never hide content from Googlebot or fast readers,
// and progressively enhances below-the-fold sections on scroll without hydration mismatches.
export function useScrollReveal<T extends HTMLElement>() {
  const [isVisible, setIsVisible] = useState(true)
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = el.getBoundingClientRect()
    // Only animate elements that start clearly below the current viewport
    if (rect.top <= window.innerHeight * 0.92) {
      return
    }

    setIsVisible(false)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(el)
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -32px 0px',
      },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, isVisible] as const
}
