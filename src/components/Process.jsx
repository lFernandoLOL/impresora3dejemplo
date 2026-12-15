import { ArrowRight } from 'lucide-react'

const STEPS = [
  { n: '01', title: 'Eliges o nos cuentas', text: 'Compra del catálogo, personaliza una base o sube tu archivo / foto con medidas.' },
  { n: '02', title: 'Validamos y laminamos', text: 'Revisamos el diseño, elegimos orientación, material y soportes. Si es personalizado, te enviamos una previsualización.' },
  { n: '03', title: 'Imprimimos capa a capa', text: 'Las impresoras trabajan de noche. Primera capa supervisada por cámara y control de calidad al sacar la pieza.' },
  { n: '04', title: 'Acabado y envío', text: 'Retiramos soportes, lijamos o pintamos si toca, embalaje sin plástico y a tu puerta en 24–48 h.' },
]

export default function Process({ goTo }) {
  return (
    <section id="proceso" className="section scroll-mt-24 py-20 lg:py-28">
      <p className="label-mono">06 · Proceso</p>
      <h2 className="mt-3 text-4xl font-extrabold sm:text-6xl">Del archivo a tu mesa</h2>
      <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.n} className="relative rounded-3xl border-2 border-ink bg-white p-6">
            <span className="font-display text-6xl font-extrabold text-ember">{s.n}</span>
            <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
            <p className="mt-2 text-sm text-graphite/75">{s.text}</p>
            {i < STEPS.length - 1 && <ArrowRight className="absolute -right-5 top-1/2 z-10 hidden h-8 w-8 rounded-full border-2 border-ink bg-lime p-1 lg:block" />}
          </li>
        ))}
      </ol>

      <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[2rem] border-2 border-ink bg-lime p-8 shadow-block sm:p-12 lg:flex-row lg:items-center">
        <div>
          <h3 className="text-3xl font-extrabold sm:text-5xl">¿Tienes un negocio?</h3>
          <p className="mt-2 max-w-xl text-ink/75">Expositores QR, llaveros para eventos, merchandising o utillaje. Te hacemos una muestra antes del lote completo.</p>
        </div>
        <button onClick={() => goTo('configurador', { tab: 'lote' })} className="btn-primary shrink-0 text-base">
          Presupuesto de lote <ArrowRight size={18} />
        </button>
      </div>
    </section>
  )
}
