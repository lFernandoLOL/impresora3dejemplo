import { useState } from 'react'
import { Clock, Plus, Star, Weight } from 'lucide-react'
import ProductArt from './ProductArt'
import { useCart } from '../context/CartContext'
import { eur } from '../lib/pricing'

export const TAG_STYLES = {
  'Top ventas': 'bg-ember text-ink',
  Personalizable: 'bg-lime text-ink',
  'Bajo pedido': 'bg-cobalt text-paper',
  Nuevo: 'bg-ink text-paper',
  Temporada: 'bg-[#C3242B] text-paper',
  B2B: 'bg-sand text-ink border border-ink',
  Digital: 'bg-paper text-ink border border-ink',
}

export function formatHours(h) {
  const hh = Math.floor(h)
  const mm = Math.round((h - hh) * 60)
  return hh ? `${hh} h${mm ? ` ${mm} min` : ''}` : `${mm} min`
}

export default function ProductCard({ product: p, onOpen, workshop }) {
  const { add } = useCart()
  const [color, setColor] = useState(p.colors[0])
  const needsConfig = Boolean(p.personalization)

  const quickAdd = (e) => {
    e.stopPropagation()
    if (needsConfig) return onOpen(p)
    add({
      key: `${p.id}|${color.name}|${p.materials[0]}|${p.finishes[0]}`,
      id: p.id,
      name: p.name,
      art: p.art,
      color: color.hex,
      variant: [color.name, p.materials[0], p.finishes[0]].join(' · '),
      price: p.price,
      qty: 1,
      digital: p.model === 'archivos',
    })
  }

  return (
    <article
      onClick={() => onOpen(p)}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border-2 border-ink bg-white transition duration-300 hover:-translate-y-1 hover:shadow-block"
    >
      <div className="relative aspect-[4/3.4] overflow-hidden bg-sand layer-bg">
        <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span key={t} className={`badge ${TAG_STYLES[t] ?? 'bg-paper'}`}>{t}</span>
          ))}
        </div>
        <ProductArt kind={p.art} color={color.hex} className="absolute inset-0 m-auto h-[82%] w-[82%] transition duration-500 group-hover:scale-[1.06] group-hover:-rotate-2" />
        {/* tira de specs al hacer hover */}
        <div className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-between rounded-xl bg-ink/90 px-3 py-2 font-mono text-[11px] text-paper opacity-0 backdrop-blur transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          {p.hours > 0 ? (
            <>
              <span className="flex items-center gap-1"><Clock size={12} /> {formatHours(p.hours)}</span>
              <span className="flex items-center gap-1"><Weight size={12} /> {p.grams} g</span>
              <span>{p.material}</span>
            </>
          ) : (
            <span>STL + 3MF · descarga inmediata</span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="label-mono">{p.businessModel.name}</p>
            <h3 className="mt-1 font-display text-xl font-bold leading-tight">{p.name}</h3>
          </div>
          <span className="flex shrink-0 items-center gap-1 text-sm font-semibold">
            <Star size={14} className="fill-ember text-ember" /> {p.rating.toLocaleString('es-ES')}
          </span>
        </div>

        <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
          {p.colors.map((c) => (
            <button
              key={c.name}
              title={c.name}
              aria-label={`Color ${c.name}`}
              onMouseEnter={() => setColor(c)}
              onClick={() => setColor(c)}
              className={`h-6 w-6 rounded-full border-2 transition ${color.name === c.name ? 'scale-110 border-ink' : 'border-ink/20'}`}
              style={{ background: c.hex }}
            />
          ))}
          <span className="ml-1 text-xs text-muted">{color.name}</span>
        </div>

        {workshop && (
          <div className="grid grid-cols-3 gap-1 rounded-xl border border-dashed border-ink/30 bg-paper p-2 text-center font-mono text-[11px]">
            <span><b className="block text-sm">{eur(p.cost)}</b>coste</span>
            <span><b className="block text-sm">{p.hours ? formatHours(p.hours) : '—'}</b>máquina</span>
            <span><b className={`block text-sm ${p.margin >= 60 ? 'text-[#2f7a2f]' : 'text-ember'}`}>{p.margin} %</b>margen</span>
          </div>
        )}

        <div className="mt-auto flex items-end justify-between pt-1">
          <div>
            {needsConfig && <span className="text-xs text-muted">desde </span>}
            <span className="font-display text-2xl font-extrabold">{eur(p.price)}</span>
          </div>
          <button
            onClick={quickAdd}
            className="flex h-11 items-center gap-1.5 rounded-full border-2 border-ink bg-lime px-4 text-sm font-bold transition hover:bg-ember"
            aria-label={needsConfig ? `Personalizar ${p.name}` : `Añadir ${p.name} al carrito`}
          >
            <Plus size={16} /> {needsConfig ? 'Personalizar' : 'Añadir'}
          </button>
        </div>
      </div>
    </article>
  )
}
