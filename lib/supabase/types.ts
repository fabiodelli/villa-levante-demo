export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  public: {
    Tables: {
      conversations: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          visitor_id: string
          visitor_language: string | null
          message_count: number
          escalated: boolean
          escalation_reason: string | null
          summary: string | null
          is_playground: boolean
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          visitor_id: string
          visitor_language?: string | null
          message_count?: number
          escalated?: boolean
          escalation_reason?: string | null
          summary?: string | null
          is_playground?: boolean
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          visitor_id?: string
          visitor_language?: string | null
          message_count?: number
          escalated?: boolean
          escalation_reason?: string | null
          summary?: string | null
          is_playground?: boolean
        }
      }
      messages: {
        Row: {
          id: string
          conversation_id: string
          created_at: string
          role: "user" | "assistant"
          content: string
          tokens_used: number | null
          model_used: string | null
        }
        Insert: {
          id?: string
          conversation_id: string
          created_at?: string
          role: "user" | "assistant"
          content: string
          tokens_used?: number | null
          model_used?: string | null
        }
        Update: {
          id?: string
          conversation_id?: string
          created_at?: string
          role?: "user" | "assistant"
          content?: string
          tokens_used?: number | null
          model_used?: string | null
        }
      }
      hotel_config: {
        Row: {
          id: string
          updated_at: string
          name: string
          description: string
          rooms: Json
          services: Json
          rules: Json
          seasons: Json
          contact: Json
          system_prompt_template: string | null
          assistant_name: string
          assistant_tone: string
        }
        Insert: {
          id?: string
          updated_at?: string
          name: string
          description: string
          rooms: Json
          services: Json
          rules: Json
          seasons: Json
          contact: Json
          system_prompt_template?: string | null
          assistant_name?: string
          assistant_tone?: string
        }
        Update: {
          id?: string
          updated_at?: string
          name?: string
          description?: string
          rooms?: Json
          services?: Json
          rules?: Json
          seasons?: Json
          contact?: Json
          system_prompt_template?: string | null
          assistant_name?: string
          assistant_tone?: string
        }
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}

// Tipi derivati per uso applicativo
export type Conversation = Database["public"]["Tables"]["conversations"]["Row"]
export type ConversationInsert = Database["public"]["Tables"]["conversations"]["Insert"]
export type Message = Database["public"]["Tables"]["messages"]["Row"]
export type MessageInsert = Database["public"]["Tables"]["messages"]["Insert"]
export type HotelConfigRow = Database["public"]["Tables"]["hotel_config"]["Row"]
