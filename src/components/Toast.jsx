import { Check } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Toast() {
  const { toast, open } = useCart()
  if (!toast || open) return null
  return (
    <div className="fixed bottom-5 left-1/2 z-[60] flex -translate-x-1/2 animate-fadeup items-center gap-2 rounded-full border-2 border-ink bg-lime px-5 py-3 text-sm font-semibold shadow-block-sm" role="status">
      <Check size={16} /> {toast} añadido al carrito
    </div>
  )
}
