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
              Creating visual stories that connect brands with their audiences and drive business results.
            </h2>

            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                With over 4 years of experience in graphic design and marketing visual content, I specialize in
                transforming complex business objectives into compelling visual narratives. My work spans the full
                spectrum of marketing collateral—from social media campaigns and email designs to web assets and
                comprehensive brand systems.
              </p>
              <p>
                I thrive in collaborative environments where I partner closely with marketing managers, product teams,
                and brand leads to ensure every visual asset aligns with strategic goals. Whether it&apos;s a product
                launch campaign, a promotional initiative, or ongoing brand communication, I bring both creative
                excellence and business acumen to every project.
              </p>
              <p>
                My approach combines strong foundational design principles with a deep understanding of digital
                marketing ecosystems. I design with intention—ensuring that every element serves both aesthetic and
                functional purposes, optimized for engagement across web, email, and social platforms.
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
