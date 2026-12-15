import { useId } from 'react'

// Ilustraciones SVG generadas en código para cada producto (sin fotos externas).
// Todas comparten la textura de "líneas de capa" que delata la impresión 3D.

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16)
  const c = (v) => Math.max(0, Math.min(255, Math.round(v + 255 * amt)))
  const r = c(n >> 16), g = c((n >> 8) & 255), b = c(n & 255)
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`
}

function wavePath(cx, top, bottom, rTop, rBottom, amp, freq) {
  const pts = []
  const steps = 40
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const y = top + (bottom - top) * t
    const r = rTop + (rBottom - rTop) * t + amp * Math.sin(t * Math.PI * freq)
    pts.push([cx + r, y])
  }
  const left = pts.map(([x, y]) => [2 * cx - x, y]).reverse()
  return 'M' + [...pts, ...left].map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L') + ' Z'
}

function qrCells(seed = 7) {
  const cells = []
  let s = seed
  for (let y = 0; y < 9; y++)
    for (let x = 0; x < 9; x++) {
      s = (s * 9301 + 49297) % 233280
      const finder = (x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5)
      if (finder ? !(x % 6 === 1 && y % 6 === 1) : s / 233280 > 0.52) cells.push([x, y])
    }
  return cells
}

const ARTS = {
  lampWave: (c, L) => (
    <>
      <circle cx="100" cy="95" r="70" fill={c} opacity=".25" />
      <path d={wavePath(100, 40, 145, 30, 44, 6, 5)} fill={c} />
      <path d={wavePath(100, 40, 145, 30, 44, 6, 5)} fill={L} />
      <ellipse cx="100" cy="95" rx="16" ry="40" fill="#fff" opacity=".35" />
      <rect x="82" y="145" width="36" height="10" rx="3" fill="#15120F" />
      <path d="M100 155 C 100 175, 140 170, 170 178" stroke="#15120F" strokeWidth="2.5" fill="none" />
    </>
  ),
  lampFacet: (c, L) => (
    <>
      <polygon points="100,30 150,70 140,140 60,140 50,70" fill={c} />
      <polygon points="100,30 150,70 100,90" fill={shade(c, 0.12)} />
      <polygon points="100,30 50,70 100,90" fill={shade(c, -0.08)} />
      <polygon points="50,70 100,90 60,140" fill={shade(c, -0.16)} />
      <polygon points="150,70 100,90 140,140" fill={shade(c, 0.05)} />
      <polygon points="100,90 60,140 140,140" fill={shade(c, -0.03)} />
      <polygon points="100,30 150,70 140,140 60,140 50,70" fill={L} />
      <polygon points="100,90 88,118 112,118" fill="#FFE9A8" opacity=".8" />
      <rect x="70" y="140" width="60" height="12" rx="3" fill="#15120F" />
    </>
  ),
  planterHex: (c, L) => {
    const hex = (cx, cy, r) =>
      Array.from({ length: 6 }, (_, i) => {
        const a = (Math.PI / 3) * i
        return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`
      }).join(' ')
    const pots = [[70, 120], [130, 120], [100, 85]]
    return (
      <>
        {pots.map(([x, y], i) => (
          <g key={i}>
            <path d={`M${x} ${y - 28} C ${x - 22} ${y - 60}, ${x - 4} ${y - 70}, ${x} ${y - 30} C ${x + 6} ${y - 72}, ${x + 26} ${y - 56}, ${x} ${y - 28}`} fill="#4E7A4A" />
            <polygon points={hex(x, y, 32)} fill={shade(c, -0.05 * i)} />
            <polygon points={hex(x, y, 32)} fill={L} />
            <polygon points={hex(x, y, 20)} fill={shade(c, -0.22)} />
          </g>
        ))}
      </>
    )
  },
  vaseRibbed: (c, L) => (
    <>
      <path d="M78 40 L122 40 L118 60 C 150 90, 150 130, 128 160 L72 160 C 50 130, 50 90, 82 60 Z" fill={c} />
      {[-30, -18, -6, 6, 18, 30].map((dx) => (
        <path key={dx} d={`M${100 + dx * 0.4} 60 C ${100 + dx * 1.4} 95, ${100 + dx * 1.4} 125, ${100 + dx * 0.9} 160`} stroke={shade(c, -0.18)} strokeWidth="3" fill="none" />
      ))}
      <path d="M78 40 L122 40 L118 60 C 150 90, 150 130, 128 160 L72 160 C 50 130, 50 90, 82 60 Z" fill={L} />
      <path d="M86 70 C 70 95, 70 125, 82 150" stroke="#fff" strokeWidth="5" opacity=".35" fill="none" strokeLinecap="round" />
      <path d="M100 40 L96 12 M104 40 L112 16 M98 40 L84 20" stroke="#8C6B3E" strokeWidth="2" />
      <circle cx="96" cy="12" r="4" fill="#D9AE4E" /><circle cx="112" cy="16" r="3" fill="#C8633F" /><circle cx="84" cy="20" r="3.5" fill="#E9DCC3" />
    </>
  ),
  controllerStand: (c, L) => (
    <>
      <rect x="40" y="150" width="120" height="16" rx="5" fill={c} />
      <rect x="40" y="150" width="120" height="16" rx="5" fill={L} />
      <rect x="62" y="80" width="10" height="72" rx="3" fill={shade(c, -0.1)} />
      <rect x="128" y="80" width="10" height="72" rx="3" fill={shade(c, -0.1)} />
      {[67, 133].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i ? 72 : 60})`}>
          <path d="M-34 -6 C -40 22, -30 34, -20 30 L -10 16 L 10 16 L 20 30 C 30 34, 40 22, 34 -6 C 30 -18, -30 -18, -34 -6 Z" fill="#2A2622" />
          <circle cx="-16" cy="2" r="5" fill="#4A443E" /><circle cx="14" cy="-2" r="2.5" fill={i ? '#FF4D1C' : '#D4FF3A'} />
          <circle cx="20" cy="4" r="2.5" fill="#F3EFE6" />
        </g>
      ))}
      <text x="100" y="162" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9" fill="#F3EFE6" opacity=".9">PLAYER_ONE</text>
    </>
  ),
  headphoneHook: (c, L) => (
    <>
      <rect x="20" y="40" width="160" height="14" fill="#8C6B3E" />
      <path d="M90 54 L90 70 C 90 100, 140 100, 140 70 L140 62" stroke={c} strokeWidth="12" fill="none" strokeLinecap="round" />
      <rect x="78" y="50" width="24" height="10" rx="2" fill={shade(c, -0.15)} />
      <path d="M85 92 C 85 150, 145 150, 145 92" stroke="#15120F" strokeWidth="9" fill="none" strokeLinecap="round" />
      <rect x="72" y="125" width="24" height="40" rx="10" fill="#15120F" />
      <rect x="134" y="125" width="24" height="40" rx="10" fill="#15120F" />
      <rect x="76" y="130" width="6" height="30" rx="3" fill={c} />
    </>
  ),
  cableClip: (c, L) => (
    <>
      <rect x="20" y="95" width="160" height="34" rx="8" fill={c} />
      <rect x="20" y="95" width="160" height="34" rx="8" fill={L} />
      {['#FF4D1C', '#2E4BFF', '#F3EFE6', '#D4FF3A'].map((col, i) => (
        <path key={i} d={`M0 ${104 + i * 6} L200 ${104 + i * 6}`} stroke={col} strokeWidth="4" />
      ))}
      {[45, 100, 155].map((x) => (
        <g key={x}>
          <path d={`M${x - 14} 95 L${x - 14} 78 C ${x - 14} 66, ${x + 14} 66, ${x + 14} 78 L${x + 14} 95`} fill={shade(c, -0.12)} />
          <rect x={x - 16} y="126" width="32" height="10" rx="3" fill={shade(c, -0.2)} />
        </g>
      ))}
    </>
  ),
  deskTray: (c, L) => (
    <>
      <path d="M30 120 L100 85 L170 120 L100 155 Z" fill={shade(c, 0.08)} />
      <path d="M30 120 L100 155 L100 172 L30 137 Z" fill={shade(c, -0.12)} />
      <path d="M170 120 L100 155 L100 172 L170 137 Z" fill={shade(c, -0.22)} />
      <path d="M30 120 L100 85 L170 120 L100 155 Z" fill={L} />
      <path d="M62 104 L132 139 M86 92 L156 127" stroke={shade(c, -0.25)} strokeWidth="3" />
      <rect x="112" y="60" width="26" height="46" rx="5" transform="rotate(-27 125 83)" fill="#15120F" />
      <path d="M52 116 L70 125" stroke="#2E4BFF" strokeWidth="4" strokeLinecap="round" />
      <circle cx="96" cy="118" r="6" fill="#D9AE4E" />
    </>
  ),
  gridbox: (c, L) => (
    <>
      <rect x="28" y="40" width="144" height="120" rx="8" fill="#15120F" />
      {[0, 1, 2].map((x) =>
        [0, 1].map((y) => (
          <g key={`${x}${y}`}>
            <rect x={34 + x * 46} y={46 + y * 56} width="42" height="52" rx="6" fill={(x + y) % 2 ? c : shade(c, -0.12)} />
            <rect x={40 + x * 46} y={52 + y * 56} width="30" height="8" rx="2" fill="#F3EFE6" opacity=".85" />
            <circle cx={50 + x * 46} cy={78 + y * 56} r="3" fill="#A7A39C" />
            <circle cx={60 + x * 46} cy={84 + y * 56} r="3" fill="#A7A39C" />
          </g>
        ))
      )}
      <rect x="28" y="40" width="144" height="120" rx="8" fill={L} />
    </>
  ),
  routerMount: (c, L) => (
    <>
      <rect x="10" y="40" width="180" height="14" fill="#8C6B3E" />
      <rect x="40" y="70" width="120" height="34" rx="6" fill="#2A2622" />
      {[52, 66, 80].map((x) => <circle key={x} cx={x} cy="87" r="3" fill="#D4FF3A" />)}
      <path d="M150 70 L162 28 M138 70 L140 24" stroke="#2A2622" strokeWidth="4" strokeLinecap="round" />
      {[52, 148].map((x) => (
        <path key={x} d={`M${x - 8} 54 L${x - 8} 110 L${x + 8} 110 L${x + 8} 54`} stroke={c} strokeWidth="7" fill="none" strokeLinejoin="round" />
      ))}
      <rect x="40" y="128" width="120" height="22" rx="5" fill="#F3EFE6" stroke="#15120F" strokeWidth="2" />
      {[60, 85, 110, 135].map((x) => <rect key={x} x={x - 5} y="134" width="10" height="10" rx="2" fill="#15120F" />)}
      <path d="M44 128 L44 54 M156 128 L156 54" stroke={c} strokeWidth="5" />
      <rect x="10" y="40" width="180" height="14" fill={L} />
    </>
  ),
  hoseAdapter: (c, L) => (
    <>
      <rect x="40" y="70" width="50" height="60" rx="6" fill={c} />
      <path d="M90 70 L120 85 L120 115 L90 130 Z" fill={shade(c, -0.1)} />
      <rect x="120" y="85" width="50" height="30" rx="5" fill={shade(c, 0.06)} />
      <g fill={L}><rect x="40" y="70" width="50" height="60" rx="6" /><rect x="120" y="85" width="50" height="30" rx="5" /></g>
      {[50, 62, 74].map((x) => <rect key={x} x={x} y="66" width="6" height="68" rx="2" fill={shade(c, -0.2)} />)}
      <path d="M40 150 L90 150 M120 150 L170 150" stroke="#15120F" strokeWidth="2" />
      <text x="65" y="166" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10" fill="#15120F">Ø 35</text>
      <text x="145" y="166" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10" fill="#15120F">Ø 22</text>
    </>
  ),
  knob: (c, L) => (
    <>
      <circle cx="100" cy="100" r="58" fill={c} />
      {Array.from({ length: 18 }, (_, i) => {
        const a = (i / 18) * Math.PI * 2
        return <circle key={i} cx={100 + 58 * Math.cos(a)} cy={100 + 58 * Math.sin(a)} r="7" fill={shade(c, -0.1)} />
      })}
      <circle cx="100" cy="100" r="44" fill={shade(c, 0.08)} />
      <circle cx="100" cy="100" r="58" fill={L} />
      <rect x="96" y="58" width="8" height="30" rx="4" fill="#FF4D1C" />
      <path d="M30 170 L60 150 M170 30 L140 50" stroke="#15120F" strokeWidth="2" strokeDasharray="4 4" />
    </>
  ),
  qrStand: (c, L) => (
    <>
      <path d="M50 160 L70 40 L150 40 L170 160 Z" fill={c} />
      <path d="M50 160 L70 40 L150 40 L170 160 Z" fill={L} />
      <rect x="74" y="66" width="72" height="72" rx="4" fill="#F3EFE6" />
      {qrCells().map(([x, y]) => (
        <rect key={`${x}-${y}`} x={78 + x * 7.1} y={70 + y * 7.1} width="7.1" height="7.1" fill="#15120F" />
      ))}
      <text x="110" y="58" textAnchor="middle" fontFamily="Bricolage Grotesque Variable" fontWeight="800" fontSize="11" fill="#F3EFE6">ESCANÉAME</text>
      <rect x="40" y="160" width="140" height="10" rx="3" fill="#15120F" />
    </>
  ),
  keychain: (c, L) => (
    <>
      <circle cx="44" cy="70" r="16" fill="none" stroke="#A7A39C" strokeWidth="5" />
      <rect x="40" y="80" width="140" height="56" rx="20" fill="#15120F" />
      <rect x="40" y="80" width="140" height="56" rx="20" fill={L} />
      <circle cx="58" cy="108" r="6" fill="#F3EFE6" />
      <text x="118" y="120" textAnchor="middle" fontFamily="Bricolage Grotesque Variable" fontWeight="800" fontSize="34" fill={c}>LUCÍA</text>
    </>
  ),
  snowflake: (c, L) => (
    <>
      <path d="M100 10 L100 30" stroke="#C3242B" strokeWidth="3" />
      <g transform="translate(100 105)">
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 60})`}>
            <rect x="-5" y="-72" width="10" height="72" rx="4" fill={c} />
            <path d="M0 -48 L-18 -62 M0 -48 L18 -62 M0 -28 L-14 -38 M0 -28 L14 -38" stroke={c} strokeWidth="7" strokeLinecap="round" />
          </g>
        ))}
        <circle r="28" fill={c} />
        <circle r="28" fill={L} />
        <text y="5" textAnchor="middle" fontFamily="Bricolage Grotesque Variable" fontWeight="800" fontSize="13" fill="#15120F">MAMÁ</text>
      </g>
    </>
  ),
  filePack: (c) => (
    <>
      {[2, 1, 0].map((i) => (
        <g key={i} transform={`translate(${60 + i * 14} ${50 - i * 10}) rotate(${(i - 1) * 6})`}>
          <path d="M0 0 L60 0 L80 20 L80 100 L0 100 Z" fill={i === 0 ? c : '#F3EFE6'} stroke="#15120F" strokeWidth="3" />
          <path d="M60 0 L60 20 L80 20" fill="none" stroke="#15120F" strokeWidth="3" />
          <text x="40" y="66" textAnchor="middle" fontFamily="IBM Plex Mono" fontWeight="500" fontSize="16" fill="#15120F">{['.STL', '.3MF', '.STL'][i]}</text>
        </g>
      ))}
    </>
  ),
}

export default function ProductArt({ kind, color = '#FF4D1C', className = '' }) {
  const id = useId().replace(/:/g, '')
  const draw = ARTS[kind] ?? ARTS.vaseRibbed
  const layers = `url(#layers-${id})`
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-hidden="true">
      <defs>
        <pattern id={`layers-${id}`} width="4" height="3.2" patternUnits="userSpaceOnUse">
          <rect width="4" height="1" fill="#000" opacity=".11" />
          <rect y="1.6" width="4" height=".5" fill="#fff" opacity=".12" />
        </pattern>
      </defs>
      {draw(color, layers)}
    </svg>
  )
}
