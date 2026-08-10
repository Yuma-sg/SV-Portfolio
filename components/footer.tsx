export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="font-display uppercase text-[16vw] sm:text-[12vw] lg:text-[9rem] leading-[0.8] text-foreground/90 select-none">
          Santiago
          <br />
          <span className="text-violet">Villaseñor</span>
        </h2>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border pt-6">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Santiago Gabriel Villaseñor Duron. Todos los derechos reservados.
          </p>
          <p className="text-sm text-muted-foreground">Diseñado y construido con cuidado en Aguascalientes, México</p>
        </div>
      </div>
    </footer>
  )
}
