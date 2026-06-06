import Image from "next/image"
import { defaultHotelConfig } from "@/lib/hotel/config"
import { formatPrice } from "@/lib/utils"
import { Maximize2, Eye } from "lucide-react"

export function Rooms() {
  const { rooms, seasons } = defaultHotelConfig

  return (
    <section id="rooms" className="py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-brand-sand font-medium text-xs tracking-[0.2em] uppercase mb-4">
            Dove soggiornare
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-navy mb-4">
            Le nostre camere
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Ventidué camere in tre tipologie. Ogni spazio è progettato per offrire comfort
            autentico, senza eccessi.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="group bg-background rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-shadow"
            >
              {/* Immagine */}
              <div className="relative h-56 overflow-hidden">
                {room.image_url && (
                  <Image
                    src={room.image_url}
                    alt={room.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                )}
              </div>

              {/* Contenuto */}
              <div className="p-6">
                <h3 className="font-serif text-xl text-brand-navy mb-1">{room.name}</h3>

                {/* Dettagli */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <Maximize2 className="w-3 h-3" />
                    {room.size_sqm} m²
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {room.view}
                  </span>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {room.description}
                </p>

                {/* Prezzi */}
                <div className="border-t border-border pt-4">
                  <p className="text-xs text-muted-foreground mb-2 font-medium">
                    Tariffe per notte
                  </p>
                  <div className="grid grid-cols-3 gap-1 text-center">
                    {[
                      { label: "Bassa", price: room.price_low_season, months: seasons.low.months[0] },
                      { label: "Media", price: room.price_mid_season, months: "giu–lug" },
                      { label: "Alta", price: room.price_high_season, months: "ago" },
                    ].map(({ label, price, months }) => (
                      <div key={label} className="bg-muted/60 rounded-lg p-2">
                        <p className="text-[10px] text-muted-foreground mb-0.5">{label}</p>
                        <p className="font-semibold text-sm text-brand-navy tabular-nums">
                          {formatPrice(price)}
                        </p>
                        <p className="text-[9px] text-muted-foreground">{months}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          Per verificare disponibilità e prenotare, contatta direttamente la reception.
        </p>
      </div>
    </section>
  )
}
