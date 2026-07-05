import { Suspense } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ProductsBrowser } from "@/components/products-browser"
import type { Brand } from "@/lib/products"

export default async function ProdutosPage({
  searchParams,
}: {
  searchParams: Promise<{ marca?: string }>
}) {
  const { marca } = await searchParams
  const initialTab: "todos" | Brand =
    marca === "naikidas" || marca === "hondavidson" ? marca : "todos"

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <h1 className="font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
              Produtos
            </h1>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Tênis Naikidas e motocicletas Hondavidson. Clique em um produto para escolher a cor e
              adicionar à sacola.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <Suspense fallback={null}>
            <ProductsBrowser initialTab={initialTab} />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
