import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, Wrench, X } from 'lucide-react'
import { CATEGORIES, PRODUCTS } from '../data/products'
import { BUSINESS_MODELS } from '../data/businessModels'
import ProductCard from './ProductCard'

const SORTS = {
  featured: 'Destacados',
  'price-asc': 'Precio: menor a mayor',
  'price-desc': 'Precio: mayor a menor',
  rating: 'Mejor valorados',
  margin: 'Mayor margen (taller)',
}

const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export default function Catalog({ filters, setFilters, onOpen }) {
  const [workshop, setWorkshop] = useState(false)
  const set = (patch) => setFilters((f) => ({ ...f, ...patch }))

  const list = useMemo(() => {
    const q = norm(filters.query.trim())
    let r = PRODUCTS.filter(
      (p) =>
        (filters.category === 'all' || p.category === filters.category) &&
        (filters.model === 'all' || p.model === filters.model) &&
        (!q || norm([p.name, p.blurb, p.material, ...p.tags, p.businessModel.name].join(' ')).includes(q))
    )
    const s = filters.sort
    if (s === 'price-asc') r = [...r].sort((a, b) => a.price - b.price)
    if (s === 'price-desc') r = [...r].sort((a, b) => b.price - a.price)
    if (s === 'rating') r = [...r].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    if (s === 'margin') r = [...r].sort((a, b) => b.margin - a.margin)
    if (s === 'featured') r = [...r].sort((a, b) => Number(b.tags.includes('Top ventas')) - Number(a.tags.includes('Top ventas')))
    return r
  }, [filters])

  const counts = useMemo(
    () => Object.fromEntries(CATEGORIES.map((c) => [c.id, c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === c.id).length])),
    []
  )

  const activeFilters = filters.model !== 'all' || filters.query || filters.category !== 'all'

  return (
    <section id="tienda" className="section scroll-mt-24 py-20 lg:py-28">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="label-mono">02 · Tienda</p>
          <h2 className="mt-3 text-4xl font-extrabold sm:text-6xl">El escaparate</h2>
          <p className="mt-3 max-w-xl text-graphite/70">
            Piezas elegidas por demanda, margen y aprovechamiento de máquina. Nada de figuritas de relleno: cosas que la gente usa, regala y vuelve a pedir.
          </p>
        </div>
        <button
          onClick={() => setWorkshop((w) => !w)}
          className={`chip self-start lg:self-auto ${workshop ? 'chip-active' : ''}`}
          aria-pressed={workshop}
        >
          <Wrench size={15} /> Vista taller: coste y margen
        </button>
      </div>

      <div className="sticky top-24 z-20 -mx-4 mt-10 border-y border-ink/10 bg-paper/90 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <Search size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              value={filters.query}
              onChange={(e) => set({ query: e.target.value })}
              placeholder="Buscar: lámpara, PETG, regalo, QR…"
              className="input pl-10"
            />
          </label>
          <div className="flex gap-2">
            <label className="relative flex-1 lg:w-56 lg:flex-none">
              <SlidersHorizontal size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <select value={filters.model} onChange={(e) => set({ model: e.target.value })} className="input appearance-none pl-9">
                <option value="all">Todos los modelos</option>
                {BUSINESS_MODELS.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </label>
            <select value={filters.sort} onChange={(e) => set({ sort: e.target.value })} className="input flex-1 appearance-none lg:w-52 lg:flex-none">
              {Object.entries(SORTS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          {CATEGORIES.map((c) => (
            <button key={c.id} onClick={() => set({ category: c.id })} className={`chip shrink-0 ${filters.category === c.id ? 'chip-active' : ''}`}>
              {c.label} <span className="font-mono text-[11px] opacity-60">{counts[c.id]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-muted">
        <span>{list.length} {list.length === 1 ? 'producto' : 'productos'}</span>
        {activeFilters && (
          <button onClick={() => set({ category: 'all', model: 'all', query: '' })} className="flex items-center gap-1 font-semibold text-ink underline-offset-4 hover:underline">
            <X size={14} /> Limpiar filtros
          </button>
        )}
      </div>

      {list.length ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} onOpen={onOpen} workshop={workshop} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-3xl border-2 border-dashed border-ink/30 p-12 text-center">
          <p className="font-display text-2xl font-bold">No lo tenemos… todavía.</p>
          <p className="mt-2 text-muted">Si existe en tu cabeza, lo podemos imprimir. Pídelo en el configurador a medida.</p>
          <a href="#configurador" className="btn-ember mt-6">Pedir pieza a medida</a>
        </div>
      )}
    </section>
  )
}
