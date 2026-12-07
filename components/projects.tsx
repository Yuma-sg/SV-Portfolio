import { ProjectCard } from "./project-card"
import { Reveal } from "./reveal"

const projects = [
  {
    id: 1,
    title: "Laboratorios Marvet — Empaque para Línea Veterinaria",
    type: "Diseño de Empaque / Identidad de Producto",
    image: "/marvet-canchito-mio.png",
    overview:
      "Laboratorios Marvet, farmacéutica veterinaria, necesitaba renovar el empaque de varias de sus líneas de producto, dirigidas a distintos segmentos — porcinos, caballos de carreras, ganado lechero, pequeñas especies (perros y gatos), entre otros — cada uno con necesidades de comunicación visual propias, manteniendo cohesión de marca en todo el catálogo. También incluyó el diseño de Canchito Mio, su línea de snacks de consumo para mascotas.",
    channelsNote: "Empaques diseñados para frascos individuales y cajas contenedoras de múltiples frascos, además de material de comunicación al consumidor final para Canchito Mio.",
    objective:
      "Diseñar un sistema de empaque escalable que diferenciara claramente cada línea/segmento veterinario, facilitando la identificación rápida en punto de venta, sin perder consistencia de marca entre productos.",
    role: "Diseñador gráfico responsable del diseño de empaque de extremo a extremo: desarrollo conceptual, sistema de color e iconografía por segmento, elaboración de suajes a medida y producción de arte final para impresión de frascos y cajas.",
    solution:
      "Desarrollé un sistema de empaque modular con codificación visual por producto — color, iconografía y jerarquía tipográfica específicos para cada línea (por ejemplo Fiprenil, Febendazol Oral y Meloxican Oral dentro de la línea de pequeñas especies) — aplicado de forma consistente sobre un mismo suaje de caja estándar de 50 ml, además del diseño de empaque y comunicación para Canchito Mio, su línea de snacks liofilizados para mascotas.",
    result:
      "El nuevo sistema permitió lanzar y diferenciar varias líneas de producto de forma simultánea, mejorando la identificación en anaquel, agilizando la producción de arte final por el uso de un suaje estandarizado, y manteniendo consistencia de marca en todo el catálogo veterinario y de consumo.",
    tags: ["Diseño de Empaque", "Farmacéutica Veterinaria", "Sistema Multi-línea", "Suajes / Arte Final"],
  },
  {
    id: 2,
    title: "Ceramic Pro — Liverys para Vehículos de Alta Gama",
    type: "Diseño Vehicular / Wrap",
    image: "/ceramicpro-porsche-cayenne.png",
    overview:
      "Ceramic Pro requería propuestas de diseño de wrap/livery para vehículos de alta gama de clientes particulares, incluyendo modelos como Porsche 911, Porsche Cayenne, Ford Bronco, Ford Mustang y BMW, cada uno con necesidades de diseño y ajuste a medida distintos. Un ejemplo es el livery 'John Player Special' diseñado para un Porsche Cayenne del Súpercars Tour México, con numeración de competencia y patrocinadores.",
    channelsNote: "Diseños desarrollados en render 3D para propuesta y en vector a escala real para corte en plotter.",
    objective:
      "Diseñar propuestas de livery atractivas y a la medida de cada vehículo, y traducirlas en arte vectorial de precisión listo para corte, garantizando un ajuste perfecto sobre la carrocería real.",
    role: "Diseñador responsable del proceso completo: propuesta visual en render 3D, toma de medidas del vehículo tras aprobación del cliente, y diseño final en Illustrator a escala real para corte en plotter.",
    solution:
      "Para cada vehículo desarrollé primero una propuesta de diseño en render como presentación para el cliente. Una vez autorizado el diseño, tomé las medidas exactas de la carrocería y construí el arte final en Illustrator a escala 1:1, respetando líneas, curvas y paneles específicos de cada modelo, para garantizar un corte e instalación precisos en plotter.",
    result:
      "Los diseños se instalaron exitosamente en múltiples vehículos de alta gama (Porsche, Ford, BMW, entre otros), logrando un ajuste preciso a la carrocería y una respuesta muy positiva de los clientes por el nivel de personalización y acabado.",
    tags: ["Wrap Vehicular", "Diseño a Medida", "Render 3D", "Illustrator / Plotter"],
  },
  {
    id: 3,
    title: "Quantum — Campaña de Lanzamiento de Producto",
    type: "Campaña de Marketing Integral",
    image: "/Quantum-product-launch-campaign.jpg",
    overview:
      "Quantum Connectivity, una empresa de tecnología B2B, necesitaba una campaña visual cohesiva para respaldar el lanzamiento de nuevas soluciones de conectividad. El reto era traducir conceptos tecnológicos complejos en piezas visuales claras, atractivas y consistentes con la marca para múltiples canales de marketing.",
    channelsNote: "Piezas diseñadas para web, email, redes sociales y entornos de eventos.",
    objective:
      "Diseñar un sistema visual unificado para el lanzamiento del producto que fortaleciera el reconocimiento de marca, apoyara la generación de demanda y asegurara una comunicación consistente en todos los puntos de contacto digitales y de marketing.",
    role: "Diseñador gráfico líder, responsable de la dirección visual y la ejecución. Colaboré de cerca con stakeholders de marketing y equipos de producto para alinear las piezas creativas con los objetivos del lanzamiento y los lineamientos de marca.",
    solution:
      "Desarrollé un sistema visual escalable construido a partir de una paleta de color refinada, layouts estructurados y componentes modulares inspirados en el flujo de datos y la conectividad. Diseñé una amplia variedad de piezas de marketing, incluyendo banners para web, visuales para redes sociales, plantillas de email, materiales de presentación y piezas para eventos, asegurando consistencia en todas las plataformas.",
    result:
      "La campaña respaldó exitosamente las iniciativas de lanzamiento, mejorando la claridad visual, fortaleciendo la consistencia de marca y permitiendo la reutilización eficiente de piezas en múltiples canales de marketing y futuros lanzamientos de producto.",
    tags: ["Campaña de Marca", "Multiplataforma", "B2B Tech", "Sistema de Diseño"],
  },
  {
    id: 4,
    title: "Industrias Goncal — Rediseño de Sitio Web Corporativo",
    type: "Sitio Web / Rediseño UX-UI",
    image: "/industrias-goncal-website.jpg",
    overview:
      "Industrias Goncal necesitaba un sitio web corporativo funcional y profesional para establecer una presencia digital clara. El sitio anterior carecía de estructura, jerarquía visual y usabilidad, lo que dificultaba que los usuarios entendieran los servicios de la empresa o navegaran el contenido de forma efectiva.",
    channelsNote: "Sitio web diseñado para entornos de escritorio y móvil.",
    objective:
      "Crear un sitio web corporativo limpio, informativo y fácil de usar que comunicara claramente los servicios de la empresa, mejorara la usabilidad y sentara una base sólida para el crecimiento digital futuro.",
    role: "Diseñador UX/UI y Front-End, responsable de reestructurar la arquitectura del sitio, mejorar la jerarquía visual e implementar un layout moderno y responsivo enfocado en claridad y usabilidad.",
    solution:
      "Rediseñé el sitio desde cero con una estructura clara, un flujo de navegación mejorado y secciones de contenido bien definidas. Apliqué principios de UX para mejorar la legibilidad y la orientación del usuario, entregando además un diseño visual moderno alineado con una identidad de marca industrial y profesional. Implementé un diseño responsivo para asegurar accesibilidad en todos los dispositivos.",
    result:
      "El nuevo sitio ofreció una experiencia de usuario significativamente mejorada, una comunicación de servicios más clara y una presencia digital profesional, dándole al cliente una plataforma informativa confiable y una base escalable para futuras iniciativas digitales.",
    tags: ["Rediseño Web", "UX/UI", "Sitio Corporativo", "Diseño Responsivo"],
  },
  {
    id: 5,
    title: "VVM Foodservice — Sitio Web",
    type: "Sitio Web / Generación de Leads",
    image: "/vvm-foodservice-ecommerce.jpg",
    overview:
      "VVM Foodservice Consultores necesitaba una presencia digital profesional para ofrecer servicios de consultoría a restaurantes y negocios de alimentos. Antes de este proyecto, la empresa no contaba con un sitio web ni un canal digital estructurado para atraer o gestionar clientes potenciales.",
    channelsNote: "Sitio web diseñado para impulsar la generación de leads y consultas de clientes en escritorio y móvil.",
    objective:
      "Diseñar e implementar un sitio web claro y orientado a la conversión que comunicara los servicios de consultoría, generara credibilidad y motivara a los clientes potenciales a agendar citas o solicitar información.",
    role: "Diseñador UX/UI y Front-End, responsable de definir la estructura del sitio, diseñar la experiencia de usuario e implementar un layout responsivo enfocado en claridad, confianza y conversión.",
    solution:
      "Creé un sitio web estructurado y orientado al servicio, con mensajes claros, llamados a la acción definidos y navegación simplificada. El diseño enfatiza claridad en los servicios, credibilidad y facilidad de contacto, guiando a los usuarios a agendar consultas o iniciar conversaciones.",
    result:
      "El sitio estableció el primer punto de contacto digital del cliente, generando un flujo constante de consultas y ofreciendo una plataforma escalable para futuros esfuerzos de marketing y crecimiento de servicios.",
    tags: ["Generación de Leads", "Sitio de Servicios", "UX/UI", "Diseño Responsivo"],
  },
  {
    id: 6,
    title: "Full Office — Landings e-commerce para Dell, Lenovo y Alienware",
    type: "Marketing en Redes Sociales",
    image: "/fulloffice-social-media-assets.jpg",
    overview:
      "Hasta 15 landings por marca al mes para Dell, Lenovo y Alienware, con ~5 banners por landing, edición de imágenes de producto y campañas de Black Friday y Hot Sale, incluyendo 'Fulio Fest'. Trabajo en Shopify: navegación, checkout e integración de apps.",
    channelsNote: "Piezas visuales diseñadas para canales de redes sociales orgánicos y de pago.",
    objective:
      "Diseñar piezas adaptables para redes sociales que reforzaran la identidad de marca, apoyaran los mensajes promocionales y mantuvieran consistencia visual entre distintas marcas y campañas.",
    role: "Diseñador gráfico responsable de crear visuales para redes sociales alineados con los lineamientos de marca y los objetivos de marketing, adaptando los diseños a múltiples formatos y plataformas.",
    solution:
      "Desarrollé plantillas visuales flexibles y piezas específicas por campaña, optimizadas para distintos formatos de redes sociales. Enfoqué el trabajo en mensajes claros, jerarquía visual fuerte y consistencia para apoyar iniciativas de marketing continuas.",
    result:
      "Las piezas de redes sociales apoyaron múltiples campañas de marketing y contribuyeron a una presencia de marca consistente en los canales digitales.",
    tags: ["Redes Sociales", "Piezas de Marketing", "Multi-marca", "Consistencia Visual"],
  },
  {
    id: 7,
    title: "Full Office — Diseño de Email Marketing",
    type: "Email Marketing",
    image: "/fulloffice-email-marketing.jpg",
    overview:
      "Full Office necesitaba diseños de email claros y visualmente atractivos para apoyar campañas promocionales, anuncios de producto y comunicación con clientes. Incluyó la migración de Mailchimp a Klaviyo.",
    channelsNote: "Diseños de email optimizados para visualización en escritorio y móvil.",
    objective:
      "Crear layouts de email que mejoraran la legibilidad del contenido, reforzaran la identidad de marca y fomentaran la interacción del usuario mediante llamados a la acción claros.",
    role: "Diseñador gráfico responsable de diseñar layouts de email alineados con los objetivos de marketing y los lineamientos de marca, asegurando capacidad de respuesta y claridad visual.",
    solution:
      "Diseñé plantillas de email modulares con bloques de contenido estructurados, jerarquía clara y CTAs fuertes. Los layouts fueron optimizados para comportamiento responsivo y reutilizados en múltiples campañas.",
    result:
      "Los diseños de email ofrecieron un marco visual consistente y escalable que apoyó la comunicación de marketing continua y la ejecución de campañas.",
    tags: ["Email Marketing", "Diseño Responsivo", "Campañas de Marketing", "Jerarquía Visual"],
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24 lg:py-32 bg-card/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-16 mb-16">
            <div>
              <span className="text-sm uppercase tracking-widest text-magenta font-medium">Trabajo Seleccionado</span>
            </div>
            <div className="lg:col-span-2">
              <h2 className="font-display uppercase text-4xl md:text-6xl text-foreground leading-[0.95] text-balance">
                Proyectos que combinan estrategia y diseño con impacto real
              </h2>
            </div>
          </div>
        </Reveal>

        {/* Projects Grid */}
        <div className="space-y-10">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>          {/* Proyectos de código */}         <div className="mt-20">           <Reveal>             <h3 className="font-display uppercase text-3xl md:text-4xl text-foreground leading-[0.95]">Proyectos de código</h3>           </Reveal>           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">             <Reveal>               <div className="group h-full p-6 rounded-2xl bg-card border border-border transition-all duration-300 hover:border-lime/60 flex flex-col">                 <h4 className="text-xl font-semibold text-foreground mb-3">Detallando Ags — Sitio interactivo de detailing (React + Vite)</h4>                 <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">Mi proyecto insignia en código: sitio para mi negocio de detailing móvil en Aguascalientes, con efecto de limpiar el coche con el mouse y comparador de antes/después.</p>                 <a href="https://github.com/Yuma-sg/detallando-ags" target="_blank" rel="noopener noreferrer" className="text-lime text-sm font-medium hover:underline">Ver repositorio</a>               </div>             </Reveal>             <Reveal>               <div className="group h-full p-6 rounded-2xl bg-card border border-border transition-all duration-300 hover:border-magenta/60 flex flex-col">                 <h4 className="text-xl font-semibold text-foreground mb-3">CarFlow — Citas y cotizador automático para talleres de wrap (Next.js + TypeScript + Prisma + PostgreSQL)</h4>                 <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">Control de citas y cotizador automático de wraps, con dashboard, KPIs y tarifario editable.</p>                 <a href="https://github.com/Yuma-sg/citastallerwrap" target="_blank" rel="noopener noreferrer" className="text-magenta text-sm font-medium hover:underline">Ver repositorio</a>               </div>             </Reveal>             <Reveal>               <div className="group h-full p-6 rounded-2xl bg-card border border-border transition-all duration-300 hover:border-violet/60 flex flex-col">                 <h4 className="text-xl font-semibold text-foreground mb-3">Valet parking VVM — Check-in con QR (React + Firebase)</h4>                 <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">App en vivo para los restaurantes El Almacén y Umikumo: registra el coche, genera ticket y QR, y el cliente avisa desde su mesa cuando terminó para que el valet tenga el coche listo.</p>                 <a href="https://valet-el-almacen.vercel.app" target="_blank" rel="noopener noreferrer" className="text-violet text-sm font-medium hover:underline">Ver en vivo</a>               </div>             </Reveal>           </div>         </div>       </div>     </section>
  )
}
