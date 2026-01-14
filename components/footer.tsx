export function Footer() {
  return (
    <footer className="py-8 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Santiago Gabriel Villaseñor Duron. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">Designed & built with care in Aguascalientes, México</p>
        </div>
      </div>
    </footer>
  )
}
