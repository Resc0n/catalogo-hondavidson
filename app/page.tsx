import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { getProductsByBrand, products } from "@/lib/products"

export default function HomePage() {
  const featured = [
    ...getProductsByBrand("naikidas").slice(0, 4),
    ...getProductsByBrand("hondavidson").slice(0, 4),
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative isolate overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <Image
              src="/images/hero.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-transparent" />
          </div>

          <div className="mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
            <span className="mb-4 inline-flex w-fit items-center rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
              Nova coleção 2026
            </span>
            <h1 className="max-w-3xl text-balance font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Duas marcas. Uma obsessão por performance.
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Tênis Naikidas de alta performance e motocicletas Hondavidson premium. Escolha o
              produto, personalize a cor e receba em casa.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/produtos?marca=naikidas">
                  Explorar Naikidas
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/produtos?marca=hondavidson">Explorar Hondavidson</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Brand split */}
        <section className="mx-auto grid max-w-7xl gap-4 px-4 py-16 sm:px-6 md:grid-cols-2 lg:px-8">
          <BrandTile
            href="/produtos?marca=naikidas"
            image="/images/brand-naikidas.png"
            name="Naikidas"
            slogan="Move. Perform. Dominate."
            label="Tênis de performance"
          />
          <BrandTile
            href="/produtos?marca=hondavidson"
            image="/images/brand-hondavidson.png"
            name="Hondavidson"
            slogan="Nenhum destino está longe demais."
            label="Motocicletas premium"
          />
        </section>

        {/* Featured */}
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl">
                Destaques
              </h2>
              <p className="mt-2 text-muted-foreground">Os favoritos das duas marcas.</p>
            </div>
            <Link
              href="/produtos"
              className="hidden items-center gap-1 text-sm font-semibold uppercase tracking-wide text-primary hover:underline sm:flex"
            >
              Ver tudo
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Stats / trust */}
        <section className="border-y border-border bg-card">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 text-center sm:px-6 md:grid-cols-4 lg:px-8">
            {[
              { k: `${products.length}`, v: "Modelos disponíveis" },
              { k: "48h", v: "Envio expresso" },
              { k: "12x", v: "Sem juros" },
              { k: "30 dias", v: "Para troca grátis" },
            ].map((s) => (
              <div key={s.v}>
                <p className="font-display text-3xl font-bold text-primary sm:text-4xl">{s.k}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.v}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

function BrandTile({
  href,
  image,
  name,
  slogan,
  label,
}: {
  href: string
  image: string
  name: string
  slogan: string
  label: string
}) {
  return (
    <Link
      href={href}
      className="group relative isolate flex aspect-[16/10] flex-col justify-end overflow-hidden rounded-2xl border border-border p-8"
    >
      <Image
        src={image || "/placeholder.svg"}
        alt={name}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      <div className="relative">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">{label}</p>
        <h3 className="mt-1 font-display text-4xl font-bold uppercase tracking-tight">{name}</h3>
        <p className="mt-1 text-muted-foreground">{slogan}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wide">
          Ver coleção
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}
