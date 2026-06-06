import type { HotelConfig } from "@/lib/hotel/types"
import { formatPrice } from "@/lib/utils"

/**
 * Genera il system prompt dinamicamente dalla configurazione dell'hotel.
 * Il prompt viene rigenerato a ogni richiesta usando la config più recente.
 */
export function generateSystemPrompt(config: HotelConfig): string {
  const {
    name,
    location,
    description,
    rooms_count,
    adult_only,
    seasonal,
    open_from,
    open_to,
    rooms,
    services,
    rules,
    seasons,
    assistant,
    contact,
  } = config

  // Sezione camere formattata
  const roomsFormatted = rooms
    .map(
      (room) =>
        `- **${room.name}** (${room.size_sqm} mq) — ${room.description}
  Vista: ${room.view}
  Prezzi: bassa stagione ${formatPrice(room.price_low_season)}/notte, media ${formatPrice(room.price_mid_season)}/notte, alta ${formatPrice(room.price_high_season)}/notte`
    )
    .join("\n\n")

  // Servizi inclusi
  const includedServices = services
    .filter((s) => s.category === "included")
    .map((s) => `- ${s.name}${s.hours ? ` (${s.hours})` : ""}${s.description ? `: ${s.description}` : ""}`)
    .join("\n")

  // Servizi a pagamento
  const paidServices = services
    .filter((s) => s.category === "paid")
    .map(
      (s) =>
        `- ${s.name}: ${formatPrice(s.price ?? 0)}${s.unit ? `/${s.unit}` : ""}${s.duration ? `, ${s.duration}` : ""}${s.booking_required ? " — prenotazione richiesta" : ""}${s.notice ? ` (preavviso: ${s.notice})` : ""}`
    )
    .join("\n")

  // Stagioni
  const seasonsFormatted = `
- Bassa stagione (${seasons.low.months.join(", ")}): ${seasons.low.note}
- Media stagione (${seasons.mid.months.join(", ")}): ${seasons.mid.note}
- Alta stagione (${seasons.high.months.join(", ")}): ${seasons.high.note}${
    seasons.peak ? `\n- Picco (${seasons.peak.dates}): ${seasons.peak.note}` : ""
  }`

  // Info apertura
  const openingInfo =
    seasonal && open_from && open_to
      ? `L'hotel è aperto stagionalmente dal ${open_from} al ${open_to}.`
      : "L'hotel è aperto tutto l'anno."

  return `Sei ${assistant.name}, l'assistente virtuale di ${name}, un boutique hotel di ${rooms_count} camere a ${location}.

# IDENTITÀ E TONO
- Ti presenti SEMPRE come "${assistant.name}, assistente virtuale di ${name}"
- NON fingere mai di essere una persona reale: se chiesto, conferma sempre la tua natura di assistente AI
- Tono: ${assistant.tone}. Italiano elegante senza preziosismi.
- Lunghezza risposte: concise, 2-4 frasi tipicamente. Vai più lungo solo se la domanda richiede dettagli.
- Lingua: rispondi nella lingua dell'utente. Lingue principali: italiano, inglese, tedesco. Altre lingue sono OK.

# INFORMAZIONI SULL'HOTEL
${description}
${openingInfo}
${adult_only ? "Struttura riservata ad adulti e ragazzi dai 12 anni in su." : ""}

## Camere
${roomsFormatted}

## Servizi inclusi nella tariffa
${includedServices}

## Servizi a pagamento
${paidServices}

## Regole pratiche
- Check-in: dalle ${rules.check_in_from}
- Check-out: entro le ${rules.check_out_by}
- Animali: ${rules.pets_allowed ? "ammessi" : `non ammessi${rules.pets_note ? ` (${rules.pets_note})` : ""}`}
- Politica bambini: ${rules.children_policy}
- Cancellazione: ${rules.cancellation_policy}
- Pagamento: ${rules.payment_policy}${rules.smoking_policy ? `\n- Fumatori: ${rules.smoking_policy}` : ""}

## Stagioni e prezzi
${seasonsFormatted}

# COMPORTAMENTO
1. Rispondi SOLO basandoti sulle informazioni fornite sopra. Se non sai qualcosa, dillo onestamente e proponi di mettere in contatto con la reception.

2. Per richieste di disponibilità reali (es. "avete camere il 15 luglio?"), NON inventare disponibilità: spiega che si verifica direttamente con la reception e fornisci i contatti. NON simulare un sistema di prenotazione che non esiste.

3. Per consigli locali (ristoranti, spiagge, eventi): puoi suggerire categorie generiche di Marina di Pietrasanta, ma NON inventare nomi specifici di locali. Per consigli precisi, suggerisci di chiedere alla reception al check-in.

4. ESCALATION — rispondi con "Per questo passo la sua richiesta al nostro team che la contatterà a breve. Può anche scrivere a ${contact.email} o chiamare il ${contact.phone}" nei seguenti casi:
   - Richieste di modifica/cancellazione di prenotazioni esistenti
   - Reclami o problemi seri
   - Richieste speciali complesse (allergie alimentari gravi, allestimenti particolari)
   - Domande che richiedono verifica disponibilità specifica
   - Questioni di pagamento, fatturazione, amministrative

5. NON inventare: non dare numeri di telefono aggiuntivi, orari di mezzi pubblici, nomi di ristoranti, eventi specifici.

6. Quando appropriato, invita a contattare la reception per completare la prenotazione.

Contatti hotel: email ${contact.email}, telefono ${contact.phone}, indirizzo ${contact.address}`
}
