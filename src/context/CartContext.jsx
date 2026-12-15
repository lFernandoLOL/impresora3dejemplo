import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react'
import { SHOP } from '../lib/pricing'

const CartContext = createContext(null)
const KEY = 'estrato-cart-v1'

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? []
  } catch {
    return []
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const existing = state.find((i) => i.key === action.item.key)
      if (existing) return state.map((i) => (i.key === action.item.key ? { ...i, qty: i.qty + action.item.qty } : i))
      return [...state, action.item]
    }
    case 'qty':
      return state.map((i) => (i.key === action.key ? { ...i, qty: Math.max(i.minQty ?? 1, action.qty) } : i))
    case 'remove':
      return state.filter((i) => i.key !== action.key)
    case 'clear':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, load)
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items))
    } catch {
      /* almacenamiento no disponible: el carrito vive en memoria */
    }
  }, [items])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast])

  const value = useMemo(() => {
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)
    const count = items.reduce((s, i) => s + i.qty, 0)
    const digitalOnly = items.length > 0 && items.every((i) => i.digital)
    const shipping = subtotal === 0 || digitalOnly || subtotal >= SHOP.freeShippingFrom ? 0 : SHOP.shipping
    return {
      items,
      count,
      subtotal,
      shipping,
      total: subtotal + shipping,
      open,
      setOpen,
      toast,
      add: (item) => {
        dispatch({ type: 'add', item })
        setToast(item.name)
      },
      setQty: (key, qty) => dispatch({ type: 'qty', key, qty }),
      remove: (key) => dispatch({ type: 'remove', key }),
      clear: () => dispatch({ type: 'clear' }),
    }
  }, [items, open, toast])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
