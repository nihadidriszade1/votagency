// Hero-da sapdan asılan hörümçək: yavaşca yellənir və enib-qalxır; üstünə gələndə (və ya toxunanda) sürətlə yuxarı dırmaşır.
// Hərəkət CSS animasiyasıdır (index.css: .hormucek-*), prefers-reduced-motion-da dayanır.
export default function HangingSpider({ className = '' }: { className?: string }) {
  return (
    <div className={`hormucek pointer-events-none select-none ${className}`} aria-hidden="true">
      <div className="hormucek-yelle">
        <div className="hormucek-sap" />
        <svg className="hormucek-beden pointer-events-auto" viewBox="0 0 60 60" width="52" height="52">
          <defs>
            <radialGradient id="hb" cx="40%" cy="35%" r="70%">
              <stop offset="0" stopColor="#4c4f86" />
              <stop offset="1" stopColor="#0b0f1f" />
            </radialGradient>
          </defs>
          {/* ayaqlar */}
          <g stroke="#818cf8" strokeWidth="2" strokeLinecap="round" fill="none" className="hormucek-ayaq">
            <path d="M24 30 Q14 22 6 26" /><path d="M24 33 Q12 32 4 38" /><path d="M25 36 Q15 42 9 50" /><path d="M26 38 Q20 47 18 56" />
            <path d="M36 30 Q46 22 54 26" /><path d="M36 33 Q48 32 56 38" /><path d="M35 36 Q45 42 51 50" /><path d="M34 38 Q40 47 42 56" />
          </g>
          {/* bədən */}
          <ellipse cx="30" cy="37" rx="9" ry="11" fill="url(#hb)" stroke="#8b5cf6" strokeOpacity="0.6" />
          <circle cx="30" cy="25" r="6.5" fill="url(#hb)" stroke="#8b5cf6" strokeOpacity="0.6" />
          {/* gözlər */}
          <circle cx="27.6" cy="24" r="1.6" fill="#38bdf8" className="hormucek-goz" />
          <circle cx="32.4" cy="24" r="1.6" fill="#38bdf8" className="hormucek-goz" />
          {/* bel naxışı */}
          <path d="M30 31 L27 38 L30 44 L33 38 Z" fill="#8b5cf6" fillOpacity="0.55" />
        </svg>
      </div>
    </div>
  )
}
