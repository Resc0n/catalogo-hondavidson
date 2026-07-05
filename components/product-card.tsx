"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { type Product, brandInfo, formatPrice } from "@/lib/products"

export function ProductCard({ product }: { product: Product }) {
  const [activeColor, setActiveColor] = useState(product.colors[0])

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/50">
      <Link
        href={`/produtos/${product.slug}`}
        className="relative aspect-square overflow-hidden bg-secondary/40"
      >
        <Image
          src={activeColor.image || "/placeholder.svg"}
          alt={`${product.name} ${activeColor.name}`}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-background/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary backdrop-blur-sm">
          {brandInfo[product.brand].name}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{product.category}</p>
        <Link href={`/produtos/${product.slug}`}>
          <h3 className="mt-1 font-display text-lg font-bold uppercase leading-tight tracking-tight transition-colors group-hover:text-primary">
            {product.name}
          </h3>
        </Link>

        {/* Swatches */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {product.colors.map((color) => (
            <button
              key={color.id}
              type="button"
              onMouseEnter={() => setActiveColor(color)}
              onClick={() => setActiveColor(color)}
              aria-label={`Ver cor ${color.name}`}
              className={`size-5 rounded-full border transition-all ${
                activeColor.id === color.id
                  ? "border-primary ring-2 ring-primary/40"
                  : "border-border hover:border-muted-foreground"
              }`}
              style={{ backgroundColor: color.hex }}
            />
          ))}
          <span className="ml-1 text-xs text-muted-foreground">{product.colors.length} cores</span>
        </div>

        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">A partir de</p>
            <p className="font-display text-xl font-bold tabular-nums">{formatPrice(product.price)}</p>
          </div>
          <Link
            href={`/produtos/${product.slug}`}
            className="rounded-md bg-secondary px-3 py-2 text-xs font-semibold uppercase tracking-wide text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Ver
          </Link>
        </div>
      </div>
    </div>
  )
}
