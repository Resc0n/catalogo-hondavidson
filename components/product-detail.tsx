"use client"

import Image from "next/image"
import { useState } from "react"
import { Check, Minus, Plus, ShoppingBag, Truck } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { type Product, brandInfo, formatPrice } from "@/lib/products"
import { Button } from "@/components/ui/button"

const SHOE_SIZES = ["37", "38", "39", "40", "41", "42", "43", "44"]

export function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [activeColor, setActiveColor] = useState(product.colors[0])
  const [size, setSize] = useState<string | undefined>(undefined)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  const isShoe = product.brand === "naikidas"
  const needsSize = isShoe && !size

  function handleAdd() {
    if (needsSize) return
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        brand: brandInfo[product.brand].name,
        colorId: activeColor.id,
        colorName: activeColor.name,
        size,
        price: product.price,
        image: activeColor.image,
      },
      quantity,
    )
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      {/* Image */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-secondary/40">
          <Image
            key={activeColor.id}
            src={activeColor.image || "/placeholder.svg"}
            alt={`${product.name} na cor ${activeColor.name}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover duration-500 animate-in fade-in"
          />
          <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur-sm">
            {brandInfo[product.brand].name}
          </span>
        </div>

        {/* Color thumbnails */}
        <div className="mt-4 flex flex-wrap gap-3">
          {product.colors.map((color) => (
            <button
              key={color.id}
              onClick={() => setActiveColor(color)}
              aria-label={`Ver cor ${color.name}`}
              aria-pressed={activeColor.id === color.id}
              className={`relative size-16 overflow-hidden rounded-lg border-2 transition-all ${
                activeColor.id === color.id
                  ? "border-primary"
                  : "border-border hover:border-muted-foreground"
              }`}
            >
              <Image
                src={color.image || "/placeholder.svg"}
                alt={color.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Info */}
      <div>
        <p className="text-sm uppercase tracking-wide text-muted-foreground">{product.category}</p>
        <h1 className="mt-1 font-display text-4xl font-bold uppercase leading-tight tracking-tight sm:text-5xl">
          {product.name}
        </h1>
        <p className="mt-2 text-lg italic text-muted-foreground">{product.tagline}</p>

        <p className="mt-6 font-display text-3xl font-bold tabular-nums">
          {formatPrice(product.price)}
        </p>
        <p className="text-sm text-muted-foreground">
          Em até 12x de {formatPrice(product.price / 12)} sem juros
        </p>

        <p className="mt-6 leading-relaxed text-muted-foreground">{product.description}</p>

        {/* Color selector */}
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold uppercase tracking-wide">Cor</span>
            <span className="text-sm text-muted-foreground">{activeColor.name}</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.colors.map((color) => (
              <button
                key={color.id}
                onClick={() => setActiveColor(color)}
                aria-label={`Selecionar cor ${color.name}`}
                aria-pressed={activeColor.id === color.id}
                className={`size-9 rounded-full border transition-all ${
                  activeColor.id === color.id
                    ? "border-primary ring-2 ring-primary/40 ring-offset-2 ring-offset-background"
                    : "border-border hover:border-muted-foreground"
                }`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>

        {/* Size selector (shoes only) */}
        {isShoe && (
          <div className="mt-6">
            <span className="text-sm font-semibold uppercase tracking-wide">Tamanho (BR)</span>
            <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8">
              {SHOE_SIZES.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  aria-pressed={size === s}
                  className={`flex h-11 items-center justify-center rounded-md border text-sm font-medium transition-colors ${
                    size === s
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border hover:border-muted-foreground"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quantity + Add */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <div className="flex items-center justify-between rounded-md border border-border sm:justify-start">
            <button
              aria-label="Diminuir quantidade"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="flex size-12 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
            >
              <Minus className="size-4" />
            </button>
            <span className="w-10 text-center tabular-nums">{quantity}</span>
            <button
              aria-label="Aumentar quantidade"
              onClick={() => setQuantity((q) => q + 1)}
              className="flex size-12 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
            >
              <Plus className="size-4" />
            </button>
          </div>

          <Button size="lg" className="flex-1" onClick={handleAdd} disabled={needsSize}>
            {added ? (
              <>
                <Check className="size-5" />
                Adicionado
              </>
            ) : (
              <>
                <ShoppingBag className="size-5" />
                {needsSize ? "Selecione um tamanho" : "Adicionar à sacola"}
              </>
            )}
          </Button>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
          <Truck className="size-4 text-primary" />
          Envio expresso em 48h · Troca grátis em 30 dias
        </div>

        {/* Features */}
        <div className="mt-8 flex flex-wrap gap-2">
          {product.features.map((f) => (
            <span
              key={f}
              className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
            >
              {f}
            </span>
          ))}
        </div>

        {/* Specs */}
        <div className="mt-8">
          <h2 className="font-display text-xl font-bold uppercase tracking-tight">
            Especificações
          </h2>
          <dl className="mt-4 divide-y divide-border overflow-hidden rounded-lg border border-border">
            {product.specs.map((spec) => (
              <div key={spec.label} className="flex items-center justify-between gap-4 px-4 py-3">
                <dt className="text-sm text-muted-foreground">{spec.label}</dt>
                <dd className="text-right text-sm font-medium">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
