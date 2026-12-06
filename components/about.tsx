export function About() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Section Label */}
          <div>
            <span className="text-sm uppercase tracking-widest text-primary font-medium">About Me</span>
          </div>

          {/* Content */}
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight text-balance">
              I design visual systems and marketing assets that don’t just look good — they perform.
            </h2>

            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                With over 4+ years of experience in graphic design and digital marketing, I specialize in creating high-impact visual communication that supports brand positioning, product launches, and performance-driven campaigns. I’ve worked across web, social media, email marketing, and large-scale brand systems, translating complex business goals into clear, effective visual solutions.
              </p>
              <p>
                I collaborate closely with marketing managers, product teams, and stakeholders, ensuring every design decision aligns with strategy, timelines, and measurable outcomes. My role often goes beyond execution / contributing to creative direction, consistency across channels, and scalable design systems.
              </p>
              <p>
                My approach blends strong design fundamentals with a deep understanding of digital marketing ecosystems. I design with intention, focusing on clarity, usability, and engagement across web, email, and social platforms, always balancing creative excellence with business impact.
              </p>
              <p>
                I’m comfortable designing with implementation in mind, collaborating closely with developers, and creating web-ready design systems that translate smoothly from design to production.
              </p>
            </div>

            {/* Experience Highlights */}
            <div className="grid sm:grid-cols-3 gap-8 pt-8 border-t border-border">
              <div>
                <p className="text-4xl font-bold text-primary">4+</p>
                <p className="text-muted-foreground mt-1">Years of Experience</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary">20+</p>
                <p className="text-muted-foreground mt-1">Projects Delivered</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary">10+</p>
                <p className="text-muted-foreground mt-1">Brands Supported</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
