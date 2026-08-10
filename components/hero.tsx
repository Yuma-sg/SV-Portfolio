import Link from "next/link"
import { ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 lg:pt-0 overflow-hidden">
      {/* Floating gradient blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-float-slow absolute -top-24 right-[-10%] w-[28rem] h-[28rem] rounded-full bg-violet/30 blur-3xl" />
        <div className="animate-float-slower absolute top-1/3 left-[-15%] w-[24rem] h-[24rem] rounded-full bg-magenta/25 blur-3xl" />
        <div className="animate-float-slow absolute bottom-[-10%] right-1/4 w-[20rem] h-[20rem] rounded-full bg-lime/20 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="space-y-10">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-xs uppercase tracking-widest text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-lime" />
              Disponible para nuevos proyectos
            </span>
            <h1 className="font-display uppercase leading-[0.9] text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-foreground text-balance">
              Santiago
              <br />
              <span className="text-violet">Villaseñor</span>
            </h1>
            <p className="text-xl md:text-2xl text-foreground/90 font-medium max-w-2xl text-balance">
              Diseñador gráfico senior enfocado en{" "}
              <span className="text-magenta">marketing</span> y{" "}
              <span className="text-lime">comunicación de producto</span>
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
              Diseño y ejecuto piezas visuales que ayudan a equipos de marketing a comunicar tecnología compleja de
              forma clara — en web, email, redes sociales y campañas.
            </p>
          </div>

          {/* Quick Nav */}
          <div className="flex flex-wrap gap-4">
            {[
              { label: "Sobre mí", href: "#about", color: "hover:border-violet hover:text-violet" },
              { label: "Proyectos", href: "#projects", color: "hover:border-magenta hover:text-magenta" },
              { label: "Habilidades", href: "#skills", color: "hover:border-lime hover:text-lime" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full border border-border px-5 py-2 text-sm uppercase tracking-widest text-muted-foreground transition-colors ${item.color}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 pt-2">
            <a
              href="https://www.linkedin.com/in/santiago-villase%C3%B1or-0350151a0/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-violet hover:-translate-y-1 transition-all"
              aria-label="LinkedIn"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href="https://www.behance.net/sanvilla"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-magenta hover:-translate-y-1 transition-all"
              aria-label="Behance"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zM3 11h3.584c2.508 0 2.906-3-.312-3H3v3zm3.391 3H3v3.016h3.341c3.055 0 2.868-3.016.05-3.016z" />
              </svg>
            </a>
            <a
              href="mailto:sanvilladuron@gmail.com"
              className="text-muted-foreground hover:text-lime hover:-translate-y-1 transition-all"
              aria-label="Email"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 4h16v16H4z" stroke="none" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16v12H4V6zm0 0l8 7 8-7" />
              </svg>
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block">
          <Link
            href="#about"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-violet transition-colors"
          >
            <span className="text-xs uppercase tracking-widest">Desliza</span>
            <ArrowDown size={16} className="animate-bounce" />
          </Link>
        </div>
      </div>
    </section>
  )
}
