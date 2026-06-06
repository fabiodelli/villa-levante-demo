import { streamText } from "ai"
import { NextRequest } from "next/server"
import { primaryModel, fallbackModel, MODEL_NAMES } from "@/lib/ai/providers"
import { generateSystemPrompt } from "@/lib/ai/system-prompt"
import { defaultHotelConfig } from "@/lib/hotel/config"
import type { HotelConfig } from "@/lib/hotel/types"

export const runtime = "edge"
export const maxDuration = 30

export async function POST(request: NextRequest) {
  const { messages, conversation_id, visitor_id, is_playground } = await request.json()

  // Carica configurazione hotel (Supabase o default)
  let hotelConfig: HotelConfig = defaultHotelConfig

  try {
    // Importazione lazy per non caricare Supabase sull'edge se non necessario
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
    // Fallback silenzioso alla config di default
    console.warn("Supabase non disponibile, uso config default:", error)
  }

  const systemPrompt = generateSystemPrompt(hotelConfig)

  // Funzione helper per il salvataggio asincrono nel DB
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

      // Crea o aggiorna la conversazione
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

      // Salva il messaggio user (l'ultimo della history)
      const lastUserMessage = [...messages].reverse().find((m: { role: string }) => m.role === "user")
      if (lastUserMessage) {
        await supabase.from("messages").insert({
          conversation_id: convId,
          role: "user",
          content: lastUserMessage.content,
          model_used: modelUsed,
        })
      }

      // Salva il messaggio assistant
      await supabase.from("messages").insert({
        conversation_id: convId,
        role: "assistant",
        content: assistantContent,
        model_used: modelUsed,
      })

      // Aggiorna contatore messaggi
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

  // Tenta con Claude Haiku (primario)
  try {
    const result = streamText({
      model: primaryModel,
      system: systemPrompt,
      messages,
      maxTokens: 1024,
      temperature: 0.7,
      onFinish: async ({ text }) => {
        await saveToDb(text, MODEL_NAMES.primary)
      },
    })

    return result.toDataStreamResponse({
      headers: {
        "x-model-used": MODEL_NAMES.primary,
      },
    })
  } catch (primaryError) {
    console.warn("Provider primario fallito, uso fallback:", primaryError)

    // Fallback su GPT-4o-mini
    const result = streamText({
      model: fallbackModel,
      system: systemPrompt,
      messages,
      maxTokens: 1024,
      temperature: 0.7,
      onFinish: async ({ text }) => {
        await saveToDb(text, MODEL_NAMES.fallback)
      },
    })

    return result.toDataStreamResponse({
      headers: {
        "x-model-used": MODEL_NAMES.fallback,
      },
    })
  }
}
