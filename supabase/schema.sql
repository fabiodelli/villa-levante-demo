-- ============================================================
-- Villa Levante Demo — Schema Supabase
-- Esegui questo script nell'editor SQL di Supabase
-- ============================================================

-- Tabella conversazioni
CREATE TABLE IF NOT EXISTS conversations (
  id                uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at        timestamptz NOT NULL DEFAULT now(),
  updated_at        timestamptz NOT NULL DEFAULT now(),
  visitor_id        text        NOT NULL,
  visitor_language  text,
  message_count     integer     NOT NULL DEFAULT 0,
  escalated         boolean     NOT NULL DEFAULT false,
  escalation_reason text,
  summary           text,
  is_playground     boolean     NOT NULL DEFAULT false
);

-- Tabella messaggi
CREATE TABLE IF NOT EXISTS messages (
  id              uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid        NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  created_at      timestamptz NOT NULL DEFAULT now(),
  role            text        NOT NULL CHECK (role IN ('user', 'assistant')),
  content         text        NOT NULL,
  tokens_used     integer,
  model_used      text
);

-- Tabella configurazione hotel
CREATE TABLE IF NOT EXISTS hotel_config (
  id                      uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  updated_at              timestamptz NOT NULL DEFAULT now(),
  name                    text        NOT NULL,
  description             text        NOT NULL,
  rooms                   jsonb       NOT NULL DEFAULT '[]',
  services                jsonb       NOT NULL DEFAULT '[]',
  rules                   jsonb       NOT NULL DEFAULT '{}',
  seasons                 jsonb       NOT NULL DEFAULT '{}',
  contact                 jsonb       NOT NULL DEFAULT '{}',
  system_prompt_template  text,
  assistant_name          text        NOT NULL DEFAULT 'Claudia',
  assistant_tone          text        NOT NULL DEFAULT 'raffinato, calmo, ospitale'
);

-- Indici per performance
CREATE INDEX IF NOT EXISTS idx_conversations_visitor_id ON conversations(visitor_id);
CREATE INDEX IF NOT EXISTS idx_conversations_created_at ON conversations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_conversation_id ON messages(conversation_id);

-- RLS (Row Level Security)
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE hotel_config ENABLE ROW LEVEL SECURITY;

-- Policy: chiunque può inserire conversazioni e messaggi (utenti pubblici)
CREATE POLICY "Inserimento pubblico conversazioni"
  ON conversations FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Inserimento pubblico messaggi"
  ON messages FOR INSERT
  WITH CHECK (true);

-- Policy: aggiornamento conversazioni (per aggiornare contatori)
CREATE POLICY "Aggiornamento conversazioni via service role"
  ON conversations FOR UPDATE
  USING (true);

-- Policy: lettura hotel_config pubblica (serve per la chat)
CREATE POLICY "Lettura pubblica hotel_config"
  ON hotel_config FOR SELECT
  USING (true);

-- Policy: modifica hotel_config solo autenticati
CREATE POLICY "Modifica hotel_config solo admin"
  ON hotel_config FOR ALL
  USING (auth.role() = 'authenticated');

-- Policy: lettura conversazioni solo autenticati (admin)
CREATE POLICY "Lettura conversazioni solo admin"
  ON conversations FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Lettura messaggi solo admin"
  ON messages FOR SELECT
  USING (auth.role() = 'authenticated');

-- ============================================================
-- Seed: configurazione default Villa Levante
-- ============================================================

INSERT INTO hotel_config (
  name,
  description,
  rooms,
  services,
  rules,
  seasons,
  contact,
  assistant_name,
  assistant_tone
) VALUES (
  'Villa Levante',
  'Boutique hotel di 22 camere in un edificio storico ristrutturato a Marina di Pietrasanta, a 200 metri dalla spiaggia. Design contemporaneo che dialoga con elementi architettonici originali. Aperto stagionalmente da aprile a ottobre.',
  '[
    {"id":"classica","name":"Camera Classica","size_sqm":18,"description":"Camera elegante con vista interna sul giardino interno.","view":"Giardino interno","price_low_season":180,"price_mid_season":220,"price_high_season":260},
    {"id":"superior","name":"Camera Superior","size_sqm":22,"description":"Più spaziosa, con vista parziale sul mare attraverso la pineta.","view":"Vista parziale mare","price_low_season":220,"price_mid_season":270,"price_high_season":320},
    {"id":"suite_mare","name":"Suite Mare","size_sqm":32,"description":"Suite con balcone privato fronte mare. Salotto separato.","view":"Fronte mare","price_low_season":280,"price_mid_season":330,"price_high_season":380}
  ]'::jsonb,
  '[
    {"id":"colazione","name":"Colazione continentale gourmet","category":"included","description":"Servita in sala o in terrazza","hours":"7:30-10:30"},
    {"id":"piscina","name":"Piscina riscaldata in giardino","category":"included","description":"Accessibile agli ospiti","hours":"8:00-20:00"},
    {"id":"wifi","name":"Wi-Fi ad alta velocità","category":"included","description":"In tutte le aree"},
    {"id":"spiaggia","name":"Servizio spiaggia convenzionato","category":"included","description":"2 lettini + ombrellone per camera"},
    {"id":"biciclette","name":"Biciclette gratuite","category":"included","description":"4 bici su prenotazione"},
    {"id":"welcome_drink","name":"Welcome drink al check-in","category":"included","description":"Cocktail di benvenuto"},
    {"id":"parcheggio","name":"Parcheggio privato","category":"included","description":"Su prenotazione, gratuito"},
    {"id":"massaggio","name":"Massaggio in camera","category":"paid","description":"Massaggio rilassante","price":120,"duration":"60 minuti","booking_required":true},
    {"id":"cena_terrazza","name":"Cena privata in terrazza","category":"paid","description":"Cena con chef privato","price":80,"unit":"persona","booking_required":true,"notice":"24h"},
    {"id":"transfer_pisa","name":"Transfer aeroporto Pisa","category":"paid","description":"Trasferimento privato","price":60,"unit":"tratta"},
    {"id":"transfer_firenze","name":"Transfer aeroporto Firenze","category":"paid","description":"Trasferimento privato","price":140,"unit":"tratta"},
    {"id":"scooter","name":"Noleggio scooter elettrici","category":"paid","description":"Esplora la costa","price":40,"unit":"giorno"}
  ]'::jsonb,
  '{
    "check_in_from": "15:00",
    "check_out_by": "11:00",
    "pets_allowed": false,
    "pets_note": "Non sono ammessi animali",
    "children_policy": "Solo adulti e ragazzi dai 12 anni in su",
    "cancellation_policy": "Gratuita fino a 7 giorni prima",
    "payment_policy": "Carta di credito al booking, saldo al check-out",
    "smoking_policy": "Vietato interno, consentito in giardino"
  }'::jsonb,
  '{
    "low": {"months": ["aprile","maggio","settembre","ottobre"], "note": "Tariffa base"},
    "mid": {"months": ["giugno","prima metà luglio"], "note": "+20% sulla tariffa base"},
    "high": {"months": ["luglio","agosto"], "note": "+40% sulla tariffa base"},
    "peak": {"dates": "1-20 agosto", "note": "Picco assoluto, prenotazione anticipata consigliata"}
  }'::jsonb,
  '{
    "email": "info@villalevante.it",
    "phone": "+39 0584 XXX XXX",
    "address": "Via del Levante 12, Marina di Pietrasanta (LU), Toscana"
  }'::jsonb,
  'Claudia',
  'raffinato, calmo, ospitale'
)
ON CONFLICT DO NOTHING;
