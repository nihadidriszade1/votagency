import { useEffect, useRef } from 'react'

// "Hörümçək toru" fonu: yavaş üzən nöqtələr bir-birinə nazik xətlərlə bağlanır; kursor yaxınlaşanda
// nöqtələr ona tor kimi bağlanır və azca çəkilir. Bənövşəyi + mavi. Mobil cihazda daha az nöqtə, kursor yoxdur.
// Hərəkəti azaltmaq seçilibsə (prefers-reduced-motion) və ya tab gizlidirsə animasiya dayanır.
export default function SpiderWeb() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const fine = window.matchMedia('(pointer: fine)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    type Node = { x: number; y: number; vx: number; vy: number; c: string }
    let nodes: Node[] = []
    const mouse = { x: -9999, y: -9999 }
    const RENG = ['139,92,246', '59,130,246', '56,189,248']

    const qur = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const say = Math.min(fine ? 90 : 40, Math.round((w * h) / 16000))
      nodes = Array.from({ length: say }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        c: RENG[i % RENG.length],
      }))
    }

    const MESAFE = 130
    const KURSOR = 190
    let kadr = 0
    const ciz = () => {
      ctx.clearRect(0, 0, w, h)
      for (const n of nodes) {
        // kursor yaxındırsa yüngülcə ona doğru çəkilir — tor gərilir
        const dxm = mouse.x - n.x
        const dym = mouse.y - n.y
        const dm = Math.hypot(dxm, dym)
        if (dm < KURSOR && dm > 1) {
          n.x += (dxm / dm) * 0.35
          n.y += (dym / dm) * 0.35
        }
        n.x += n.vx
        n.y += n.vy
        if (n.x < -20) n.x = w + 20
        if (n.x > w + 20) n.x = -20
        if (n.y < -20) n.y = h + 20
        if (n.y > h + 20) n.y = -20
      }
      ctx.lineWidth = 0.7
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < MESAFE) {
            ctx.strokeStyle = `rgba(${a.c},${(1 - d / MESAFE) * 0.22})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
        const dm = Math.hypot(mouse.x - a.x, mouse.y - a.y)
        if (dm < KURSOR) {
          ctx.strokeStyle = `rgba(${a.c},${(1 - dm / KURSOR) * 0.55})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.stroke()
        }
        ctx.fillStyle = `rgba(${a.c},0.7)`
        ctx.beginPath()
        ctx.arc(a.x, a.y, 1.3, 0, Math.PI * 2)
        ctx.fill()
      }
      kadr = requestAnimationFrame(ciz)
    }

    const hereket = (e: PointerEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const cix = () => {
      mouse.x = -9999
      mouse.y = -9999
    }
    const gorunus = () => {
      cancelAnimationFrame(kadr)
      if (!document.hidden) kadr = requestAnimationFrame(ciz)
    }

    qur()
    kadr = requestAnimationFrame(ciz)
    window.addEventListener('resize', qur)
    if (fine) {
      window.addEventListener('pointermove', hereket, { passive: true })
      document.addEventListener('pointerleave', cix)
    }
    document.addEventListener('visibilitychange', gorunus)
    return () => {
      cancelAnimationFrame(kadr)
      window.removeEventListener('resize', qur)
      window.removeEventListener('pointermove', hereket)
      document.removeEventListener('pointerleave', cix)
      document.removeEventListener('visibilitychange', gorunus)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />
}
