export function Loqo({ acik = false }: { acik?: boolean }) {
  const herf = acik ? '#FFFFFF' : '#2F3238'
  const alt = acik ? '#B9B3CB' : '#5F6368'
  return (
    <svg width="113" height="47" viewBox="0 0 220 92" role="img" aria-label="VOT Agency">
      <defs>
        <linearGradient id={acik ? 'vy-og2' : 'vy-og'} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={acik ? '#7B5CFF' : '#5B2EE5'} /><stop offset="1" stopColor={acik ? '#A77BFF' : '#8A3BE0'} />
        </linearGradient>
      </defs>
      <text x="0" y="62" fontFamily="VLogo, sans-serif" fontWeight="800" fontSize="74" fill={herf} letterSpacing="-2">V</text>
      <circle cx="97" cy="36" r="24" fill="none" stroke={`url(#${acik ? 'vy-og2' : 'vy-og'})`} strokeWidth="13" />
      <circle cx="116" cy="15" r="8" fill="#4FD8E0" />
      {/* O hərfi halqa kimi çəkilib; mətn kimi də oxunsun deyə görünməz hərf */}
      <text x="72" y="62" fontSize="74" fillOpacity="0">O</text>
      <text x="129" y="62" fontFamily="VLogo, sans-serif" fontWeight="800" fontSize="74" fill={herf}>T</text>
      <text x="4" y="88" fontFamily="VLogo, sans-serif" fontWeight="600" fontSize="17" fill={alt} letterSpacing="10.5">AGENCY</text>
    </svg>
  )
}
