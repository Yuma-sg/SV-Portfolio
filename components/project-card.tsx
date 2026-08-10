"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronDown, ChevronUp } from "lucide-react"
import { Reveal } from "./reveal"

interface Project {
  id: number
  title: string
  type: string
  image: string
  overview: string
  objective: string
  role: string
  solution: string
  result: string
  tags: string[]
}

interface ProjectCardProps {
  project: Project
  index: number
}

const accents = [
  { text: "text-violet", bg: "bg-violet", ring: "group-hover:ring-violet/60", overlay: "bg-violet/15" },
  { text: "text-magenta", bg: "bg-magenta", ring: "group-hover:ring-magenta/60", overlay: "bg-magenta/15" },
  { text: "text-lime", bg: "bg-lime", ring: "group-hover:ring-lime/60", overlay: "bg-lime/15" },
]

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const accent = accents[index % accents.length]

  return (
    <Reveal>
      <article className="group relative rounded-2xl border border-border bg-card p-6 lg:p-10 transition-colors hover:border-transparent">
        <span
          className={`pointer-events-none absolute -top-6 right-4 font-display text-[7rem] leading-none opacity-[0.06] select-none ${accent.text}`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <div
          className={`relative grid lg:grid-cols-2 gap-8 lg:gap-12 items-start ${index % 2 === 1 ? "lg:grid-flow-dense" : ""}`}
        >
          {/* Image */}
          <div
            className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-secondary ring-1 ring-border transition-all duration-500 ${accent.ring} ${index % 2 === 1 ? "lg:col-start-2" : ""}`}
          >
            <Image
              src={project.image || "/placeholder.svg"}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${accent.overlay}`} />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div>
              <span className={`text-sm font-medium uppercase tracking-wider ${accent.text}`}>{project.type}</span>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mt-2 text-balance">{project.title}</h3>
            </div>

            <p className="text-muted-foreground leading-relaxed">{project.overview}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className={`px-3 py-1 text-xs font-medium rounded-full ${accent.bg} text-background`}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Expandable Details */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={`flex items-center gap-2 transition-colors font-medium ${accent.text} hover:opacity-80`}
            >
              {isExpanded ? "Ocultar detalles" : "Ver caso de estudio"}
              {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>

            {isExpanded && (
              <div className="space-y-6 pt-4 border-t border-border animate-in fade-in slide-in-from-top-4 duration-300">
                <div>
                  <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-2">Objetivo</h4>
                  <p className="text-muted-foreground leading-relaxed">{project.objective}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-2">Mi rol</h4>
                  <p className="text-muted-foreground leading-relaxed">{project.role}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-2">Solución</h4>
                  <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-2">
                    Resultado / Impacto
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">{project.result}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  )
}
