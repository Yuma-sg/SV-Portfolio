"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronDown, ChevronUp } from "lucide-react"

interface Project {
  id: number
  title: string
  type: string
  image?: string
  overview: string
  objective?: string
  role?: string
  solution?: string
  result?: string
  tags: string[]
}

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <article className="group">
      <div className={`grid ${project.image ? "lg:grid-cols-2" : ""} gap-8 lg:gap-12 items-start ${index % 2 === 1 && project.image ? "lg:grid-flow-dense" : ""}`}>
        {project.image && (
          <div
            className={`relative aspect-[4/3] overflow-hidden rounded-lg bg-secondary ${index % 2 === 1 ? "lg:col-start-2" : ""}`}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        )}

        {/* Content */}
        <div className="space-y-6">
          <div>
            <span className="text-sm text-primary font-medium uppercase tracking-wider">{project.type}</span>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mt-2">{project.title}</h3>
          </div>

          <p className="text-muted-foreground leading-relaxed">{project.overview}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Expandable Details */}
          {(project.objective || project.role || project.solution || project.result) && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
            >
              {isExpanded ? "Hide Details" : "View Case Study"}
              {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
          )}

          {isExpanded && (
            <div className="space-y-6 pt-4 border-t border-border animate-in fade-in slide-in-from-top-4 duration-300">
              {project.objective && <div>
                <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-2">Objective</h4>
                <p className="text-muted-foreground leading-relaxed">{project.objective}</p>
              </div>}
              {project.role && <div>
                <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-2">My Role</h4>
                <p className="text-muted-foreground leading-relaxed">{project.role}</p>
              </div>}
              {project.solution && <div>
                <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-2">Solution</h4>
                <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
              </div>}
              {project.result && <div>
                <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-2">Result / Impact</h4>
                <p className="text-muted-foreground leading-relaxed">{project.result}</p>
              </div>}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
