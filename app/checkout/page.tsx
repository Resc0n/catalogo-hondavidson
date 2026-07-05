"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { CheckCircle2, Lock, ShoppingBag } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { useCart } from "@/components/cart-provider"
import { formatPrice } from "@/lib/products"
import { Button } from "@/components/ui/button"

const SHIPPING = 0

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart()
  const [done, setDone] = useState(false)
  const [orderId] = useState(() => "NH-" + Math.random().toString(36).slice(2, 8).toUpperCase())

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setDone(true)
    clear()
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const total = subtotal + SHIPPING

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          {done ? (
            <div className="mx-auto max-w-lg py-16 text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary/15 text-primary">
                <CheckCircle2 className="size-9" />
              </div>
              <h1 className="mt-6 font-display text-3xl font-bold uppercase tracking-tight">
                Pedido confirmado!
              </h1>
              <p className="mt-3 text-muted-foreground">
                Obrigado pela compra. Seu pedido{" "}
                <span className="font-semibold text-foreground">{orderId}</span> foi recebido e será
                enviado em até 48h. (Compra simulada — nenhum pagamento foi processado.)
              </p>
              <div className="mt-8 flex justify-center gap-3">
                <Button asChild size="lg">
                  <Link href="/produtos">Continuar comprando</Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <Link href="/">Voltar à home</Link>
                </Button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
              <div className="flex size-16 items-center justify-center rounded-full bg-secondary">
                <ShoppingBag className="size-7 text-muted-foreground" />
              </div>
              <h1 className="font-display text-2xl font-bold uppercase tracking-tight">
                Sua sacola está vazia
              </h1>
              <p className="text-muted-foreground">Adicione produtos para finalizar a compra.</p>
              <Button asChild size="lg">
                <Link href="/produtos">Ver produtos</Link>
              </Button>
            </div>
          ) : (
            <>
              <h1 className="mb-8 font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl">
                Finalizar compra
              </h1>
              <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
                {/* Form */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                  <Section title="Contato">
                    <Field label="E-mail" type="email" name="email" placeholder="voce@email.com" />
                    <Field label="Telefone" type="tel" name="phone" placeholder="(00) 00000-0000" />
                  </Section>

                  <Section title="Entrega">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Nome" name="firstName" placeholder="João" />
                      <Field label="Sobrenome" name="lastName" placeholder="Silva" />
                    </div>
                    <Field label="Endereço" name="address" placeholder="Rua, número" />
                    <div className="grid gap-4 sm:grid-cols-3">
                      <Field label="CEP" name="zip" placeholder="00000-000" />
                      <Field label="Cidade" name="city" placeholder="São Paulo" />
                      <Field label="Estado" name="state" placeholder="SP" />
                    </div>
                  </Section>

                  <Section title="Pagamento">
                    <Field label="Número do cartão" name="card" placeholder="0000 0000 0000 0000" />
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Validade" name="exp" placeholder="MM/AA" />
                      <Field label="CVV" name="cvv" placeholder="123" />
                    </div>
                    <p className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Lock className="size-3.5" />
                      Ambiente seguro. Esta é uma loja de demonstração — nenhum pagamento real é
                      cobrado.
                    </p>
                  </Section>

                  <Button type="submit" size="lg" className="w-full">
                    Pagar {formatPrice(total)}
                  </Button>
                </form>

                {/* Summary */}
                <aside className="h-fit rounded-xl border border-border bg-card p-6 lg:sticky lg:top-24">
                  <h2 className="font-display text-lg font-bold uppercase tracking-tight">
                    Resumo do pedido
                  </h2>
                  <ul className="mt-4 flex flex-col gap-4">
                    {items.map((item) => (
                      <li
                        key={`${item.productId}-${item.colorId}-${item.size ?? ""}`}
                        className="flex gap-3"
                      >
                        <div className="relative size-16 shrink-0 overflow-hidden rounded-md bg-secondary">
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                          <span className="absolute -right-1 -top-1 flex min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-bold text-primary-foreground">
                            {item.quantity}
                          </span>
                        </div>
                        <div className="flex flex-1 flex-col justify-center">
                          <p className="text-sm font-medium leading-tight">{item.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {item.colorName}
                            {item.size ? ` · ${item.size}` : ""}
                          </p>
                        </div>
                        <span className="self-center text-sm font-semibold tabular-nums">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-col gap-2 border-t border-border pt-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="tabular-nums">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Frete</span>
                      <span className="text-primary">Grátis</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between border-t border-border pt-3">
                      <span className="font-semibold">Total</span>
                      <span className="font-display text-xl font-bold tabular-nums">
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>
                </aside>
              </div>
            </>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-display text-lg font-bold uppercase tracking-tight">{title}</h2>
      {children}
    </section>
  )
}

function Field({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-muted-foreground">{label}</span>
      <input
        required
        {...props}
        className="h-11 rounded-md border border-input bg-background px-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30"
      />
    </label>
  )
}
