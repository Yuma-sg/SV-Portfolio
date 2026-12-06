import Link from "next/link"
import { ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-20 lg:pt-0">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Name & Navigation Hint */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight text-balance">
                Santiago Villaseñor
              </h1>
              <p className="text-xl md:text-2xl text-primary font-medium">Diseñador UI &amp; E-commerce Senior | Figma, Shopify y CRO</p>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
                Soy diseñador visual senior y de e-commerce. Diseño interfaces en Figma, tiendas Shopify y piezas de marketing que venden: landing pages, email y campañas con foco en conversión (CRO).
              </p>
            </div>

            {/* Quick Nav */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-primary"></span>
                <Link
                  href="#about"
                  className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                >
                  About
                </Link>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-border"></span>
                <Link
                  href="#projects"
                  className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                >
                  Projects
                </Link>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-border"></span>
                <Link
                  href="#skills"
                  className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                >
                  Skills
                </Link>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-6 pt-4">
              <a
                href="https://www.linkedin.com/in/santiago-villase%C3%B1or-0350151a0/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://www.behance.net/sanvilla"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zM3 11h3.584c2.508 0 2.906-3-.312-3H3v3zm3.391 3H3v3.016h3.341c3.055 0 2.868-3.016.05-3.016z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column - Intro Text */}
          <div className="space-y-6">
            <p className="text-muted-foreground text-lg leading-relaxed">
              I work closely with marketing and product teams to translate technical products and business objectives into clear, consistent visual communication.

              My experience includes supporting product launches, digital campaigns, and ongoing brand communication for technology-driven companies, always prioritizing clarity, usability, and brand consistency.

              I focus on practical design systems and marketing assets that are easy to scale, easy to maintain, and aligned with real business and marketing needs.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Currently focused on creating visual content that supports{" "}
              <span className="text-foreground font-medium">product launches</span>,{" "}
              <span className="text-foreground font-medium">digital campaigns</span>, and{" "}
              <span className="text-foreground font-medium">brand systems</span> for technology companies.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              In my experience, I&apos;ve had the opportunity to design across various contexts—from{" "}
              <span className="text-foreground font-medium">fast-paced startups</span> to{" "}
              <span className="text-foreground font-medium">enterprise tech companies</span>, collaborating with
              marketing teams and Dev to deliver assets that drive measurable results.
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block">
          <Link
            href="#about"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ArrowDown size={16} className="animate-bounce" />
          </Link>
        </div>
      </div>
    </section>
  )
}
