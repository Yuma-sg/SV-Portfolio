import { ProjectCard } from "./project-card"

const projects = [
  {
    id: 1,
    title: "Quantum Connectivity — Campaña de Lanzamiento de Producto",
    type: "Full Marketing Campaign",
    image: "/quamum-product-launch-campaign.jpg",
    overview:
      "Quantum Connectivity, a B2B technology company, required a cohesive visual campaign to support the launch of new connectivity solutions. The challenge was to translate complex technology concepts into clear, engaging, and brand-consistent visual assets for multiple marketing channels.",
    channelsNote:
      "Assets designed for web, email, social media and event environments.",
    objective:
      "Design a unified visual system for the product launch that strengthened brand recognition, supported demand generation efforts, and ensured consistent communication across digital and marketing touchpoints.",
    role: "Lead Graphic Designer responsible for visual direction and execution. Collaborated closely with marketing stakeholders and product teams to align creative assets with launch objectives and brand guidelines.",
    solution:
      "Developed a scalable visual system built around a refined color palette, structured layouts, and modular components inspired by data flow and connectivity. Designed a wide range of marketing assets including website banners, social media visuals, email templates, presentation materials, and event collateral, ensuring consistency across all platforms.",
    result:
      "The campaign successfully supported product launch initiatives by improving visual clarity, strengthening brand consistency, and enabling efficient asset reuse across multiple marketing channels and subsequent product releases.",
    tags: ["Brand Campaign", "Multi-Platform", "B2B Tech", "Design System"],
  },
  {
    id: 2,
    title: "Industrias Goncal – Corporate Website Redesign",
    type: "Website / UX-UI Redesign",
    image: "/industrias-goncal-website.jpg",
    overview:
      "Industrias Goncal required a functional and professional corporate website to establish a clear digital presence. The previous site lacked structure, visual hierarchy, and usability, making it difficult for users to understand the company’s services or navigate the content effectively.",
      channelsNote:
      "Website designed for desktop and mobile environments.",
    objective:
      "Create a clean, informative, and user-friendly corporate website that clearly communicated the company’s services, improved usability, and provided a solid foundation for future digital growth.",
    role: "UX/UI Designer and Front-End Designer responsible for restructuring the site architecture, improving visual hierarchy, and implementing a modern, responsive layout focused on clarity and usability.",
    solution:
      "Redesigned the website from the ground up with a structured layout, improved navigation flow, and clear content sections. Applied UX principles to enhance readability and user orientation, while delivering a modern visual design aligned with an industrial and professional brand identity. Implemented a responsive design to ensure accessibility across devices.",
    result:
      "The new website delivered a significantly improved user experience, clearer service communication, and a professional digital presence, providing the client with a reliable informational platform and a scalable base for future digital initiatives.",
    tags: ["Website Redesign", "UX/UI", "Corporate Website", "Responsive Design"],
  },
  {
    id: 3,
    title: "VVM Foodservice – E-commerce Website",
    type: "Website / Lead Generation",
    image: "/vvm-foodservice-ecommerce.jpg",
    overview:
      "VVM Foodservice Consultores required a professional digital presence to offer consulting services for restaurants and food businesses. Prior to this project, the company had no website or structured digital channel to attract or manage potential clients.",
    channelsNote:
      "Website designed to support lead generation and client inquiries across desktop and mobile devices.",
    objective:
      "Design and implement a clear, conversion-focused website that communicated consulting services, built credibility, and encouraged potential clients to schedule appointments or request information.",
    role:
      "UX/UI Designer and Front-End Designer responsible for defining the site structure, designing the user experience, and implementing a responsive layout focused on clarity, trust, and conversion.",
    solution:
      "Created a structured, service-oriented website with clear messaging, defined calls to action, and simplified navigation. The design emphasizes service clarity, credibility, and ease of contact, guiding users toward booking consultations or initiating inquiries.",
    result:
      "The website established the client’s first digital touchpoint, enabling a consistent flow of inquiries and providing a scalable platform to support future marketing efforts and service growth.",
    tags: ["Lead Generation", "Service Website", "UX/UI", "Responsive Design"],
},
  {
    id: 4,
    title: "Full Office – Social Media Marketing Assets",
    type: "Social Media Marketing",
    image: "/fulloffice-social-media-assets.jpg",
    overview:
      "Full Office required consistent and engaging social media visuals to support marketing campaigns, promotions, and brand communication across multiple digital platforms. Realizó hasta 15 landing pages por marca al mes para Dell, Lenovo y Alienware, unas 5 banners por landing, y campañas de Black Friday y Hot Sale.",
    channelsNote:
      "Visual assets designed for organic and paid social media channels.",
    objective:
      "Design adaptable social media assets that reinforced brand identity, supported promotional messaging, and maintained visual consistency across different brands and campaigns.",
    role:
      "Graphic Designer responsible for creating social media visuals aligned with brand guidelines and marketing objectives, adapting designs for multiple formats and platforms.",
    solution:
      "Developed flexible visual templates and campaign-specific assets optimized for different social media formats. Focused on clear messaging, strong visual hierarchy, and consistency to support ongoing marketing initiatives.",
    result:
      "The social media assets supported multiple marketing campaigns and contributed to consistent brand presence across digital channels.",
    tags: ["Social Media", "Marketing Assets", "Multi-Brand", "Visual Consistency"],
  },
  {
    id: 5,
    title: "Full Office – Email Marketing Design",
    type: "Email Marketing",
    image: "/fulloffice-email-marketing.jpg",
    overview:
      "Full Office required clear and visually engaging email designs to support promotional campaigns, product announcements, and customer communication. Migró la plataforma de email de Mailchimp a Klaviyo.",
    channelsNote:
      "Email designs optimized for desktop and mobile viewing.",
    objective:
      "Create email layouts that improved content readability, reinforced brand identity, and encouraged user interaction through clear calls to action.",
    role:
      "Graphic Designer responsible for designing email layouts aligned with marketing objectives and brand guidelines, ensuring responsiveness and visual clarity.",
    solution:
      "Designed modular email templates with structured content blocks, clear hierarchy, and strong CTAs. The layouts were optimized for responsive behavior and reused across multiple campaigns.",
    result:
      "The email designs provided a consistent and scalable visual framework that supported ongoing marketing communication and campaign execution.",
    tags: ["Email Marketing", "Responsive Design", "Marketing Campaigns", "Visual Hierarchy"],
  },
  {
    id: 6,
    title: "Toys Design Studio — Bitácora de control por vehículo",
    type: "Diseño Visual / Control de producción",
    overview:
      "Diseñé una bitácora de control por vehículo para medir y servir la cantidad exacta de insumos por servicio; medido con el jefe, el gasto bajó 60% y el restock pasó de mensual a cada 2-3 meses.",
    tags: [],
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-16 mb-16">
          <div>
            <span className="text-sm uppercase tracking-widest text-primary font-medium">Selected Work</span>
          </div>
          <div className="lg:col-span-2">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight text-balance">
              Projects that demonstrate strategic design thinking and measurable marketing impact.
            </h2>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="space-y-24">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-24">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-16 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight text-balance">Proyectos de código</h2>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Detallando Ags — Sitio interactivo de detailing a domicilio (React + Vite, en desarrollo)",
            "Carflow — Citas y cotizador automático de wraps (Next.js + TypeScript + Prisma + PostgreSQL)",
            "Valet parking — Check-in con ticket y QR para restaurantes (React + Firebase)",
          ].map((project) => (
            <article key={project} className="rounded-lg border border-border bg-background p-6">
              <h3 className="text-lg font-semibold text-foreground leading-relaxed">{project}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
