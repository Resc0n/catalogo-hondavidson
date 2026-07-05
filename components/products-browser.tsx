"use client"

import { useMemo, useState } from "react"
import { ProductCard } from "@/components/product-card"
import { type Brand, products } from "@/lib/products"

type Tab = "todos" | Brand

const tabs: { id: Tab; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "naikidas", label: "Naikidas" },
  { id: "hondavidson", label: "Hondavidson" },
]

export function ProductsBrowser({ initialTab = "todos" }: { initialTab?: Tab }) {
  const [tab, setTab] = useState<Tab>(initialTab)

  const list = useMemo(() => {
    if (tab === "todos") return products
    return products.filter((p) => p.brand === tab)
  }, [tab])

  return (
    <div>
      {/* Tabs */}
      <div className="mb-8 flex flex-wrap gap-2 border-b border-border">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`relative -mb-px px-4 py-3 text-sm font-semibold uppercase tracking-wide transition-colors ${
              tab === t.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}
            {tab === t.id && (
              <span className="absolute inset-x-0 -bottom-px h-0.5 bg-primary" aria-hidden="true" />
            )}
          </button>
        ))}
      </div>

      <p className="mb-6 text-sm text-muted-foreground">
        {list.length} {list.length === 1 ? "produto" : "produtos"}
      </p>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {list.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
