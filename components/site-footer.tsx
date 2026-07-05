import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="col-span-2 md:col-span-1">
          <span className="font-display text-lg font-bold uppercase tracking-tight">
            Naikidas<span className="text-primary">×</span>Hondavidson
          </span>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Performance sobre o asfalto e sobre duas rodas. A loja oficial que une tênis de alto
            desempenho e motocicletas premium.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
            Naikidas
          </h3>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
            <li><Link href="/produtos?marca=naikidas" className="transition-colors hover:text-primary">Todos os tênis</Link></li>
            <li><Link href="/produtos?marca=naikidas" className="transition-colors hover:text-primary">Corrida</Link></li>
            <li><Link href="/produtos?marca=naikidas" className="transition-colors hover:text-primary">Lifestyle</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
            Hondavidson
          </h3>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
            <li><Link href="/produtos?marca=hondavidson" className="transition-colors hover:text-primary">Todas as motos</Link></li>
            <li><Link href="/produtos?marca=hondavidson" className="transition-colors hover:text-primary">Custom</Link></li>
            <li><Link href="/produtos?marca=hondavidson" className="transition-colors hover:text-primary">Touring</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
            Ajuda
          </h3>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
            <li><span className="transition-colors hover:text-primary">Trocas e devoluções</span></li>
            <li><span className="transition-colors hover:text-primary">Rastrear pedido</span></li>
            <li><span className="transition-colors hover:text-primary">Fale conosco</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Naikidas × Hondavidson. Loja fictícia para demonstração.</p>
          <p>Feito com desempenho em mente.</p>
        </div>
      </div>
    </footer>
  )
}
