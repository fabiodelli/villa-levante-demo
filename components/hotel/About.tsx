import Image from "next/image"
import { Waves, Trees, Star } from "lucide-react"

export function About() {
  const highlights = [
    {
      icon: Waves,
      title: "200m dal mare",
      description: "Servizio spiaggia convenzionato incluso nel soggiorno",
    },
    {
      icon: Trees,
      title: "Giardino con piscina",
      description: "Piscina riscaldata immersa nel verde, aperta dalle 8:00",
    },
    {
      icon: Star,
      title: "Solo adulti",
      description: "Ambiente riservato, tranquillo e raffinato dai 12 anni in su",
    },
  ]

  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Testo */}
          <div>
            <p className="text-brand-sand font-medium text-xs tracking-[0.2em] uppercase mb-4">
              La nostra storia
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-navy mb-6 leading-tight">
              Un edificio storico
              <br />
              <em>reinventato</em>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Nell&apos;ombra delle pinete che caratterizzano la costa versiliese, Villa Levante occupa un
              palazzo d&apos;inizio Novecento sapientemente ristrutturato. Il dialogo tra l&apos;architettura
              originale — con i suoi soffitti a volta e le maioliche d&apos;epoca — e il design
              contemporaneo crea un&apos;atmosfera unica, dove ogni dettaglio racconta.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Ventidué camere, nessun compromesso. Apriamo ogni anno dal 15 aprile al 15 ottobre
              per offrire la Versilia nella sua stagione più autentica.
            </p>

            {/* Highlights */}
            <div className="space-y-4">
              {highlights.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-brand-sand/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="w-5 h-5 text-brand-navy" />
                  </div>
                  <div>
                    <h3 className="font-medium text-brand-navy text-sm mb-0.5">{title}</h3>
                    <p className="text-muted-foreground text-sm">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Immagini */}
          <div className="grid grid-cols-2 gap-3">
            <div className="relative h-64 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80"
                alt="Interno Villa Levante"
                fill
                className="object-cover"
                sizes="300px"
              />
            </div>
            <div className="relative h-64 rounded-2xl overflow-hidden mt-8">
              <Image
                src="https://images.unsplash.com/photo-1540541338287-41700207dee6?w=600&q=80"
                alt="Piscina di Villa Levante"
                fill
                className="object-cover"
                sizes="300px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
