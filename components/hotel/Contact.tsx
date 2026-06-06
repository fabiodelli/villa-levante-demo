import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { defaultHotelConfig } from "@/lib/hotel/config"

export function Contact() {
  const { contact, rules } = defaultHotelConfig

  return (
    <section id="contact" className="py-24 bg-brand-navy text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Info contatto */}
          <div>
            <p className="text-brand-sand font-medium text-xs tracking-[0.2em] uppercase mb-4">
              Dove siamo
            </p>
            <h2 className="font-serif text-4xl font-light mb-8">Contatti</h2>

            <div className="space-y-5">
              <div className="flex gap-4 items-start">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-brand-sand" />
                </div>
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-wide mb-1">Indirizzo</p>
                  <p className="text-white/90">{contact.address}</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-brand-sand" />
                </div>
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-wide mb-1">Telefono</p>
                  <a href={`tel:${contact.phone}`} className="text-white/90 hover:text-white transition-colors">
                    {contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-brand-sand" />
                </div>
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-wide mb-1">Email</p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-brand-sand" />
                </div>
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-wide mb-1">Check-in / Check-out</p>
                  <p className="text-white/90">
                    Check-in dalle {rules.check_in_from} · Check-out entro le {rules.check_out_by}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA prenotazione */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <h3 className="font-serif text-2xl font-light mb-3">Prenota il tuo soggiorno</h3>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Per verificare disponibilità e tariffe, contattaci direttamente.
              Risponderemo entro 24 ore con una proposta personalizzata.
            </p>

            <div className="space-y-3">
              <a
                href={`mailto:${contact.email}?subject=Richiesta prenotazione Villa Levante`}
                className="flex items-center justify-center gap-2 w-full py-3 bg-brand-sand text-brand-navy font-medium rounded-full hover:bg-brand-sand/90 transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                Scrivi un&apos;email
              </a>
              <a
                href={`tel:${contact.phone}`}
                className="flex items-center justify-center gap-2 w-full py-3 bg-white/10 border border-white/20 text-white font-medium rounded-full hover:bg-white/20 transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                Chiama la reception
              </a>
            </div>

            <p className="text-white/40 text-xs mt-4 text-center">
              Oppure chatta con Claudia, la nostra assistente virtuale →
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
