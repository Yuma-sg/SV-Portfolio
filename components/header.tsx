"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

const WHATSAPP_LINK = "https://wa.me/524491864565"

const navItems = [
  { label: "Sobre mí", href: "#about", colorClass: "text-foreground hover:text-violet" },
  { label: "Proyectos", href: "#projects", colorClass: "text-foreground hover:text-magenta" },
  { label: "Habilidades", href: "#skills", colorClass: "text-foreground hover:text-lime" },
  { label: "Contacto", href: "#contact", colorClass: "text-foreground hover:text-violet" },
  {
    label: "WhatsApp",
    href: WHATSAPP_LINK,
    external: true,
    colorClass: "text-lime hover:text-foreground",
  },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? "bg-background/95 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <nav className="relative flex items-center justify-center h-16 lg:h-20">
          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const colorClass = item.colorClass
              return (
                <li key={item.href}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`transition-colors text-sm font-medium tracking-wide uppercase ${colorClass}`}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className={`transition-colors text-sm font-medium tracking-wide uppercase ${colorClass}`}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden absolute right-0 text-foreground p-2"
            aria-label="Abrir menú"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <ul className="flex flex-col items-center gap-4">
              {navItems.map((item) => {
                const colorClass = item.colorClass
                return (
                  <li key={item.href}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`transition-colors text-sm font-medium tracking-wide uppercase block py-2 ${colorClass}`}
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`transition-colors text-sm font-medium tracking-wide uppercase block py-2 ${colorClass}`}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}
