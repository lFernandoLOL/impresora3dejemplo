import { useState } from 'react'
import { ArrowUpRight, Check, Clock, TrendingUp } from 'lucide-react'
import { BUSINESS_MODELS } from '../data/businessModels'
import { PRODUCTS } from '../data/products'
import ProductArt from './ProductArt'

export default function BusinessModels({ goTo }) {
  const [active, setActive] = useState(BUSINESS_MODELS[0].id)
  const m = BUSINESS_MODELS.find((b) => b.id === active)
  const examples = PRODUCTS.filter((p) => p.model === active).slice(0, 3)

  return (
    <section id="modelos" className="scroll-mt-24 bg-ink py-20 text-paper layer-bg-dark lg:py-28">
      <div className="section">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="label-mono !text-lime">01 · Cómo vendemos</p>
            <h2 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">
              Una impresora, <span className="text-ember">cinco</span> formas de hacerla rentable.
            </h2>
          </div>
          <p className="max-w-md text-paper/70">
            No vendemos “impresión 3D”: vendemos soluciones. Elige cómo quieres comprar y te enseñamos plazos, margen y ejemplos reales del taller.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,380px)_1fr]">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0" role="tablist">
            {BUSINESS_MODELS.map((b, i) => (
              <button
                key={b.id}
                role="tab"
                aria-selected={active === b.id}
                onClick={() => setActive(b.id)}
                className={`group flex min-w-[240px] items-center gap-4 rounded-2xl border-2 px-4 py-4 text-left transition lg:min-w-0 ${
                  active === b.id ? 'border-paper bg-paper text-ink' : 'border-paper/15 hover:border-paper/50'
                }`}
              >
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink font-mono text-sm font-medium text-ink ${b.color}`}>0{i + 1}</span>
                <span className="flex-1">
                  <span className="block font-display text-lg font-bold leading-tight">{b.name}</span>
                  <span className={`text-sm ${active === b.id ? 'text-muted' : 'text-paper/50'}`}>{b.short}</span>
                </span>
              </button>
            ))}
          </div>

          <article key={m.id} className="animate-fadeup rounded-3xl border-2 border-paper/20 bg-graphite p-6 sm:p-10">
            <div className="flex flex-wrap gap-3">
              <span className="badge bg-lime text-ink"><TrendingUp size={13} /> Margen {m.margin}</span>
              <span className="badge border border-paper/30"><Clock size={13} /> {m.lead}</span>
              {m.multiplier > 1 && <span className="badge border border-paper/30">PVP ≈ coste × {m.multiplier.toFixed(1)}</span>}
            </div>
            <h3 className="mt-6 text-3xl font-extrabold sm:text-4xl">{m.name}</h3>
            <p className="mt-4 max-w-2xl text-lg text-paper/75">{m.pitch}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {m.how.map((h) => (
                <li key={h} className="flex items-start gap-2 rounded-2xl bg-ink/50 p-4 text-sm">
                  <Check size={16} className="mt-0.5 shrink-0 text-lime" /> {h}
                </li>
              ))}
            </ul>

            {examples.length > 0 && (
              <div className="mt-8">
                <p className="label-mono !text-paper/50">Ejemplos del catálogo</p>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {examples.map((p) => (
                    <div key={p.id} className="rounded-2xl bg-paper p-2 text-ink">
                      <ProductArt kind={p.art} color={p.colors[0].hex} className="aspect-square w-full" />
                      <p className="truncate px-1 pb-1 text-xs font-semibold sm:text-sm">{p.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button onClick={() => goTo(m.cta.target, { filter: m.cta.filter, tab: m.cta.tab })} className="btn mt-8 bg-ember text-ink hover:bg-lime">
              {m.cta.label} <ArrowUpRight size={18} />
            </button>
          </article>
        </div>
      </div>
    </section>
  )
}
