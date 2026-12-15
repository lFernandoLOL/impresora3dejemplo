import { useEffect, useState } from 'react'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import Logo from './Logo'
import { useCart } from '../context/CartContext'

const LINKS = [
  ['modelos', 'Cómo vendemos'],
  ['tienda', 'Tienda'],
  ['configurador', 'Presupuesto'],
  ['materiales', 'Materiales'],
  ['proceso', 'Proceso'],
]

export default function Navbar({ goTo, onSearch }) {
  const { count, setOpen } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [searching, setSearching] = useState(false)
  const [q, setQ] = useState('')
  const [bump, setBump] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!count) return
    setBump(true)
    const t = setTimeout(() => setBump(false), 300)
    return () => clearTimeout(t)
  }, [count])

  const nav = (id) => {
    setMenu(false)
    goTo(id)
  }

  return (
    <header className={`sticky top-0 z-40 transition-all ${scrolled ? 'bg-paper/85 shadow-[0_1px_0_#15120F1a] backdrop-blur-md' : 'bg-transparent'}`}>
      <div className="bg-ink py-1.5 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-paper">
        Envío gratis desde 45 € · Pedidos de Navidad hasta el <span className="text-lime">20/12</span>
      </div>
      <div className="section flex h-16 items-center justify-between gap-4">
        <button onClick={() => nav('inicio')} aria-label="Inicio">
          <Logo />
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map(([id, label]) => (
            <button key={id} onClick={() => nav(id)} className="rounded-full px-4 py-2 text-sm font-semibold transition hover:bg-ink hover:text-paper">
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {searching ? (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                onSearch(q)
                setSearching(false)
              }}
              className="flex items-center"
            >
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} onBlur={() => !q && setSearching(false)} placeholder="Lámpara, mando, QR…" className="input w-40 sm:w-56" />
            </form>
          ) : (
            <button onClick={() => setSearching(true)} className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-ink/10" aria-label="Buscar">
              <Search size={19} />
            </button>
          )}
          <button
            onClick={() => setOpen(true)}
            className={`relative flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-paper transition hover:bg-ember hover:text-ink ${bump ? 'scale-110' : ''}`}
            aria-label="Abrir carrito"
          >
            <ShoppingBag size={17} />
            <span className="hidden sm:inline">Carrito</span>
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-lime px-1 font-mono text-[11px] text-ink">{count}</span>
          </button>
          <button onClick={() => setMenu((m) => !m)} className="grid h-10 w-10 place-items-center rounded-full lg:hidden" aria-label="Menú">
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {menu && (
        <nav className="section grid gap-1 border-t border-ink/10 pb-4 pt-2 lg:hidden">
          {LINKS.map(([id, label]) => (
            <button key={id} onClick={() => nav(id)} className="rounded-xl px-3 py-3 text-left font-display text-xl font-semibold hover:bg-ink hover:text-paper">
              {label}
            </button>
          ))}
        </nav>
      )}
    </header>
  )
}
