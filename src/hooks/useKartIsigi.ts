import { useEffect } from 'react'

// Bütün .glass-card kartlarında kursorun yerini --mx/--my kimi yazır (index.css-dəki işıq izləmə üçün). Bir qlobal dinləyici.
export function useKartIsigi() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const hereket = (e: PointerEvent) => {
      const kart = (e.target as HTMLElement | null)?.closest?.('.glass-card') as HTMLElement | null
      if (!kart) return
      const r = kart.getBoundingClientRect()
      kart.style.setProperty('--mx', `${e.clientX - r.left}px`)
      kart.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointermove', hereket, { passive: true })
    return () => window.removeEventListener('pointermove', hereket)
  }, [])
}
