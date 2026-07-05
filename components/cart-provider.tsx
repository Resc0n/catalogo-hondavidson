"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"

export type CartItem = {
  productId: string
  slug: string
  name: string
  brand: string
  colorId: string
  colorName: string
  size?: string
  price: number
  image: string
  quantity: number
}

type CartContextValue = {
  items: CartItem[]
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void
  removeItem: (productId: string, colorId: string, size?: string) => void
  updateQuantity: (productId: string, colorId: string, size: string | undefined, quantity: number) => void
  clear: () => void
  count: number
  subtotal: number
  isOpen: boolean
  setOpen: (open: boolean) => void
}

const CartContext = createContext<CartContextValue | null>(null)

const STORAGE_KEY = "nh-cart-v1"

function keyOf(productId: string, colorId: string, size?: string) {
  return `${productId}::${colorId}::${size ?? ""}`
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setOpen] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setItems(JSON.parse(raw))
    } catch {
      // ignore
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // ignore
    }
  }, [items, hydrated])

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, it) => sum + it.quantity, 0)
    const subtotal = items.reduce((sum, it) => sum + it.price * it.quantity, 0)

    return {
      items,
      count,
      subtotal,
      isOpen,
      setOpen,
      addItem: (item, quantity = 1) => {
        setItems((prev) => {
          const k = keyOf(item.productId, item.colorId, item.size)
          const existing = prev.find(
            (it) => keyOf(it.productId, it.colorId, it.size) === k,
          )
          if (existing) {
            return prev.map((it) =>
              keyOf(it.productId, it.colorId, it.size) === k
                ? { ...it, quantity: it.quantity + quantity }
                : it,
            )
          }
          return [...prev, { ...item, quantity }]
        })
        setOpen(true)
      },
      removeItem: (productId, colorId, size) => {
        setItems((prev) =>
          prev.filter(
            (it) => keyOf(it.productId, it.colorId, it.size) !== keyOf(productId, colorId, size),
          ),
        )
      },
      updateQuantity: (productId, colorId, size, quantity) => {
        setItems((prev) =>
          prev
            .map((it) =>
              keyOf(it.productId, it.colorId, it.size) === keyOf(productId, colorId, size)
                ? { ...it, quantity: Math.max(0, quantity) }
                : it,
            )
            .filter((it) => it.quantity > 0),
        )
      },
      clear: () => setItems([]),
    }
  }, [items, isOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart deve ser usado dentro de CartProvider")
  return ctx
}
