import { useEffect, useState } from 'react'
import { ArrowRight, Calculator, Star } from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { eur } from '../lib/pricing'

const DUNA = PRODUCTS.find((p) => p.id === 'lampara-duna')

// Perfil del jarrón que "se imprime" en el hero (anchura de cada capa, de abajo a arriba)
const PROFILE = Array.from({ length: 26 }, (_, i) => {
  const t = i / 25
  return 52 + 34 * Math.sin(t * Math.PI * 0.95) - 18 * t + 6 * Math.sin(t * Math.PI * 6)
})
const COLORS = ['#FF4D1C', '#FF6A3D', '#FF8A5C']

function PrintingVase() {
  const [cycle, setCycle] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setCycle((c) => c + 1), 6500)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px] [container-type:inline-size]">
      {/* marco de impresora */}
      <div className="absolute inset-0 rounded-[2.5rem] border-2 border-ink bg-ink shadow-block layer-bg-dark" />
      <div className="absolute left-6 right-6 top-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-paper/60">
        <span>● imprimiendo</span>
        <span>capa_0.20mm · 215 °C</span>
      </div>
      {/* gantry + boquilla */}
      <div className="absolute left-8 right-8 top-[18%] h-2 rounded-full bg-paper/20" />
      <div className="absolute left-1/2 top-[15%] -ml-5 animate-nozzle">
        <div className="h-7 w-10 rounded-md bg-lime" />
        <div className="mx-auto h-3 w-3 bg-paper/80 [clip-path:polygon(0_0,100%_0,50%_100%)]" />
      </div>
      {/* pieza construyéndose */}
      <div key={cycle} className="absolute bottom-[16%] left-1/2 flex -translate-x-1/2 flex-col-reverse items-center" style={{ gap: '0.62cqw' }}>
        {PROFILE.map((w, i) => (
          <div
            key={i}
            className="origin-center rounded-full"
            style={{
              width: `${(w * 2.2) / 4.6}cqw`,
              height: '1.9cqw',
              background: COLORS[i % 3],
              animation: `layer .25s ease-out ${i * 0.17}s both`,
            }}
          />
        ))}
      </div>
      {/* cama */}
      <div className="absolute bottom-[12%] left-[12%] right-[12%] h-3 rounded-md bg-paper/80" />
      <div className="absolute bottom-6 left-6 right-6 flex justify-between font-mono text-[11px] text-paper/50">
        <span>Lámpara Duna · 7 h 30 min</span>
        <span>185 g PLA silk</span>
      </div>
      {/* etiquetas flotantes */}
      <div className="absolute -left-4 top-1/3 hidden rotate-[-6deg] animate-floaty rounded-2xl border-2 border-ink bg-lime px-4 py-2 shadow-block-sm sm:block">
        <p className="font-mono text-[10px] uppercase">coste real</p>
        <p className="font-display text-2xl font-extrabold">{eur(DUNA.cost)}</p>
      </div>
      <div className="absolute -right-3 bottom-1/4 hidden rotate-[5deg] animate-floaty rounded-2xl border-2 border-ink bg-paper px-4 py-2 shadow-block-sm [animation-delay:1.5s] sm:block">
        <p className="font-mono text-[10px] uppercase">PVP · margen {DUNA.margin} %</p>
        <p className="font-display text-2xl font-extrabold text-ember">{eur(DUNA.price)}</p>
      </div>
    </div>
  )
}

export default function Hero({ goTo }) {
  return (
    <section id="inicio" className="relative layer-bg">
      <div className="section grid items-center gap-12 pb-16 pt-10 lg:grid-cols-[1.1fr_1fr] lg:pb-24 lg:pt-16">
        <div className="animate-fadeup">
          <span className="badge border border-ink bg-paper">
            <span className="h-2 w-2 animate-pulse rounded-full bg-ember" /> Taller de fabricación aditiva · Hecho en España
          </span>
          <h1 className="mt-6 font-display text-[clamp(2.6rem,7vw,5.6rem)] font-extrabold leading-[0.92]">
            Objetos que no están en ninguna tienda.
            <span className="relative ml-3 inline-block">
              <span className="relative z-10">Hasta&nbsp;hoy.</span>
              <span className="absolute inset-x-0 bottom-[0.08em] -z-0 h-[0.35em] -rotate-1 bg-lime" />
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-graphite/80">
            Diseñamos e imprimimos en 3D lámparas, setup de escritorio, repuestos imposibles y lotes para tu negocio. Capa a capa, bajo pedido y sin almacén lleno de stock.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => goTo('tienda')} className="btn-ember text-base">
              Ver la tienda <ArrowRight size={18} />
            </button>
            <button onClick={() => goTo('configurador', { tab: 'medida' })} className="btn-ghost text-base">
              <Calculator size={18} /> Calcular mi pieza
            </button>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t-2 border-ink pt-6">
            {[
              ['0,12 mm', 'altura de capa mínima'],
              ['48 h', 'plazo medio catálogo'],
              ['7', 'materiales técnicos'],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-display text-3xl font-extrabold">{n}</dt>
                <dd className="text-sm text-muted">{l}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <span className="flex text-ember">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={15} fill="currentColor" />)}</span>
            4,8/5 en más de 1.700 pedidos entregados
          </p>
        </div>
        <PrintingVase />
      </div>
    </section>
  )
}
