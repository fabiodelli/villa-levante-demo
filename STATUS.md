# Villa Levante Demo — Stato Progetto

## Stato attuale

**Build:** ✅ `pnpm build` passa (11 pagine, 0 errori TypeScript/ESLint)  
**Dev server:** ✅ `localhost:3000`  
**Repository:** https://github.com/fabiodelli/villa-levante-demo

### Frontend pubblico
- `/` — Homepage hotel: Hero, About, Rooms, Services, Contact + ChatWidget floating
- Chat widget con AI (Claudia) in basso a destra, chips suggerite, persistenza localStorage

### Admin panel (richiede login Supabase)
- `/admin/dashboard` — Statistiche conversazioni + grafico recharts
- `/admin/conversations` — Lista conversazioni + dettaglio messaggi per ID
- `/admin/configuration` — Form multi-tab: hotel info, rooms, services, rules, assistant tone
- `/admin/playground` — Test chat isolato (non salva in DB, non conta nelle statistiche)

### Backend / API
- `/api/chat` — Edge runtime, Claude Haiku 4.5 → GPT-4o-mini fallback, streaming UI message protocol
- Supabase SSR auth (middleware protegge `/admin/*`)
- Schema DB: `conversations`, `messages`, `hotel_config` (RLS abilitato)

## Fix applicati in questa sessione

### 1. Form annidati in ChatWidget (hydration error + page reload)
`ChatInput.tsx` aveva già il proprio `<form>`. `ChatWidget.tsx` lo avvolgeva in un secondo `<form>`,
creando form HTML annidati — invalido e causa di hydration mismatch React. Fix: rimosso il wrapper
esterno, aggiunto `id="chat-form"` al form interno di `ChatInput`.

### 2. Aggiornamento AI SDK a versione coerente
Allineamento da versioni miste (ai@4.3 + @ai-sdk/* 0.0.x) all'attuale generazione stabile:
- `ai@6.0.197`, `@ai-sdk/anthropic@3.0.81`, `@ai-sdk/openai@3.0.68`, `@ai-sdk/react@3.0.199`
- Import `useChat` aggiornato da `ai/react` → `@ai-sdk/react`
- API `useChat` v3 (nessun `input/handleInputChange/handleSubmit` built-in — gestiti localmente)
- Tipo messaggi: `UIMessage` con `parts[]` invece di `content: string`
- Server: `streamText` ora usa `maxOutputTokens` (rinominato) e `toUIMessageStreamResponse()`
- Client: `DefaultChatTransport` per la connessione API

### 3. Fallback provider reale
Il `try/catch` attorno a `streamText` non intercetta errori del provider (emergono durante il consumo
dello stream, non alla chiamata). Fix: probe con `generateText({ maxOutputTokens: 1 })` prima di
aprire lo stream. Se il probe fallisce (chiave non valida, downtime, rate limit), si usa GPT-4o-mini
e l'header `x-model-used` riflette il provider reale.

## Verifiche ancora aperte

- [ ] **Deploy live** — Da configurare su Vercel (env vars: `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`,
  `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`)
- [ ] **Schema Supabase** — Eseguire `supabase/schema.sql` nel SQL Editor del progetto Supabase
- [ ] **Utente admin** — Creare in Supabase Auth → Users (email + password)
- [ ] **Test scenari conversazionali** — IT/EN/DE (SPEC §11: 19 scenari: prenotazioni, prezzi,
  servizi, check-in/out, ristoranti, attività, emergenze)
- [ ] **Prova fallback provider** — Inserire chiave Anthropic non valida in `.env.local`,
  verificare che la risposta arrivi da GPT-4o-mini e `x-model-used` sia `gpt-4o-mini`
- [ ] **Lighthouse audit** — Performance, Accessibilità, SEO (homepage pubblica)
- [ ] **Mobile full-screen** — Decisione pendente (vedi nota sotto)

## Note

### Mobile chat: widget flottante vs full-screen
Oggi il chat widget è fisso a **380×580 px** (bottom-right, `z-40`) su tutti i dispositivi.
Su mobile (<640px) l'esperienza è utilizzabile ma non ottimale: la finestra è quasi full-width
ma non full-screen, e la tastiera può sovrapporsi ai messaggi.

Opzioni:
- **Tenere il widget flottante** (attuale) — Semplicità, comportamento uniforme desktop/mobile
- **Full-screen su mobile** — Migliore UX mobile; richiede breakpoint CSS in `ChatWidget.tsx`
  e gestione `viewport-fit=cover` per i notch

Decidere prima del deploy live.
