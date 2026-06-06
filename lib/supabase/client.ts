import { createBrowserClient } from "@supabase/ssr"

/**
 * Client Supabase per uso lato browser (Client Components).
 * Crea una nuova istanza a ogni chiamata (pattern consigliato con @supabase/ssr).
 * I tipi espliciti vengono applicati nelle singole query dove necessario.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
