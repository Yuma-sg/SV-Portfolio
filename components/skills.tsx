import { Palette, Megaphone, Monitor, Layers, Wrench, Brain } from "lucide-react"
import { Reveal } from "./reveal"

const skillCategories = [
  {
    title: "Diseño Visual de Marketing",
    icon: Megaphone,
    skills: [
      "Creación de piezas para campañas",
      "Gráficos promocionales",
      "Diseño de anuncios (digital e impreso)",
      "Materiales de marketing para eventos",
      "Piezas de apoyo a ventas",
    ],
  },
  {
    title: "Sistemas de Marca y Comunicación",
    icon: Palette,
    skills: [
      "Desarrollo de identidad de marca",
      "Creación de lineamientos visuales",
      "Sistemas tipográficos",
      "Estrategia de color",
      "Gestión de consistencia de marca",
    ],
  },
  {
    title: "Creación de Piezas Digitales",
    icon: Monitor,
    skills: [
      "Banners y headers web",
      "Plantillas de email",
      "Gráficos para redes sociales",
      "Diseño de presentaciones",
      "Infografías y visualización de datos",
    ],
  },
  {
    title: "Apoyo en UX/UI",
    icon: Layers,
    skills: [
      "Librerías de componentes",
      "Sistemas de iconos",
      "Gráficos de interfaz",
      "Apoyo en prototipado",
      "Contribución a sistemas de diseño",
    ],
  },
  {
    title: "Herramientas y Tecnologías",
    icon: Wrench,
    skills: [
      "Adobe Creative Suite (Illustrator, Photoshop, InDesign)",
      "Figma",
      "After Effects (motion básico)",
      "Sketch",
      "Canva, Notion",
      "Front End (HTML, CSS, React, Next)",      "Shopify",      "Klaviyo",      "CRO",
    ],
  },
  {
    title: "Inteligencia Artificial",
    icon: Brain,
    skills: ["Cursor", "V0 - Vercel", "Black Box", "ChatGPT 4, 5", "Linear", "Notion", "ClickUp", "Motion"],
  },
]

const accents = [
  { border: "hover:border-violet/60", text: "text-violet", bg: "group-hover:bg-violet" },
  { border: "hover:border-magenta/60", text: "text-magenta", bg: "group-hover:bg-magenta" },
  { border: "hover:border-lime/60", text: "text-lime", bg: "group-hover:bg-lime" },
]

export function Skills() {
  return (
    <section id="skills" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-16 mb-16">
            <div>
              <span className="text-sm uppercase tracking-widest text-lime font-medium">Habilidades y Herramientas</span>
            </div>
            <div className="lg:col-span-2">
              <h2 className="font-display uppercase text-4xl md:text-6xl text-foreground leading-[0.95] text-balance">
                Un set de herramientas versátil para piezas de alto impacto
              </h2>
            </div>
          </div>
        </Reveal>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, i) => {
            const accent = accents[i % accents.length]
            return (
              <Reveal key={category.title} delay={(i % 3) * 80}>
                <div
                  className={`group h-full p-6 rounded-2xl bg-card border border-border transition-all duration-300 hover:-translate-y-1 ${accent.border}`}
                >
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary mb-4 transition-colors duration-300 ${accent.bg}`}
                  >
                    <category.icon className={`w-6 h-6 ${accent.text} transition-colors duration-300 group-hover:text-background`} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">{category.title}</h3>
                  <ul className="space-y-2">
                    {category.skills.map((skill) => (
                      <li key={skill} className="text-muted-foreground text-sm flex items-start gap-2">
                        <span className={`w-1 h-1 rounded-full mt-2 shrink-0 ${accent.text.replace("text-", "bg-")}`} />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
