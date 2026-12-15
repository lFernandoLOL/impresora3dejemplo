import { useEffect, useMemo, useState } from 'react'
import { Check, Clock, Minus, Plus, ShieldCheck, Star, Truck, X } from 'lucide-react'
import ProductArt from './ProductArt'
import { TAG_STYLES, formatHours } from './ProductCard'
import { useCart } from '../context/CartContext'
import { MATERIALS, eur, psychological } from '../lib/pricing'

// Descuento por volumen en productos personalizables / B2B
export function volumeDiscount(model, qty) {
  if (!['b2b', 'personalizable'].includes(model)) return 0
  if (qty >= 50) return 0.25
  if (qty >= 25) return 0.2
  if (qty >= 10) return 0.12
  if (qty >= 4) return 0.05
  return 0
}

const LEAD = {
  catalogo: 'Sale en 24–72 h',
  personalizable: 'Se imprime para ti en 3–5 días',
  medida: 'Presupuesto en 24 h · entrega 2–6 días',
  b2b: 'Lotes en 5–10 días laborables',
  archivos: 'Descarga inmediata tras el pago',
}

export default function ProductModal({ product: p, onClose }) {
  const { add, setOpen } = useCart()
  const [color, setColor] = useState(p.colors[0])
  const [material, setMaterial] = useState(p.materials[0])
  const [finish, setFinish] = useState(p.finishes[0])
  const [text, setText] = useState('')
  const [qty, setQty] = useState(1)
  const [touched, setTouched] = useState(false)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  // El cambio de material repercute la diferencia de €/kg multiplicada por el modelo de negocio
  const unit = useMemo(() => {
    if (material === p.material) return p.price
    const delta = ((MATERIALS[material].eurKg - MATERIALS[p.material].eurKg) * p.grams) / 1000
    return psychological(p.price + delta * p.businessModel.multiplier + (material === 'PLA-CF' ? 3 : 0))
  }, [material, p])

  const disc = volumeDiscount(p.model, qty)
  const unitFinal = Math.round(unit * (1 - disc) * 100) / 100
  const needsText = Boolean(p.personalization)
  const invalid = needsText && !text.trim()

  const submit = () => {
    setTouched(true)
    if (invalid) return
    add({
      key: [p.id, color.name, material, finish, text.trim()].join('|'),
      id: p.id,
      name: p.name,
      art: p.art,
      color: color.hex,
      variant: [color.name, material, finish].join(' · '),
      custom: text.trim() || undefined,
      price: unitFinal,
      qty,
      digital: p.model === 'archivos',
    })
    onClose()
    setOpen(true)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose} role="dialog" aria-modal="true" aria-label={p.name}>
      <div onClick={(e) => e.stopPropagation()} className="relative grid max-h-[94vh] w-full max-w-5xl animate-fadeup overflow-y-auto rounded-t-3xl border-2 border-ink bg-paper sm:rounded-3xl md:grid-cols-2">
        <button onClick={onClose} className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-ink text-paper transition hover:bg-ember" aria-label="Cerrar">
          <X size={18} />
        </button>

        <div className="relative flex min-h-[300px] items-center justify-center bg-sand p-8 layer-bg md:min-h-full">
          <ProductArt kind={p.art} color={color.hex} className="w-full max-w-[380px] animate-floaty" />
          {needsText && text && (
            <span className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border-2 border-ink bg-paper px-4 py-1.5 font-mono text-sm">
              “{text}”
            </span>
          )}
          {p.hours > 0 && (
            <div className="absolute left-4 top-4 rounded-xl bg-ink/90 px-3 py-2 font-mono text-[11px] text-paper">
              <p className="flex items-center gap-1"><Clock size={12} /> {formatHours(p.hours)} de máquina</p>
              <p>{p.grams} g · {MATERIALS[material].name}</p>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <div className="flex flex-wrap gap-1.5">
            <span className="badge border border-ink">{p.businessModel.name}</span>
            {p.tags.map((t) => <span key={t} className={`badge ${TAG_STYLES[t]}`}>{t}</span>)}
          </div>
          <div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">{p.name}</h2>
            <p className="mt-2 flex items-center gap-1 text-sm text-muted">
              <Star size={14} className="fill-ember text-ember" /> {p.rating.toLocaleString('es-ES')} · {p.reviews} valoraciones
            </p>
            <p className="mt-4 text-graphite/80">{p.blurb}</p>
          </div>

          <fieldset>
            <legend className="label-mono mb-2">Color · {color.name}</legend>
            <div className="flex gap-2">
              {p.colors.map((c) => (
                <button key={c.name} onClick={() => setColor(c)} aria-label={c.name} className={`h-9 w-9 rounded-full border-2 transition ${c.name === color.name ? 'scale-110 border-ink ring-2 ring-ember ring-offset-2 ring-offset-paper' : 'border-ink/20'}`} style={{ background: c.hex }} />
              ))}
            </div>
          </fieldset>

          {p.materials.length > 1 && (
            <fieldset>
              <legend className="label-mono mb-2">Material</legend>
              <div className="flex flex-wrap gap-2">
                {p.materials.map((m) => (
                  <button key={m} onClick={() => setMaterial(m)} className={`chip ${m === material ? 'chip-active' : ''}`} title={MATERIALS[m].note}>
                    {MATERIALS[m].name}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-muted">{MATERIALS[material].note}</p>
            </fieldset>
          )}

          {p.finishes.length > 1 && (
            <fieldset>
              <legend className="label-mono mb-2">Acabado</legend>
              <div className="flex flex-wrap gap-2">
                {p.finishes.map((f) => (
                  <button key={f} onClick={() => setFinish(f)} className={`chip ${f === finish ? 'chip-active' : ''}`}>{f}</button>
                ))}
              </div>
            </fieldset>
          )}

          {needsText && (
            <label className="block">
              <span className="label-mono mb-2 block">{p.personalization.label}</span>
              <input
                value={text}
                maxLength={p.personalization.max}
                onChange={(e) => setText(e.target.value)}
                placeholder="Escribe aquí…"
                className={`input ${touched && invalid ? 'border-ember' : ''}`}
              />
              <span className="mt-1 flex justify-between text-xs text-muted">
                <span>{touched && invalid ? 'Necesitamos este dato para imprimirlo.' : 'Te enviamos una previsualización antes de imprimir.'}</span>
                <span>{text.length}/{p.personalization.max}</span>
              </span>
            </label>
          )}

          <ul className="grid gap-1.5 text-sm">
            {p.details.map((d) => (
              <li key={d} className="flex items-start gap-2"><Check size={15} className="mt-0.5 shrink-0 text-ember" /> {d}</li>
            ))}
          </ul>

          <div className="mt-auto rounded-2xl border-2 border-ink bg-white p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center rounded-full border-2 border-ink">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-10 w-10 place-items-center" aria-label="Menos"><Minus size={16} /></button>
                <input value={qty} onChange={(e) => setQty(Math.max(1, Math.min(500, Number(e.target.value.replace(/\D/g, '')) || 1)))} className="w-12 bg-transparent text-center font-mono font-medium outline-none" aria-label="Cantidad" />
                <button onClick={() => setQty((q) => Math.min(500, q + 1))} className="grid h-10 w-10 place-items-center" aria-label="Más"><Plus size={16} /></button>
              </div>
              <div className="text-right">
                {disc > 0 && <p className="text-xs font-semibold text-ember">−{Math.round(disc * 100)} % por volumen · {eur(unitFinal)}/ud</p>}
                <p className="font-display text-3xl font-extrabold">{eur(unitFinal * qty)}</p>
              </div>
            </div>
            <button onClick={submit} className="btn-ember mt-4 w-full text-base">Añadir al carrito</button>
            <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-muted">
              <span className="flex items-center gap-1"><Truck size={14} /> {LEAD[p.model]}</span>
              <span className="flex items-center gap-1"><ShieldCheck size={14} /> Si no encaja, la reimprimimos</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
