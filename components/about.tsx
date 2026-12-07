import { Reveal } from "./reveal"

const blocks = [
  {
    label: "Quién soy",
    color: "text-violet",
    title: "Diseño sistemas visuales y piezas de marketing que no solo se ven bien — funcionan.",
    body: "Soy diseñador visual y UI con más de 8 años de experiencia en diseño gráfico, e-commerce y marketing digital. Diseño en Figma, construyo landings y tiendas en Shopify y optimizo conversión (CRO), traduciendo objetivos de negocio en piezas visuales claras y efectivas. En Full Office diseñé hasta 15 landings por marca al mes para Dell, Lenovo y Alienware, con ~5 banners por landing, edición de imágenes de producto y campañas de Black Friday y Hot Sale. También trabajé la navegación y el checkout en Shopify y la migración de Mailchimp a Klaviyo. En Toys diseñé una bitácora de control por vehículo para medir y servir la cantidad exacta de insumos por servicio; medido con el jefe, el gasto bajó 60% y el restock pasó de mensual a cada 2-3 meses. También programo como apoyo al diseño (nivel Jr): React, Next.js y Firebase.",
  },
  {
    label: "Enfoque",
    color: "text-magenta",
    title: "Colaboro de cerca con equipos de marketing, producto y stakeholders.",
    body: "Cada decisión de diseño está alineada con la estrategia, los tiempos y los resultados medibles del negocio. Mi rol suele ir más allá de la ejecución: aporto dirección creativa, consistencia entre canales y sistemas de diseño escalables. Me siento cómodo diseñando pensando en la implementación, colaborando con desarrolladores y creando sistemas listos para producción.",
  },
  {
    label: "Filosofía",
    color: "text-lime",
    title: "Fundamentos de diseño sólidos + entendimiento del ecosistema de marketing digital.",
    body: "Diseño con intención, enfocándome en claridad, usabilidad y engagement en web, email y redes sociales, siempre balanceando excelencia creativa con impacto de negocio. He tenido la oportunidad de diseñar en distintos contextos — desde startups de ritmo acelerado hasta empresas de tecnología a gran escala.",
  },
]

const stats = [
  { value: "8+", label: "Años de experiencia" },
  { value: "20+", label: "Proyectos entregados" },
  { value: "10+", label: "Marcas apoyadas" },
]

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="space-y-20 lg:space-y-28">
          {blocks.map((block, i) => (
            <Reveal key={block.label} delay={i * 80}>
              <div className="grid lg:grid-cols-3 gap-8 lg:gap-16">
                <div>
                  <span className={`text-sm uppercase tracking-widest font-medium ${block.color}`}>
                    {block.label}
                  </span>
                </div>
                <div className="lg:col-span-2 space-y-6">
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight text-balance">
                    {block.title}
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">{block.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Experience Highlights */}
        <Reveal delay={100} className="mt-20 lg:mt-28">
          <div className="grid sm:grid-cols-3 gap-8 pt-8 border-t border-border">
            {stats.map((stat, i) => (
              <div key={stat.label}>
                <p
                  className={`text-4xl font-bold ${
                    i === 0 ? "text-violet" : i === 1 ? "text-magenta" : "text-lime"
                  }`}
                >
                  {stat.value}
                </p>
                <p className="text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
