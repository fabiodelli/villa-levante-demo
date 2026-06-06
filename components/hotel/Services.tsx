import { defaultHotelConfig } from "@/lib/hotel/config"
import { formatPrice } from "@/lib/utils"
import {
  Coffee,
  Waves,
  Wifi,
  Umbrella,
  Bike,
  Wine,
  Car,
  Sparkles,
  UtensilsCrossed,
  Plane,
  Zap,
} from "lucide-react"

// Mappa icone per i servizi
const serviceIcons: Record<string, React.ElementType> = {
  colazione: Coffee,
  piscina: Waves,
  wifi: Wifi,
  spiaggia: Umbrella,
  biciclette: Bike,
  welcome_drink: Wine,
  parcheggio: Car,
  massaggio: Sparkles,
  cena_terrazza: UtensilsCrossed,
  transfer_pisa: Plane,
  transfer_firenze: Plane,
  scooter: Zap,
}

export function Services() {
  const { services } = defaultHotelConfig
  const included = services.filter((s) => s.category === "included")
  const paid = services.filter((s) => s.category === "paid")

  return (
    <section id="services" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-brand-sand font-medium text-xs tracking-[0.2em] uppercase mb-4">
            Cosa offriamo
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-navy mb-4">
            Servizi
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Servizi inclusi */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="h-px flex-1 bg-brand-sand/40" />
              <h3 className="text-xs font-semibold text-brand-navy tracking-[0.15em] uppercase px-3">
                Inclusi nel soggiorno
              </h3>
              <div className="h-px flex-1 bg-brand-sand/40" />
            </div>
            <div className="space-y-4">
              {included.map((service) => {
                const Icon = serviceIcons[service.id] || Sparkles
                return (
                  <div key={service.id} className="flex gap-4 items-start group">
                    <div className="w-9 h-9 rounded-xl bg-brand-navy/5 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-navy/10 transition-colors">
                      <Icon className="w-4 h-4 text-brand-navy" />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-foreground">{service.name}</p>
                      {(service.description || service.hours) && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {service.description}
                          {service.hours && ` · ${service.hours}`}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Servizi a pagamento */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="h-px flex-1 bg-brand-sand/40" />
              <h3 className="text-xs font-semibold text-brand-navy tracking-[0.15em] uppercase px-3">
                Su richiesta
              </h3>
              <div className="h-px flex-1 bg-brand-sand/40" />
            </div>
            <div className="space-y-4">
              {paid.map((service) => {
                const Icon = serviceIcons[service.id] || Sparkles
                return (
                  <div key={service.id} className="flex gap-4 items-start group">
                    <div className="w-9 h-9 rounded-xl bg-brand-sand/20 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-sand/30 transition-colors">
                      <Icon className="w-4 h-4 text-brand-navy" />
                    </div>
                    <div className="flex-1 flex items-start justify-between gap-4">
                      <div>
                        <p className="font-medium text-sm text-foreground">{service.name}</p>
                        {service.description && (
                          <p className="text-xs text-muted-foreground mt-0.5">{service.description}</p>
                        )}
                        {service.booking_required && (
                          <p className="text-[10px] text-brand-sand font-medium mt-1">
                            Prenotazione richiesta{service.notice ? ` · ${service.notice}` : ""}
                          </p>
                        )}
                      </div>
                      {service.price !== undefined && (
                        <div className="text-right flex-shrink-0">
                          <p className="font-semibold text-sm text-brand-navy tabular-nums">
                            {formatPrice(service.price)}
                          </p>
                          {(service.unit || service.duration) && (
                            <p className="text-[10px] text-muted-foreground">
                              /{service.unit || service.duration}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
