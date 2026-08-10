"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Send, ArrowRight } from "lucide-react"
import { Reveal } from "./reveal"

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormState({ name: "", email: "", company: "", message: "" })
  }

  return (
    <>
      {/* Big CTA band */}
      <Reveal>
        <section className="bg-gradient-to-br from-violet via-violet to-magenta">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <h2 className="font-display uppercase text-4xl md:text-6xl text-primary-foreground leading-[0.95] text-balance">
              Ya conoces mi historia,
              <br />
              diseñemos la nuestra
            </h2>
            <a
              href="#contact-form"
              className="group inline-flex items-center gap-3 text-primary-foreground text-lg font-semibold uppercase tracking-widest shrink-0"
            >
              Hablemos
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
            </a>
          </div>
        </section>
      </Reveal>

      <section id="contact" className="py-24 lg:py-32 bg-card/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <Reveal>
            <div className="grid lg:grid-cols-3 gap-8 lg:gap-16 mb-16">
              <div>
                <span className="text-sm uppercase tracking-widest text-violet font-medium">Contacto</span>
              </div>
              <div className="lg:col-span-2">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight text-balance">
                  Hablemos de tu próximo proyecto o simplemente saluda.
                </h2>
                <p className="text-muted-foreground mt-4 text-lg">
                  Siempre estoy interesado en nuevas oportunidades, proyectos creativos o formas de colaborar con
                  equipos de marketing, diseño y desarrollo.
                </p>
              </div>
            </div>
          </Reveal>

          <div id="contact-form" className="grid lg:grid-cols-3 gap-12 lg:gap-16 scroll-mt-24">
            {/* Contact Info */}
            <Reveal>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-violet mt-1" />
                  <div>
                    <p className="font-medium text-foreground">Correo</p>
                    <a
                      href="mailto:sanvilladuron@gmail.com"
                      className="text-muted-foreground hover:text-violet transition-colors"
                    >
                      sanvilladuron@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-magenta mt-1" />
                  <div>
                    <p className="font-medium text-foreground">Ubicación</p>
                    <p className="text-muted-foreground">Aguascalientes, AGS, México</p>
                    <p className="text-muted-foreground text-sm">Abierto a oportunidades remotas</p>
                  </div>
                </div>

                <div className="pt-8 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-4">Conecta conmigo</p>
                  <div className="flex gap-4">
                    <a
                      href="https://www.linkedin.com/in/santiago-villase%C3%B1or-0350151a0/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-violet hover:-translate-y-1 transition-all"
                      aria-label="LinkedIn"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zM3 11h3.584c2.508 0 2.906-3-.312-3H3v3zm3.391 3H3v3.016h3.341c3.055 0 2.868-3.016.05-3.016z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Contact Form */}
            <Reveal delay={100} className="lg:col-span-2">
              <div>
                {isSubmitted ? (
                  <div className="p-8 rounded-2xl bg-secondary text-center">
                    <div className="w-12 h-12 rounded-full bg-lime/20 flex items-center justify-center mx-auto mb-4">
                      <Send className="w-6 h-6 text-lime" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">¡Mensaje enviado!</h3>
                    <p className="text-muted-foreground">
                      Gracias por escribirme. Te responderé en un plazo de 24-48 horas.
                    </p>
                    <Button variant="outline" className="mt-6 bg-transparent" onClick={() => setIsSubmitted(false)}>
                      Enviar otro mensaje
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium text-foreground">
                          Nombre
                        </label>
                        <Input
                          id="name"
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="Tu nombre"
                          required
                          className="bg-background border-border"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium text-foreground">
                          Correo
                        </label>
                        <Input
                          id="email"
                          type="email"
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="tu@correo.com"
                          required
                          className="bg-background border-border"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="company" className="text-sm font-medium text-foreground">
                        Empresa / Organización
                      </label>
                      <Input
                        id="company"
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        placeholder="Nombre de tu empresa"
                        className="bg-background border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium text-foreground">
                        Mensaje
                      </label>
                      <Textarea
                        id="message"
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Cuéntame sobre tu proyecto u oportunidad..."
                        rows={5}
                        required
                        className="bg-background border-border resize-none"
                      />
                    </div>
                    <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto bg-violet text-primary-foreground hover:bg-violet/90">
                      {isSubmitting ? "Enviando..." : "Enviar mensaje"}
                    </Button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
