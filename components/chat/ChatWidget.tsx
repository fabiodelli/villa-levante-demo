"use client"

import { useState, useEffect, useMemo, type FormEvent } from "react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport, type UIMessage } from "ai"
import { MessageCircle, X, Bot } from "lucide-react"
import { ChatMessages } from "./ChatMessages"
import { ChatInput } from "./ChatInput"
import { SuggestedChips } from "./SuggestedChips"
import { getOrCreateVisitorId } from "@/lib/utils"
import { cn } from "@/lib/utils"

const WELCOME_TEXT =
  "Buongiorno, sono Claudia, l'assistente virtuale di Villa Levante. Come posso aiutarla?"

const makeInitialMessages = (): UIMessage[] => [
  {
    id: "welcome",
    role: "assistant",
    parts: [{ type: "text", text: WELCOME_TEXT }],
    metadata: undefined,
  },
]

// Nuovo storage key per il formato v6 (parts-based), ignora cache v4
const STORAGE_KEY = "villa_levante_chat_v6"

interface ChatWidgetProps {
  isPlayground?: boolean
  defaultOpen?: boolean
}

export function ChatWidget({ isPlayground = false, defaultOpen = false }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  const [visitorId, setVisitorId] = useState("anonymous")
  const [conversationId] = useState<string | null>(null)
  const [showChips, setShowChips] = useState(true)
  const [input, setInput] = useState("")

  const transport = useMemo(
    () => new DefaultChatTransport({ api: "/api/chat" }),
    []
  )

  const { messages, sendMessage, status, setMessages } = useChat({
    transport,
    messages: makeInitialMessages(),
  })

  const isLoading = status === "submitted" || status === "streaming"

  // Inizializza visitorId e carica history da localStorage (solo client-side)
  useEffect(() => {
    setVisitorId(getOrCreateVisitorId())

    if (isPlayground) return
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored) as UIMessage[]
        if (Array.isArray(parsed) && parsed.length > 1) {
          setMessages(parsed)
          setShowChips(false)
        }
      }
    } catch {
      // Ignora errori localStorage
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Salva history in localStorage
  useEffect(() => {
    if (isPlayground) return
    if (messages.length > 1) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
      } catch {
        // Ignora errori localStorage
      }
    }
  }, [messages, isPlayground])

  // Nasconde chips se ci sono messaggi dell'utente
  useEffect(() => {
    const hasUserMessage = messages.some((m) => m.role === "user")
    if (hasUserMessage) setShowChips(false)
  }, [messages])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value)
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    const text = input
    setInput("")
    setShowChips(false)
    sendMessage(
      { text },
      { body: { visitor_id: visitorId, conversation_id: conversationId, is_playground: isPlayground } }
    )
  }

  const handleChipSelect = (chipText: string) => {
    setShowChips(false)
    sendMessage(
      { text: chipText },
      { body: { visitor_id: visitorId, conversation_id: conversationId, is_playground: isPlayground } }
    )
  }

  const resetConversation = () => {
    setMessages(makeInitialMessages())
    setShowChips(true)
    setInput("")
    if (!isPlayground) {
      try {
        localStorage.removeItem(STORAGE_KEY)
      } catch {}
    }
  }

  // Modalità playground: sempre visibile, senza bottone floating
  if (isPlayground) {
    return (
      <div className="flex flex-col h-full border border-border rounded-xl overflow-hidden bg-background shadow-lg">
        <div className="flex items-center justify-between px-4 py-3 bg-primary text-primary-foreground">
          <div className="flex items-center gap-2">
            <Bot className="w-4 h-4" />
            <span className="font-medium text-sm">Claudia</span>
            <span className="text-xs opacity-70 bg-white/20 px-2 py-0.5 rounded-full">AI</span>
          </div>
          <button
            onClick={resetConversation}
            className="text-xs opacity-80 hover:opacity-100 border border-white/30 px-3 py-1 rounded-full transition-opacity"
          >
            Reset
          </button>
        </div>

        <div className="flex-1 overflow-y-auto chat-scrollbar">
          <ChatMessages messages={messages} isLoading={isLoading} />
        </div>

        {showChips && <SuggestedChips onSelect={handleChipSelect} />}

        <ChatInput
          input={input}
          handleInputChange={handleInputChange}
          handleSubmit={handleSubmit}
          isLoading={isLoading}
        />
      </div>
    )
  }

  return (
    <>
      {/* Chat window — mobile: full-screen; sm+: floating 380×580 bottom-right */}
      <div
        className={cn(
          "fixed z-50 transition-all duration-300 ease-out",
          // Mobile: full-screen (100dvh handles browser chrome + keyboard)
          "inset-0 w-full h-[100dvh]",
          // sm+: floating bottom-right
          "sm:inset-auto sm:bottom-24 sm:right-6 sm:w-[380px] sm:h-[580px]",
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        )}
      >
        <div className="flex flex-col h-full overflow-hidden shadow-2xl border border-border bg-background sm:rounded-2xl">
          {/* Header */}
          <div
            className="flex items-center justify-between px-4 py-3 bg-primary text-primary-foreground flex-shrink-0"
            style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-sm">Claudia</span>
                  <span className="text-[10px] font-medium bg-white/20 px-1.5 py-0.5 rounded-full leading-none">
                    AI
                  </span>
                </div>
                <p className="text-[10px] opacity-70">Assistente di Villa Levante</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              aria-label="Chiudi chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto chat-scrollbar">
            <ChatMessages messages={messages} isLoading={isLoading} />
          </div>

          {/* Chips suggeriti */}
          {showChips && <SuggestedChips onSelect={handleChipSelect} />}

          {/* Input — padding safe-area per home indicator iOS */}
          <div
            className="flex-shrink-0"
            style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
          >
            <ChatInput
              input={input}
              handleInputChange={handleInputChange}
              handleSubmit={handleSubmit}
              isLoading={isLoading}
            />
          </div>

          {/* Footer trasparenza */}
          <p className="text-center text-[10px] text-muted-foreground px-3 py-1.5 border-t border-border bg-muted/30">
            Powered by AI · Le risposte possono contenere imprecisioni
          </p>
        </div>
      </div>

      {/* Bottone floating — nascosto su mobile quando la chat è aperta */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300",
          "bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105",
          isOpen ? "max-sm:hidden sm:rotate-90" : ""
        )}
        aria-label={isOpen ? "Chiudi chat" : "Apri chat con assistente"}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </>
  )
}
