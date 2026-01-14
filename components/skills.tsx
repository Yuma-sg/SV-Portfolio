import { Palette, Megaphone, Monitor, Layers, Wrench } from "lucide-react"

const skillCategories = [
  {
    title: "Marketing Visual Design",
    icon: Megaphone,
    skills: [
      "Campaign asset creation",
      "Promotional graphics",
      "Ad design (digital & print)",
      "Event marketing materials",
      "Sales enablement collateral",
    ],
  },
  {
    title: "Brand Systems & Communication",
    icon: Palette,
    skills: [
      "Brand identity development",
      "Visual guidelines creation",
      "Typography systems",
      "Color strategy",
      "Brand consistency management",
    ],
  },
  {
    title: "Digital Asset Creation",
    icon: Monitor,
    skills: [
      "Web banners & headers",
      "Email templates",
      "Social media graphics",
      "Presentation design",
      "Infographics & data viz",
    ],
  },
  {
    title: "UX/UI Support",
    icon: Layers,
    skills: [
      "Component libraries",
      "Icon systems",
      "Interface graphics",
      "Prototyping support",
      "Design system contribution",
    ],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    skills: [
      "Adobe Creative Suite (Illustrator, Photoshop, InDesign)",
      "Figma",
      "After Effects (motion basics)",
      "Sketch",
      "Canva, Notion",
      "Front End (HTML, CSS, React, Next",
    ],
  },
  {
    title: "AI",
    icon: Brain,
    skills: [
      "Cursor",
      "VO-Vercel",
      "Black Box",
      "Chat GPT 4, 5",
      "Linear",
      "Notion",
      "ClickUp",
      "Motion",
    ],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-16 mb-16">
          <div>
            <span className="text-sm uppercase tracking-widest text-primary font-medium">Skills & Tools</span>
          </div>
          <div className="lg:col-span-2">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight text-balance">
              A versatile toolkit for delivering high-impact marketing visuals.
            </h2>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors"
            >
              <category.icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-4">{category.title}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill) => (
                  <li key={skill} className="text-muted-foreground text-sm flex items-start gap-2">
                    <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
