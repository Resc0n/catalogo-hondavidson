"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { formatPrice } from "@/lib/products"
import { Button } from "@/components/ui/button"

export function CartDrawer() {
  const { items, isOpen, setOpen, subtotal, count, updateQuantity, removeItem } = useCart()

  return (
    <>
      {/* Overlay */}
      <div
        aria-hidden={!isOpen}
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-label="Carrinho de compras"
        aria-modal="true"
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-card shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-border px-6 py-5">
          <div className="flex items-center gap-2">
            <ShoppingBag className="size-5 text-primary" />
            <h2 className="font-display text-xl font-bold uppercase tracking-wide">
              Sacola {count > 0 && <span className="text-muted-foreground">({count})</span>}
            </h2>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Fechar carrinho"
            className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <X className="size-5" />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-secondary">
              <ShoppingBag className="size-7 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">Sua sacola está vazia.</p>
            <Button asChild onClick={() => setOpen(false)}>
              <Link href="/produtos">Ver produtos</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-4">
              <ul className="flex flex-col gap-4">
                {items.map((item) => (
                  <li
                    key={`${item.productId}-${item.colorId}-${item.size ?? ""}`}
                    className="flex gap-4 rounded-lg border border-border bg-background/40 p-3"
                  >
                    <div className="relative size-20 shrink-0 overflow-hidden rounded-md bg-secondary">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                            {item.brand}
                          </p>
                          <p className="font-medium leading-tight">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.colorName}
                            {item.size ? ` · ${item.size}` : ""}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.productId, item.colorId, item.size)}
                          aria-label={`Remover ${item.name}`}
                          className="text-muted-foreground transition-colors hover:text-destructive"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex items-center rounded-md border border-border">
                          <button
                            aria-label="Diminuir quantidade"
                            onClick={() =>
                              updateQuantity(item.productId, item.colorId, item.size, item.quantity - 1)
                            }
                            className="flex size-7 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span className="w-7 text-center text-sm tabular-nums">{item.quantity}</span>
                          <button
                            aria-label="Aumentar quantidade"
                            onClick={() =>
                              updateQuantity(item.productId, item.colorId, item.size, item.quantity + 1)
                            }
                            className="flex size-7 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                        <span className="font-semibold tabular-nums">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <footer className="border-t border-border px-6 py-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-display text-xl font-bold tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <Button asChild size="lg" className="w-full" onClick={() => setOpen(false)}>
                <Link href="/checkout">Finalizar compra</Link>
              </Button>
              <button
                onClick={() => setOpen(false)}
                className="mt-3 w-full text-center text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Continuar comprando
              </button>
            </footer>
          </>
        )}
      </aside>
    </>
  )
}
