"use client"

import { useEffect, useRef } from "react"
import type { UIMessage } from "@ai-sdk/react"
import { cn } from "@/lib/utils"
import { Bot, User } from "lucide-react"

interface ChatMessagesProps {
  messages: UIMessage[]
  isLoading: boolean
}

export function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  // Scroll automatico all'ultimo messaggio
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isLoading])

  return (
    <div className="flex flex-col gap-4 p-4 chat-scrollbar">
      {messages.map((message) => (
        <div
          key={message.id}
          className={cn(
            "flex gap-2 animate-fade-in",
            message.role === "user" ? "flex-row-reverse" : "flex-row"
          )}
        >
          {/* Avatar */}
          <div
            className={cn(
              "flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs",
              message.role === "user"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground"
            )}
          >
            {message.role === "user" ? (
              <User className="w-3.5 h-3.5" />
            ) : (
              <Bot className="w-3.5 h-3.5" />
            )}
          </div>

          {/* Bolla messaggio */}
          <div
            className={cn(
              "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
              message.role === "user"
                ? "bg-primary text-primary-foreground rounded-tr-sm"
                : "bg-card border border-border text-foreground rounded-tl-sm"
            )}
          >
            {message.parts
              .filter((p) => p.type === "text")
              .map((p) => ("text" in p ? (p as { type: "text"; text: string }).text : ""))
              .join("")}
          </div>
        </div>
      ))}

      {/* Indicatore typing durante streaming */}
      {isLoading && (
        <div className="flex gap-2 animate-fade-in">
          <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center bg-secondary text-secondary-foreground">
            <Bot className="w-3.5 h-3.5" />
          </div>
          <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-3.5 py-3 flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]" />
            <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s]" />
            <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" />
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  )
}
