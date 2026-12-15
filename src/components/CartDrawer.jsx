import { useEffect, useState } from 'react'
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import ProductArt from './ProductArt'
import { useCart } from '../context/CartContext'
import { SHOP, eur } from '../lib/pricing'

export default function CartDrawer() {
  const { items, open, setOpen, setQty, remove, subtotal, shipping, total, clear, count } = useCart()
  const [done, setDone] = useState(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, setOpen])

  const missing = Math.max(0, SHOP.freeShippingFrom - subtotal)
  const progress = Math.min(100, (subtotal / SHOP.freeShippingFrom) * 100)

  const checkout = () => {
    setDone({ ref: `EST-${Math.floor(100000 + Math.random() * 900000)}`, total })
    clear()
  }

  return (
    <>
      <div onClick={() => setOpen(false)} className={`fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm transition-opacity ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`} />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l-2 border-ink bg-paper transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}
        aria-label="Carrito"
        aria-hidden={!open}
      >
        <header className="flex items-center justify-between border-b-2 border-ink p-5">
          <h2 className="flex items-center gap-2 text-2xl font-extrabold"><ShoppingBag /> Tu carrito <span className="font-mono text-base text-muted">({count})</span></h2>
          <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-ink hover:text-paper" aria-label="Cerrar carrito"><X /></button>
        </header>

        {done ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <CheckCircle2 size={64} className="text-ember" />
            <h3 className="text-3xl font-extrabold">¡Pedido en cola de impresión!</h3>
            <p className="text-muted">Referencia <b className="font-mono text-ink">{done.ref}</b> · {eur(done.total)}</p>
            <p className="text-sm text-muted">Demo: no se ha realizado ningún cobro. Aquí conectarías Stripe, Shopify o tu pasarela de pago.</p>
            <button onClick={() => { setDone(null); setOpen(false) }} className="btn-primary mt-4">Seguir mirando</button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <ProductArt kind="filePack" color="#D4FF3A" className="w-40 opacity-70" />
            <p className="font-display text-2xl font-bold">Tu cama de impresión está vacía</p>
            <p className="text-muted">Añade algo del escaparate o pide un presupuesto a medida.</p>
            <button onClick={() => { setOpen(false); document.getElementById('tienda')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-ember mt-3">Ir a la tienda</button>
          </div>
        ) : (
          <>
            <div className="border-b border-ink/10 px-5 py-4">
              <p className="text-sm">
                {missing > 0 ? <>Te faltan <b>{eur(missing)}</b> para el envío gratis</> : <b className="text-[#2f7a2f]">¡Envío gratis desbloqueado!</b>}
              </p>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-ink/10">
                <div className="h-full rounded-full bg-ember transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-5">
              {items.map((i) => (
                <li key={i.key} className="flex gap-4 py-4">
                  <div className="h-20 w-20 shrink-0 rounded-2xl border-2 border-ink bg-sand p-1">
                    <ProductArt kind={i.art} color={i.color} className="h-full w-full" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-2">
                      <p className="font-semibold leading-tight">{i.name}</p>
                      <button onClick={() => remove(i.key)} className="text-muted hover:text-ember" aria-label={`Quitar ${i.name}`}><Trash2 size={16} /></button>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-muted">{i.variant}</p>
                    {i.custom && <p className="mt-0.5 truncate font-mono text-xs">“{i.custom}”</p>}
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-ink/30">
                        <button onClick={() => setQty(i.key, i.qty - 1)} className="grid h-8 w-8 place-items-center" aria-label="Menos"><Minus size={14} /></button>
                        <span className="w-6 text-center font-mono text-sm">{i.qty}</span>
                        <button onClick={() => setQty(i.key, i.qty + 1)} className="grid h-8 w-8 place-items-center" aria-label="Más"><Plus size={14} /></button>
                      </div>
                      <span className="font-display text-lg font-bold">{eur(i.price * i.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="border-t-2 border-ink bg-white p-5">
              <dl className="grid gap-1 text-sm">
                <div className="flex justify-between"><dt>Subtotal</dt><dd>{eur(subtotal)}</dd></div>
                <div className="flex justify-between"><dt>Envío</dt><dd>{shipping ? eur(shipping) : 'Gratis'}</dd></div>
                <div className="mt-2 flex justify-between font-display text-2xl font-extrabold"><dt>Total</dt><dd>{eur(total)}</dd></div>
              </dl>
              <button onClick={checkout} className="btn-ember mt-4 w-full text-base">Finalizar pedido</button>
              <p className="mt-2 text-center text-xs text-muted">IVA incluido · Pago seguro (demo)</p>
            </footer>
          </>
        )}
      </aside>
    </>
  )
}
