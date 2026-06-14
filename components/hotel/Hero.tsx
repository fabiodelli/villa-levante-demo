import Image from "next/image"

export function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Immagine hero */}
      <Image
        src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1920&q=85"
        alt="Villa Levante — Boutique Hotel Marina di Pietrasanta"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/60 via-brand-navy/40 to-brand-navy/70" />

      {/* Contenuto hero */}
      <div className="relative z-10 text-center text-white px-6 max-w-3xl mx-auto">
        {/* Badge demo */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-xs font-medium mb-8 text-white/90">
          <span className="w-1.5 h-1.5 bg-brand-sand rounded-full" />
          Demo AI · <a href="https://fabiodelli.com" target="_blank" rel="noopener noreferrer" className="hover:underline">costruito da Fabio Delli</a>
        </div>

        <p className="font-serif text-brand-sand text-sm tracking-[0.25em] uppercase mb-4">
          Marina di Pietrasanta · Toscana
        </p>

        <h1 className="font-serif text-5xl md:text-7xl font-light leading-tight mb-6">
          Villa Levante
        </h1>

        <p className="text-white/80 text-lg md:text-xl font-light max-w-xl mx-auto leading-relaxed mb-10">
          Boutique hotel nel cuore della Versilia.
          <br />
          A duecento metri dal mare.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#rooms"
            className="inline-flex items-center justify-center px-8 py-3 bg-brand-sand text-brand-navy font-medium rounded-full hover:bg-brand-sand/90 transition-colors text-sm"
          >
            Scopri le camere
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-medium rounded-full hover:bg-white/20 transition-colors text-sm"
          >
            Contattaci
          </a>
        </div>
      </div>

      {/* Freccia scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-1.5">
          <div className="w-1 h-2 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  )
}
