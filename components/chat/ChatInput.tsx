"use client"

import { type FormEvent, useRef } from "react"
import { Send } from "lucide-react"
import { cn } from "@/lib/utils"

interface ChatInputProps {
  input: string
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void
  isLoading: boolean
}

export function ChatInput({ input, handleInputChange, handleSubmit, isLoading }: ChatInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    handleSubmit(e)
  }

  return (
    <form id="chat-form" onSubmit={onSubmit} className="flex items-center gap-2 px-3 py-3 border-t border-border bg-background">
      <input
        ref={inputRef}
        value={input}
        onChange={handleInputChange}
        placeholder="Scrivi un messaggio..."
        className="flex-1 text-sm bg-muted rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
        autoComplete="off"
        disabled={false} // Input sempre attivo
      />
      <button
        type="submit"
        disabled={!input.trim() || isLoading}
        className={cn(
          "w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-colors",
          input.trim() && !isLoading
            ? "bg-primary text-primary-foreground hover:bg-primary/90"
            : "bg-muted text-muted-foreground cursor-not-allowed"
        )}
      >
        <Send className="w-4 h-4" />
      </button>
    </form>
  )
}
