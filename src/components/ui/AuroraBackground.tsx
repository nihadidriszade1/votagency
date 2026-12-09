// Relay üslubunda fon: tünd fon üzərində yuxarı-sağdan düşən bənövşəyi/çəhrayı aurora pərdələri + zəif dənəcik.
// Saf CSS (blur + mix-blend), canvas/WebGL yoxdur; prefers-reduced-motion-da hərəkət dayanır (index.css).
export default function AuroraBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-tund-qara">
      <div
        className="aurora-layer"
        style={{
          top: '-28%', right: '-18%', width: '78vw', height: '70vh',
          background: 'linear-gradient(115deg, transparent 18%, rgba(59,130,246,0.20) 42%, rgba(139,92,246,0.30) 54%, rgba(76,29,149,0.30) 70%, transparent 86%)',
        }}
      />
      <div
        className="aurora-layer"
        style={{
          top: '-10%', right: '6%', width: '42vw', height: '58vh',
          background: 'linear-gradient(160deg, transparent 20%, rgba(139,92,246,0.16) 48%, transparent 78%)',
          animationDuration: '24s', animationDirection: 'reverse',
        }}
      />
      <div
        className="aurora-layer"
        style={{
          bottom: '-35%', left: '-20%', width: '60vw', height: '55vh',
          background: 'radial-gradient(closest-side, rgba(59,130,246,0.07), transparent)',
          animationDuration: '30s',
        }}
      />
      {/* Dənəcik — kino teksturu */}
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,transparent_35%,rgba(0,0,0,0.85)_100%)]" />
    </div>
  )
}
