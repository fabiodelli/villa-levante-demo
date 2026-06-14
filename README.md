# Villa Levante — Demo AI per Hospitality

> **⚠️ Questo è un esempio dimostrativo.** Villa Levante non è una struttura ricettiva reale.
> È un asset commerciale costruito da [fabiodelli.com](https://www.fabiodelli.com) per mostrare le possibilità
> di integrazione AI nell'hospitality versiliese.

---

## Cosa è questo progetto

Un'applicazione web completa che simula un sito hotel boutique con:

- 🤖 **Assistente AI** (Claudia) integrata nel sito — risponde in italiano, inglese e tedesco
- 📊 **Pannello admin** per monitorare conversazioni e configurare tutto senza toccare il codice
- ⚡ **Streaming** real-time delle risposte (stile ChatGPT)
- 🔄 **Fallback automatico** da Claude Haiku a GPT-4o-mini in caso di errori

---

## Stack tecnico

| Layer | Tecnologia |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript strict |
| Styling | Tailwind CSS + shadcn/ui |
| AI SDK | Vercel AI SDK |
| Modello primario | Claude Haiku 4.5 (`claude-haiku-4-5-20251001`) |
| Modello fallback | GPT-4o-mini |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Deploy | Vercel |
| Package manager | pnpm |

---

## Setup locale

### 1. Prerequisiti

- Node.js 18+
- pnpm (`npm install -g pnpm`)
- Account Supabase (gratuito)
- API key Anthropic
- API key OpenAI (per fallback)

### 2. Installa le dipendenze

```bash
cd villa-levante-demo
pnpm install
```

### 3. Configura le variabili d'ambiente

```bash
cp .env.local.example .env.local
# Edita .env.local con i tuoi valori
```

Valori da compilare:
- `ANTHROPIC_API_KEY` — da [console.anthropic.com](https://console.anthropic.com/)
- `OPENAI_API_KEY` — da [platform.openai.com](https://platform.openai.com/)
- `NEXT_PUBLIC_SUPABASE_URL` — URL del progetto Supabase
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Chiave anon Supabase
- `SUPABASE_SERVICE_ROLE_KEY` — Service role key Supabase

### 4. Configura il database

Nel tuo progetto Supabase, vai in **SQL Editor** e incolla il contenuto di `supabase/schema.sql`.
Questo crea le tabelle, i policy RLS e inserisce la configurazione default di Villa Levante.

### 5. Crea l'utente admin

In Supabase → **Authentication → Users**, aggiungi un utente con email/password.

### 6. Avvia in sviluppo

```bash
pnpm dev
```

L'app sarà disponibile su [http://localhost:3000](http://localhost:3000).

- **Homepage pubblica**: `http://localhost:3000`
- **Pannello admin**: `http://localhost:3000/admin`
- **Login**: `http://localhost:3000/login`

---

## Architettura

```
app/
├── page.tsx              # Homepage pubblica con chat widget
├── login/page.tsx        # Login admin
├── admin/
│   ├── dashboard/        # Statistiche e grafici
│   ├── conversations/    # Lista e dettaglio conversazioni
│   ├── configuration/    # Form configurazione hotel
│   └── playground/       # Test assistente AI
└── api/
    └── chat/route.ts     # Endpoint streaming chat

components/
├── chat/                 # ChatWidget, ChatMessages, ChatInput, SuggestedChips
├── hotel/                # Hero, About, Rooms, Services, Contact
└── admin/                # Sidebar, DashboardChart

lib/
├── ai/                   # providers.ts, system-prompt.ts
├── hotel/                # config.ts (default data), types.ts
└── supabase/             # client.ts, server.ts, types.ts
```

---

## Deploy su Vercel

1. Push su GitHub
2. Importa il repository su [vercel.com](https://vercel.com)
3. Aggiungi le env vars nel pannello Vercel
4. Deploy automatico ad ogni push

---

## Personalizzare per un cliente reale

Il titolare può modificare tutto dal pannello admin senza toccare il codice:
camere, tariffe, servizi, regole, nome e tono dell'assistente AI.
Le modifiche si riflettono immediatamente nelle risposte.

---

## Licenza

Codice proprietario — [fabiodelli.com](https://www.fabiodelli.com)

Per realizzare un sistema simile per il tuo hotel: **contact@fabiodelli.com**
