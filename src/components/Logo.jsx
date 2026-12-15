export default function Logo({ dark = false }) {
  const fg = dark ? '#F3EFE6' : '#15120F'
  return (
    <span className="inline-flex items-center gap-2">
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <rect x="4" y="22" width="24" height="5" rx="1.5" fill="#FF4D1C" />
        <rect x="7" y="15.5" width="18" height="5" rx="1.5" fill={fg} />
        <rect x="10" y="9" width="12" height="5" rx="1.5" fill={fg} />
        <rect x="13" y="2.5" width="6" height="5" rx="1.5" fill="#D4FF3A" stroke={fg} strokeWidth="1" />
      </svg>
      <span className={`font-display text-2xl font-extrabold tracking-tight ${dark ? 'text-paper' : 'text-ink'}`}>
        estrato<span className="text-ember">.</span>
      </span>
    </span>
  )
}
