import { useId } from 'react'

// VOT Agency loqosu: lüks 3D qatlanan geometrik "V" prizması + rəqəmsal parıltı ulduzu.
// useId() ilə hər nüsxədə unikal gradient ID-ləri (SSR + çoxlu render üçün tam təhlükəsiz).
type Props = { size?: 'sm' | 'md' }

export function VotMark({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '')
  const leftGrad = `vot-l-${uid}`
  const rightGrad = `vot-r-${uid}`
  const sparkGrad = `vot-s-${uid}`

  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={leftGrad} x1="6" y1="8" x2="22" y2="33" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#eef2ff" />
          <stop offset="100%" stopColor="#c7d2fe" />
        </linearGradient>
        <linearGradient id={rightGrad} x1="34" y1="9" x2="18" y2="31" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="48%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#6d28d9" />
        </linearGradient>
        <linearGradient id={sparkGrad} x1="20" y1="4" x2="20" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>

      {/* Subtle architectural diamond halo */}
      <path
        d="M20 3.5L36.5 20L20 36.5L3.5 20L20 3.5Z"
        stroke={`url(#${rightGrad})`}
        strokeOpacity="0.16"
        strokeWidth="1"
      />

      {/* Left platinum sculpted wing */}
      <path
        d="M6.8 10.5H14.2L21.5 26.2L17.9 32.1C17.3 33.1 15.9 33.1 15.3 32.1L6.8 10.5Z"
        fill={`url(#${leftGrad})`}
      />

      {/* Right electric violet → cyan interlocking wing */}
      <path
        d="M25.8 10.5H33.2L22.2 29.8L18.4 23.1L25.8 10.5Z"
        fill={`url(#${rightGrad})`}
      />

      {/* Folded ribbon inner highlight for crisp depth */}
      <path
        d="M18.4 23.1L21.5 26.2L17.9 32.1L18.4 23.1Z"
        fill="#312e81"
        fillOpacity="0.45"
      />

      {/* Digital precision spark at top center */}
      <path
        d="M20 5.5L21.05 8.45L24 9.5L21.05 10.55L20 13.5L18.95 10.55L16 9.5L18.95 8.45L20 5.5Z"
        fill={`url(#${sparkGrad})`}
      />
    </svg>
  )
}

export default function VotLogo({ size = 'md' }: Props) {
  const isMd = size === 'md'
  const tile = isMd ? 'w-11 h-11 rounded-[14px]' : 'w-9 h-9 rounded-[11px]'
  const mark = isMd ? 'w-7 h-7' : 'w-6 h-6'

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span className="relative inline-flex">
        {/* Ambient luminous aura behind tile */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-0.5 rounded-[15px] bg-gradient-to-br from-mor/55 via-mavi/35 to-goy/45 opacity-45 blur-[6px] transition-opacity duration-300 group-hover:opacity-85"
        />
        <span
          className={`relative ${tile} flex items-center justify-center bg-gradient-to-br from-[#191534] via-[#0e1226] to-[#070a16] border border-white/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.16),0_6px_22px_-6px_rgba(139,92,246,0.5)] transition-transform duration-300 group-hover:scale-105`}
        >
          <VotMark className={mark} />
        </span>
      </span>

      <span className="flex flex-col leading-none">
        <span className={`font-heading tracking-[-0.03em] flex items-baseline gap-1.5 ${isMd ? 'text-[1.18rem] sm:text-[1.3rem]' : 'text-[1.05rem]'}`}>
          <span className="font-extrabold text-white">VOT</span>
          <span className="font-medium bg-gradient-to-r from-[#ede9fe] via-[#c4b5fd] to-[#7dd3fc] bg-clip-text text-transparent">
            Agency
          </span>
        </span>
        {isMd && (
          <span className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.22em] text-slate-400 group-hover:text-slate-300 transition-colors">
            rəqəmsal həllər
          </span>
        )}
      </span>
    </span>
  )
}
