import { streamText, generateText, convertToModelMessages } from "ai"
import { NextRequest } from "next/server"
import { primaryModel, fallbackModel, MODEL_NAMES } from "@/lib/ai/providers"
import { generateSystemPrompt } from "@/lib/ai/system-prompt"
import { defaultHotelConfig } from "@/lib/hotel/config"
import type { HotelConfig } from "@/lib/hotel/types"

export const runtime = "edge"
export const maxDuration = 30

// Verifica che il provider primario risponda prima di avviare lo stream.
// Gli errori del provider (auth, rate-limit, downtime) emergono durante il
// consumo dello stream, non alla chiamata — questo probe li intercetta in
// anticipo così da poter impostare l'header x-model-used correttamente.
async function isPrimaryAvailable(): Promise<boolean> {
  try {
    await generateText({
      model: primaryModel,
      messages: [{ role: "user", content: "hi" }],
      maxOutputTokens: 1,
    })
    return true
  } catch {
    return false
  }
}

export async function POST(request: NextRequest) {
  const { messages, conversation_id, visitor_id, is_playground } = await request.json()

  // Carica configurazione hotel (Supabase o default)
  let hotelConfig: HotelConfig = defaultHotelConfig

  try {
    if (
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_URL !== "https://placeholder.supabase.co"
    ) {
      const { createClient } = await import("@supabase/supabase-js")
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
      )
      const { data: configRow } = await supabase
        .from("hotel_config")
        .select("*")
        .order("updated_at", { ascending: false })
        .limit(1)
        .single()

      if (configRow) {
        hotelConfig = {
          ...defaultHotelConfig,
          name: configRow.name,
          description: configRow.description,
          rooms: configRow.rooms as HotelConfig["rooms"],
          services: configRow.services as HotelConfig["services"],
          rules: configRow.rules as HotelConfig["rules"],
          seasons: configRow.seasons as HotelConfig["seasons"],
          contact: configRow.contact as HotelConfig["contact"],
          assistant: {
            ...defaultHotelConfig.assistant,
            name: configRow.assistant_name,
            tone: configRow.assistant_tone,
          },
        }
      }
    }
  } catch (error) {
    console.warn("Supabase non disponibile, uso config default:", error)
  }

  const systemPrompt = generateSystemPrompt(hotelConfig)

  const saveToDb = async (assistantContent: string, modelUsed: string) => {
    if (
      is_playground ||
      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
      process.env.NEXT_PUBLIC_SUPABASE_URL === "https://placeholder.supabase.co"
    )
      return

    try {
      const { createClient } = await import("@supabase/supabase-js")
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
      )

      let convId = conversation_id

      if (!convId) {
        const { data: conv } = await supabase
          .from("conversations")
          .insert({
            visitor_id: visitor_id || "anonymous",
            visitor_language: null,
            message_count: 0,
            is_playground: false,
          })
          .select()
          .single()
        convId = conv?.id
      }

      if (!convId) return

      const lastUserMessage = [...messages].reverse().find((m: { role: string }) => m.role === "user")
      if (lastUserMessage) {
        // UIMessage usa parts[] — estrai il testo per salvarlo in DB
        const userText = (lastUserMessage as { parts?: { type: string; text?: string }[] })
          .parts?.filter((p) => p.type === "text").map((p) => p.text ?? "").join("") ?? ""
        await supabase.from("messages").insert({
          conversation_id: convId,
          role: "user",
          content: userText,
          model_used: modelUsed,
        })
      }

      await supabase.from("messages").insert({
        conversation_id: convId,
        role: "assistant",
        content: assistantContent,
        model_used: modelUsed,
      })

      await supabase
        .from("conversations")
        .update({
          message_count: messages.length + 1,
          updated_at: new Date().toISOString(),
        })
        .eq("id", convId)
    } catch (error) {
      console.error("Errore salvataggio DB:", error)
    }
  }

  // Determina quale modello usare prima di aprire lo stream.
  // In questo modo x-model-used riflette sempre il provider reale.
  const primaryOk = await isPrimaryAvailable()
  const activeModel = primaryOk ? primaryModel : fallbackModel
  const modelName = primaryOk ? MODEL_NAMES.primary : MODEL_NAMES.fallback

  if (!primaryOk) {
    console.warn("Provider primario non disponibile, uso fallback GPT-4o-mini")
  }

  // Il client v3 manda UIMessage[] (con parts[]) — convertToModelMessages lo
  // trasforma in CoreMessage[] (con content) che streamText si aspetta.
  // In questa versione la funzione è asincrona e restituisce una Promise.
  const coreMessages = await convertToModelMessages(messages)

  const result = streamText({
    model: activeModel,
    system: systemPrompt,
    messages: coreMessages,
    maxOutputTokens: 1024,
    temperature: 0.7,
    onFinish: async ({ text }) => {
      await saveToDb(text, modelName)
    },
  })

  return result.toUIMessageStreamResponse({
    headers: {
      "x-model-used": modelName,
    },
  })
}
