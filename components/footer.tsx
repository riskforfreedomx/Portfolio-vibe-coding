export function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <span className="text-lg font-bold tracking-tight text-foreground">
          Port<span className="text-neon">folio</span>
        </span>
        <p className="text-sm text-muted-foreground">
          © 2026 Vytvořeno pomocí Vibe Codingu
        </p>
      </div>
    </footer>
  )
}
