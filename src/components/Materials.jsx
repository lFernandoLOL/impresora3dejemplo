import { useState } from 'react'
import { BadgeCheck, Gauge, Microscope, ThermometerSun } from 'lucide-react'
import { MATERIALS } from '../lib/pricing'

const PROPS = [
  ['resistencia', 'Resistencia'],
  ['flexibilidad', 'Flexibilidad'],
  ['temperatura', 'Temperatura'],
  ['acabado', 'Acabado estético'],
]

const USES = {
  PLA: 'Decoración, organizadores, regalos',
  'PLA Silk': 'Lámparas, jarrones, adornos',
  'PLA Mate': 'Diseño de producto, bandejas',
  PETG: 'Macetas, soportes, piezas de cocina',
  TPU: 'Clips, fundas, topes, pies antideslizantes',
  ASA: 'Exterior, coche, jardín',
  'PLA-CF': 'Piezas técnicas, drones, utillaje',
}

const CHECKS = [
  { icon: Microscope, title: 'Primera capa revisada', text: 'Cámara en cada impresora: si la primera capa falla, se para antes de gastar filamento.' },
  { icon: Gauge, title: 'Tolerancias calibradas', text: 'Probetas mensuales por material para que los encajes y roscas entren a la primera (±0,2 mm).' },
  { icon: ThermometerSun, title: 'Filamento seco', text: 'Bobinas en caja seca con desecante: sin hilos, sin burbujas, sin piezas quebradizas.' },
  { icon: BadgeCheck, title: 'Garantía de reimpresión', text: 'Si la pieza no encaja o llega dañada, la reimprimimos sin preguntas.' },
]

export default function Materials() {
  const [sel, setSel] = useState('PETG')
  const m = MATERIALS[sel]

  return (
    <section id="materiales" className="scroll-mt-24 bg-ink py-20 text-paper layer-bg-dark lg:py-28">
      <div className="section">
        <p className="label-mono !text-lime">05 · Materiales y calidad</p>
        <h2 className="mt-3 max-w-3xl text-4xl font-extrabold sm:text-6xl">El material correcto vale más que la impresora.</h2>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            {Object.entries(MATERIALS).map(([k, mat]) => (
              <button key={k} onClick={() => setSel(k)} className={`rounded-2xl border-2 p-4 text-left transition ${sel === k ? 'border-lime bg-lime text-ink' : 'border-paper/15 hover:border-paper/60'}`}>
                <p className="font-display text-xl font-extrabold">{mat.name}</p>
                <p className={`mt-1 text-xs ${sel === k ? 'text-ink/70' : 'text-paper/50'}`}>{USES[k]}</p>
              </button>
            ))}
          </div>

          <div key={sel} className="animate-fadeup rounded-3xl border-2 border-paper/20 bg-graphite p-6 sm:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-4xl font-extrabold">{m.name}</h3>
              <span className="font-mono text-sm text-paper/60">{m.eurKg} €/kg · {m.density} g/cm³</span>
            </div>
            <p className="mt-2 text-paper/75">{m.note}. Ideal para: {USES[sel].toLowerCase()}.</p>
            <div className="mt-8 grid gap-4">
              {PROPS.map(([key, label]) => (
                <div key={key}>
                  <div className="flex justify-between text-sm"><span>{label}</span><span className="font-mono text-paper/60">{m.props[key]}/5</span></div>
                  <div className="mt-1.5 grid grid-cols-5 gap-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <span key={i} className={`h-2.5 rounded-full ${i < m.props[key] ? 'bg-ember' : 'bg-paper/10'}`} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CHECKS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-paper/15 p-5">
              <Icon className="text-lime" />
              <h4 className="mt-3 font-bold">{title}</h4>
              <p className="mt-1 text-sm text-paper/60">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
