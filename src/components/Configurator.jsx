import { useMemo, useState } from 'react'
import { Box, Building2, Clock, FileUp, Package, Sparkles, Wand2, Zap } from 'lucide-react'
import { FINISHES, MATERIALS, ORDER_TYPES, QUALITY, eur, quote } from '../lib/pricing'
import { useCart } from '../context/CartContext'

const TABS = [
  { id: 'personalizado', icon: Sparkles, hint: 'Elige una base y la hacemos tuya: texto, color, tamaño.' },
  { id: 'medida', icon: Wand2, hint: 'Repuestos, adaptadores, carcasas o prototipos a partir de tu STL, foto o medidas.' },
  { id: 'lote', icon: Building2, hint: 'Desde 10 unidades para eventos, merchandising o tu negocio. Descuento automático.' },
]

const PRESETS = {
  personalizado: [
    { id: 'llavero', label: 'Llavero', art: 'keychain', x: 6, y: 3, z: 0.6, fill: 0.7, infill: 100 },
    { id: 'placa', label: 'Placa / letrero', art: 'qrStand', x: 15, y: 6, z: 0.8, fill: 0.85, infill: 40 },
    { id: 'trofeo', label: 'Trofeo / figura', art: 'lampFacet', x: 8, y: 8, z: 14, fill: 0.3, infill: 15 },
    { id: 'maceta', label: 'Maceta con nombre', art: 'planterHex', x: 10, y: 10, z: 10, fill: 0.18, infill: 15 },
  ],
  medida: [
    { id: 'soporte', label: 'Soporte técnico', art: 'routerMount', x: 8, y: 5, z: 4, fill: 0.35, infill: 30 },
    { id: 'adaptador', label: 'Adaptador', art: 'hoseAdapter', x: 5, y: 5, z: 7, fill: 0.3, infill: 40 },
    { id: 'carcasa', label: 'Carcasa / caja', art: 'gridbox', x: 12, y: 8, z: 5, fill: 0.22, infill: 15 },
    { id: 'repuesto', label: 'Repuesto pequeño', art: 'knob', x: 4, y: 4, z: 3, fill: 0.5, infill: 60 },
  ],
  lote: [
    { id: 'llaveros', label: 'Llaveros de evento', art: 'keychain', x: 6, y: 3, z: 0.6, fill: 0.7, infill: 100 },
    { id: 'qr', label: 'Expositores QR', art: 'qrStand', x: 10, y: 7, z: 12, fill: 0.08, infill: 15 },
    { id: 'insignias', label: 'Chapas / insignias', art: 'snowflake', x: 5, y: 5, z: 0.5, fill: 0.8, infill: 100 },
    { id: 'utillaje', label: 'Utillaje de taller', art: 'gridbox', x: 8, y: 8, z: 4, fill: 0.3, infill: 25 },
  ],
}

const DESIGN = [
  { hours: 0, label: 'Tengo el STL / 3MF' },
  { hours: 1, label: 'Tengo medidas o foto' },
  { hours: 3, label: 'Necesito diseño completo' },
]

function Slider({ label, value, min, max, step = 1, unit, onChange }) {
  return (
    <label className="block">
      <span className="flex justify-between text-sm font-semibold">
        {label} <span className="font-mono text-ember">{value.toLocaleString('es-ES')} {unit}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-2 w-full" />
    </label>
  )
}

function Bar({ label, value, total, color }) {
  const pct = total ? Math.max(3, (value / total) * 100) : 0
  return (
    <div>
      <div className="flex justify-between text-xs"><span>{label}</span><span className="font-mono">{eur(value)}</span></div>
      <div className="mt-1 h-2 rounded-full bg-paper/10"><div className={`h-2 rounded-full ${color}`} style={{ width: `${pct}%` }} /></div>
    </div>
  )
}

export default function Configurator({ tab, setTab }) {
  const { add, setOpen } = useCart()
  const [preset, setPreset] = useState(PRESETS[tab][0])
  const [dims, setDims] = useState({ x: preset.x, y: preset.y, z: preset.z })
  const [infill, setInfill] = useState(preset.infill)
  const [material, setMaterial] = useState('PLA')
  const [quality, setQuality] = useState('estandar')
  const [finish, setFinish] = useState(tab === 'medida' ? 'limpio' : 'crudo')
  const [qty, setQty] = useState(1)
  const [urgent, setUrgent] = useState(false)
  const [designHours, setDesignHours] = useState(1)
  const [text, setText] = useState('')
  const [fileName, setFileName] = useState('')
  const [lastTab, setLastTab] = useState(tab)

  const applyPreset = (p, t = tab) => {
    setPreset(p)
    setDims({ x: p.x, y: p.y, z: p.z })
    setInfill(p.infill)
    setFinish(t === 'medida' ? 'limpio' : 'crudo')
    setQty((q) => Math.max(q, ORDER_TYPES[t].minUnits))
  }

  // Si la pestaña cambia desde fuera (CTA de otra sección), carga su primer preset
  if (lastTab !== tab) {
    setLastTab(tab)
    applyPreset(PRESETS[tab][0], tab)
    if (tab !== 'lote') setQty(1)
    else setQty(25)
  }

  const q = useMemo(
    () => quote({ type: tab, ...dims, infill, material, quality, finish, qty, urgent, designHours: tab === 'medida' ? designHours : 0, fill: preset.fill }),
    [tab, dims, infill, material, quality, finish, qty, urgent, designHours, preset]
  )

  const addToCart = () => {
    const name = `${ORDER_TYPES[tab].label}: ${preset.label}`
    add({
      key: `quote-${Date.now()}`,
      id: `quote-${tab}`,
      name,
      art: preset.art,
      color: '#FF4D1C',
      variant: `${MATERIALS[material].name} · ${dims.x}×${dims.y}×${dims.z} cm · ${QUALITY[quality].label.split(' · ')[1]} · ${q.units} ud`,
      custom: text || fileName || undefined,
      price: q.total,
      qty: 1,
      minQty: 1,
    })
    setOpen(true)
  }

  const costTotal = q.cost.total

  return (
    <section id="configurador" className="scroll-mt-24 border-y-2 border-ink bg-sand py-20 lg:py-28">
      <div className="section">
        <p className="label-mono">03 · Configurador y presupuesto</p>
        <div className="mt-3 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2 className="max-w-3xl text-4xl font-extrabold sm:text-6xl">¿Cuánto cuesta imprimir tu idea?</h2>
          <p className="max-w-md text-graphite/75">Precio al momento con el mismo cálculo que usamos en el taller: material, horas de máquina, postprocesado y plazo real.</p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="tablist">
          {TABS.map(({ id, icon: Icon }) => (
            <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`btn border-2 border-ink ${tab === id ? 'bg-ink text-paper' : 'bg-paper hover:bg-white'}`}>
              <Icon size={17} /> {ORDER_TYPES[id].label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-graphite/70">{TABS.find((t) => t.id === tab).hint}</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          {/* ------- formulario ------- */}
          <div className="card grid gap-7 p-5 sm:p-8">
            <div>
              <p className="label-mono mb-3">1 · Tipo de pieza</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {PRESETS[tab].map((p) => (
                  <button key={p.id} onClick={() => applyPreset(p)} className={`rounded-2xl border-2 p-3 text-left text-sm font-semibold transition ${preset.id === p.id ? 'border-ink bg-lime' : 'border-ink/15 hover:border-ink'}`}>
                    <Box size={18} className="mb-2" />
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <Slider label="Ancho" value={dims.x} min={1} max={25} step={0.5} unit="cm" onChange={(x) => setDims((d) => ({ ...d, x }))} />
              <Slider label="Fondo" value={dims.y} min={1} max={25} step={0.5} unit="cm" onChange={(y) => setDims((d) => ({ ...d, y }))} />
              <Slider label="Alto" value={dims.z} min={0.3} max={25} step={0.1} unit="cm" onChange={(z) => setDims((d) => ({ ...d, z }))} />
            </div>

            <div>
              <p className="label-mono mb-3">2 · Material</p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(MATERIALS).map(([k, m]) => (
                  <button key={k} onClick={() => setMaterial(k)} className={`chip ${material === k ? 'chip-active' : ''}`}>
                    {m.name} <span className="font-mono text-[10px] opacity-60">{m.eurKg} €/kg</span>
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-muted">{MATERIALS[material].note}</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Slider label="Relleno interior" value={infill} min={5} max={100} step={5} unit="%" onChange={setInfill} />
              <label className="block">
                <span className="text-sm font-semibold">Calidad de capa</span>
                <select value={quality} onChange={(e) => setQuality(e.target.value)} className="input mt-2">
                  {Object.entries(QUALITY).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </select>
              </label>
            </div>

            <div>
              <p className="label-mono mb-3">3 · Acabado</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {Object.entries(FINISHES).map(([k, f]) => (
                  <button key={k} onClick={() => setFinish(k)} className={`rounded-xl border-2 px-3 py-2.5 text-left text-sm transition ${finish === k ? 'border-ink bg-ink text-paper' : 'border-ink/15 hover:border-ink'}`}>
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {tab === 'medida' && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="label-mono mb-3">4 · Diseño</p>
                  <div className="grid gap-2">
                    {DESIGN.map((d) => (
                      <button key={d.hours} onClick={() => setDesignHours(d.hours)} className={`chip justify-between ${designHours === d.hours ? 'chip-active' : ''}`}>
                        {d.label} <span className="font-mono text-[11px]">{d.hours ? `+${eur(d.hours * 35)}` : 'gratis'}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-ink/30 p-4 text-center text-sm transition hover:border-ink">
                  <FileUp />
                  {fileName ? <span className="font-mono text-xs">{fileName}</span> : <span>Adjunta STL, 3MF o foto<br /><span className="text-xs text-muted">lo revisamos antes de cobrar</span></span>}
                  <input type="file" accept=".stl,.3mf,.obj,.step,image/*" className="sr-only" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')} />
                </label>
              </div>
            )}

            {tab === 'personalizado' && (
              <label className="block">
                <span className="label-mono mb-2 block">4 · Texto o nombre</span>
                <input value={text} maxLength={24} onChange={(e) => setText(e.target.value)} placeholder="p. ej. LUCÍA · Bar El Faro · 2026" className="input" />
              </label>
            )}

            <div className="flex flex-wrap items-end gap-4">
              <label className="block">
                <span className="text-sm font-semibold">Unidades {tab === 'lote' && <span className="text-xs font-normal text-muted">(mín. 10)</span>}</span>
                <input type="number" min={ORDER_TYPES[tab].minUnits} max={1000} value={qty} onChange={(e) => setQty(Math.max(1, Math.min(1000, Number(e.target.value) || 1)))} className="input mt-2 w-32" />
              </label>
              <button onClick={() => setUrgent((u) => !u)} className={`chip h-11 ${urgent ? 'chip-active' : ''}`} aria-pressed={urgent}>
                <Zap size={15} /> Urgente 24–48 h (+25 %)
              </button>
            </div>
          </div>

          {/* ------- resultado ------- */}
          <aside className="h-fit rounded-3xl border-2 border-ink bg-ink p-6 text-paper shadow-block layer-bg-dark sm:p-8 lg:sticky lg:top-28">
            <p className="label-mono !text-lime">Presupuesto estimado</p>
            <p className="mt-2 font-display text-6xl font-extrabold">{eur(q.total)}</p>
            <p className="mt-1 text-sm text-paper/60">
              {q.units} {q.units === 1 ? 'unidad' : 'unidades'} · {eur(q.unitPrice)}/ud · IVA incluido
            </p>

            <div className="mt-6 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-paper/10 p-3"><p className="font-mono text-lg">{q.job.grams} g</p><p className="text-[11px] text-paper/60">por pieza</p></div>
              <div className="rounded-xl bg-paper/10 p-3"><p className="font-mono text-lg">{q.machineHours.toLocaleString('es-ES')} h</p><p className="text-[11px] text-paper/60">de máquina</p></div>
              <div className="rounded-xl bg-paper/10 p-3"><p className="font-mono text-lg">{q.lead[0]}–{q.lead[1]} d</p><p className="text-[11px] text-paper/60">de plazo</p></div>
            </div>

            <div className="mt-6 grid gap-3">
              <p className="label-mono !text-paper/50">Desglose del coste por pieza</p>
              <Bar label="Filamento" value={q.cost.filament} total={costTotal} color="bg-ember" />
              <Bar label="Máquina (luz + desgaste)" value={q.cost.machine} total={costTotal} color="bg-lime" />
              <Bar label="Postprocesado" value={q.cost.labor} total={costTotal} color="bg-cobalt" />
              <Bar label="Embalaje" value={q.cost.packaging} total={costTotal} color="bg-paper" />
            </div>

            <ul className="mt-6 grid gap-1.5 text-sm text-paper/80">
              {q.volumeDiscount > 0 && <li className="flex items-center gap-2 text-lime"><Package size={15} /> Descuento por volumen aplicado: −{q.volumeDiscount} %</li>}
              {q.design > 0 && <li className="flex items-center gap-2"><Wand2 size={15} /> Diseño CAD: {eur(q.design)}</li>}
              {q.setup > 0 && <li className="flex items-center gap-2"><Building2 size={15} /> Preparación de lote: {eur(q.setup)}</li>}
              {urgent && <li className="flex items-center gap-2"><Zap size={15} /> Prioridad en cola de impresión</li>}
              {q.machineHours > 20 && <li className="flex items-center gap-2"><Clock size={15} /> {Math.ceil(q.machineHours / 20)} placas de impresión: lo repartimos entre noches</li>}
            </ul>

            <button onClick={addToCart} className="btn mt-7 w-full bg-ember text-base text-ink hover:bg-lime">Reservar este presupuesto</button>
            <p className="mt-3 text-center text-xs text-paper/50">Estimación orientativa. Confirmamos el precio final tras revisar el archivo; si baja, pagas menos.</p>
          </aside>
        </div>
      </div>
    </section>
  )
}
