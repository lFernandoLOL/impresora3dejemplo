import { useState } from 'react'
import { Mail } from 'lucide-react'
import Logo from './Logo'

export default function Footer({ goTo }) {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  return (
    <footer className="bg-ink text-paper">
      <div className="section grid gap-10 py-16 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <div>
          <Logo dark />
          <p className="mt-4 max-w-xs text-sm text-paper/60">Taller de impresión 3D: objetos de diseño, piezas a medida y micro-lotes para negocios. Capa a capa, desde 2026.</p>
        </div>
        <div>
          <p className="label-mono !text-paper/40">Tienda</p>
          <ul className="mt-3 grid gap-2 text-sm">
            {[['iluminacion', 'Iluminación y deco'], ['escritorio', 'Setup y gaming'], ['utiles', 'Útiles y a medida'], ['regalos', 'Regalos y negocios']].map(([id, l]) => (
              <li key={id}><button onClick={() => goTo('tienda', { category: id })} className="hover:text-lime">{l}</button></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label-mono !text-paper/40">Servicios</p>
          <ul className="mt-3 grid gap-2 text-sm">
            <li><button onClick={() => goTo('configurador', { tab: 'personalizado' })} className="hover:text-lime">Personalización</button></li>
            <li><button onClick={() => goTo('configurador', { tab: 'medida' })} className="hover:text-lime">Piezas a medida</button></li>
            <li><button onClick={() => goTo('configurador', { tab: 'lote' })} className="hover:text-lime">Lotes B2B</button></li>
            <li><button onClick={() => goTo('tienda', { filter: 'archivos' })} className="hover:text-lime">Archivos STL</button></li>
          </ul>
        </div>
        <div>
          <p className="label-mono !text-paper/40">Novedades del taller</p>
          <p className="mt-3 text-sm text-paper/60">Un email al mes con diseños nuevos y descuentos de temporada.</p>
          {sent ? (
            <p className="mt-4 rounded-xl bg-lime px-4 py-3 text-sm font-semibold text-ink">¡Apuntado! (demo, no se ha enviado nada)</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); if (email.includes('@')) setSent(true) }} className="mt-4 flex gap-2">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tu@email.com" className="input border-paper/20 bg-graphite text-paper focus:border-lime" />
              <button className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ember text-ink hover:bg-lime" aria-label="Suscribirme"><Mail size={18} /></button>
            </form>
          )}
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="section flex flex-col justify-between gap-2 py-5 font-mono text-[11px] uppercase tracking-widest text-paper/40 sm:flex-row">
          <span>© 2026 estrato. Proyecto de ejemplo</span>
          <span>Impreso con ♥ a 0,20 mm</span>
        </div>
      </div>
    </footer>
  )
}
