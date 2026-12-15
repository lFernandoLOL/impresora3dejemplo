const WORDS = ['PLA', 'PETG', 'TPU flexible', 'ASA exterior', 'Fibra de carbono', 'Vase mode', 'Personalizable', 'Micro-lotes B2B', 'Repuestos a medida', 'Hecho capa a capa']

export default function Marquee() {
  const row = [...WORDS, ...WORDS]
  return (
    <div className="overflow-hidden border-y-2 border-ink bg-ember py-3" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap font-display text-2xl font-extrabold uppercase text-ink">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            {w} <span className="text-paper">✳</span>
          </span>
        ))}
      </div>
    </div>
  )
}
