import type { HotelConfig } from "./types"

/**
 * Configurazione default di Villa Levante.
 * Viene usata come fallback se Supabase non è disponibile
 * e come seed per il database.
 */
export const defaultHotelConfig: HotelConfig = {
  name: "Villa Levante",
  location: "Marina di Pietrasanta, Toscana",
  type: "Boutique Hotel",
  description:
    "Boutique hotel di 22 camere in un edificio storico ristrutturato a Marina di Pietrasanta, a 200 metri dalla spiaggia. Design contemporaneo che dialoga con elementi architettonici originali. Aperto stagionalmente da aprile a ottobre.",
  star_rating_equivalent: 4,
  rooms_count: 22,
  adult_only: true,
  seasonal: true,
  open_from: "15 aprile",
  open_to: "15 ottobre",

  rooms: [
    {
      id: "classica",
      name: "Camera Classica",
      size_sqm: 18,
      description:
        "Camera elegante con vista interna sul giardino interno. Letto matrimoniale, bagno con doccia, aria condizionata, smart TV, minibar.",
      view: "Giardino interno",
      price_low_season: 180,
      price_mid_season: 220,
      price_high_season: 260,
      image_url: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    },
    {
      id: "superior",
      name: "Camera Superior",
      size_sqm: 22,
      description:
        "Più spaziosa, con vista parziale sul mare attraverso la pineta. Letto matrimoniale king-size, bagno con doccia walk-in, aria condizionata, smart TV, minibar premium.",
      view: "Vista parziale mare",
      price_low_season: 220,
      price_mid_season: 270,
      price_high_season: 320,
      image_url: "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800&q=80",
    },
    {
      id: "suite_mare",
      name: "Suite Mare",
      size_sqm: 32,
      description:
        "Suite con balcone privato fronte mare. Salotto separato, bagno con vasca e doccia, aria condizionata, smart TV, minibar premium, set di benvenuto.",
      view: "Fronte mare",
      price_low_season: 280,
      price_mid_season: 330,
      price_high_season: 380,
      image_url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    },
  ],

  services: [
    {
      id: "colazione",
      name: "Colazione continentale gourmet",
      category: "included",
      description: "Colazione servita in sala o in terrazza",
      hours: "7:30–10:30",
    },
    {
      id: "piscina",
      name: "Piscina riscaldata in giardino",
      category: "included",
      description: "Piscina riscaldata accessibile agli ospiti",
      hours: "8:00–20:00",
    },
    {
      id: "wifi",
      name: "Wi-Fi ad alta velocità",
      category: "included",
      description: "In tutte le aree della struttura",
    },
    {
      id: "spiaggia",
      name: "Servizio spiaggia convenzionato",
      category: "included",
      description: "Bagno a 200m: 2 lettini + ombrellone per camera",
    },
    {
      id: "biciclette",
      name: "Biciclette gratuite",
      category: "included",
      description: "4 bici disponibili su prenotazione",
    },
    {
      id: "welcome_drink",
      name: "Welcome drink al check-in",
      category: "included",
      description: "Cocktail di benvenuto personalizzato",
    },
    {
      id: "parcheggio",
      name: "Parcheggio privato",
      category: "included",
      description: "Disponibile su prenotazione, gratuito",
    },
    {
      id: "massaggio",
      name: "Massaggio in camera",
      category: "paid",
      description: "Massaggio rilassante su prenotazione",
      price: 120,
      duration: "60 minuti",
      booking_required: true,
    },
    {
      id: "cena_terrazza",
      name: "Cena privata in terrazza",
      category: "paid",
      description: "Cena intima con vista, chef privato",
      price: 80,
      unit: "persona",
      booking_required: true,
      notice: "24h di anticipo",
    },
    {
      id: "transfer_pisa",
      name: "Transfer aeroporto Pisa",
      category: "paid",
      description: "Trasferimento privato dall'aeroporto di Pisa",
      price: 60,
      unit: "tratta",
    },
    {
      id: "transfer_firenze",
      name: "Transfer aeroporto Firenze",
      category: "paid",
      description: "Trasferimento privato dall'aeroporto di Firenze",
      price: 140,
      unit: "tratta",
    },
    {
      id: "scooter",
      name: "Noleggio scooter elettrici",
      category: "paid",
      description: "Esplora la costa in modo ecologico",
      price: 40,
      unit: "giorno",
    },
  ],

  rules: {
    check_in_from: "15:00",
    check_out_by: "11:00",
    pets_allowed: false,
    pets_note: "Non sono ammessi animali per mantenere l'atmosfera tranquilla dell'hotel",
    children_policy: "Solo adulti e ragazzi dai 12 anni in su",
    cancellation_policy: "Gratuita fino a 7 giorni prima dell'arrivo",
    payment_policy: "Carta di credito al booking come garanzia, saldo al check-out",
    smoking_policy: "Vietato in tutte le aree interne; consentito in giardino",
    team_languages: ["italiano", "inglese", "tedesco"],
  },

  seasons: {
    low: {
      months: ["aprile", "maggio", "settembre", "ottobre"],
      note: "Tariffa base",
    },
    mid: {
      months: ["giugno", "prima metà luglio"],
      note: "+20% sulla tariffa base",
    },
    high: {
      months: ["luglio", "agosto"],
      note: "+40% sulla tariffa base",
    },
    peak: {
      dates: "1–20 agosto",
      note: "Picco assoluto, prenotazione anticipata consigliata",
    },
  },

  languages: ["italiano", "inglese", "tedesco"],

  assistant: {
    name: "Claudia",
    tone: "raffinato, calmo, ospitale",
    role: "assistente virtuale",
  },

  contact: {
    email: "info@villalevante.it",
    phone: "+39 0584 XXX XXX",
    address: "Via del Levante 12, Marina di Pietrasanta (LU), Toscana",
  },
}
