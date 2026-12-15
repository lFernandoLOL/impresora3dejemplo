import { Leaf, PackageX, Ruler, Repeat } from 'lucide-react'

const REASONS = [
  { icon: Ruler, title: 'Hecho a tu medida', text: 'Ni un milímetro de más. Lo que en una tienda es “talla única”, aquí es exactamente tu hueco, tu mando o tu manguera.' },
  { icon: PackageX, title: 'Sin stock ni desperdicio', text: 'Se fabrica cuando lo pides. Sin almacenes llenos, sin rebajas de lo que no se vendió, sin moldes de miles de euros.' },
  { icon: Repeat, title: 'Repuestos que ya no existen', text: 'Si se rompe un clip de 2 €, no tiras el aparato de 200 €. Modelamos la pieza y alargamos su vida.' },
  { icon: Leaf, title: 'Materiales honestos', text: 'PLA de origen vegetal para decoración, PETG y ASA cuando hace falta resistencia. Te decimos cuál y por qué.' },
]

const VS = [
  ['Pedido mínimo', '1 unidad', '1.000+ unidades'],
  ['Coste de arranque', '0 €', 'Molde 3.000–15.000 €'],
  ['Cambiar el diseño', 'Gratis, en minutos', 'Molde nuevo'],
  ['Personalización', 'Cada pieza distinta', 'Todas iguales'],
  ['Plazo', '1–7 días', '4–10 semanas'],
]

export default function WhyPrinted() {
  return (
    <section id="por-que" className="section scroll-mt-24 py-20 lg:py-28">
      <p className="label-mono">04 · Por qué impreso en 3D</p>
      <h2 className="mt-3 max-w-4xl text-4xl font-extrabold sm:text-6xl">
        No es plástico barato. Es <span className="underline decoration-ember decoration-[6px] underline-offset-8">fabricación a demanda</span>.
      </h2>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {REASONS.map(({ icon: Icon, title, text }, i) => (
          <div key={title} className="group card p-6 transition hover:-translate-y-1 hover:shadow-block">
            <span className={`grid h-12 w-12 place-items-center rounded-2xl border-2 border-ink transition group-hover:rotate-6 ${['bg-lime', 'bg-ember', 'bg-cobalt text-paper', 'bg-sand'][i]}`}>
              <Icon size={22} />
            </span>
            <h3 className="mt-5 text-xl font-bold">{title}</h3>
            <p className="mt-2 text-sm text-graphite/75">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 overflow-hidden rounded-3xl border-2 border-ink">
        <table className="w-full text-left text-sm sm:text-base">
          <thead className="bg-ink text-paper">
            <tr>
              <th className="p-4 font-mono text-xs uppercase tracking-widest"> </th>
              <th className="p-4 font-display text-lg">Impresión 3D <span className="text-lime">estrato.</span></th>
              <th className="p-4 font-display text-lg text-paper/60">Inyección tradicional</th>
            </tr>
          </thead>
          <tbody>
            {VS.map(([k, a, b], i) => (
              <tr key={k} className={i % 2 ? 'bg-white' : 'bg-paper'}>
                <td className="p-4 font-semibold">{k}</td>
                <td className="p-4 font-semibold text-ember">{a}</td>
                <td className="p-4 text-muted">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
