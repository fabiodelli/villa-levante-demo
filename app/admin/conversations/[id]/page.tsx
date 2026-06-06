import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Bot, User, AlertTriangle, Globe, Clock } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Conversation, Message } from "@/lib/supabase/types"

async function getConversation(id: string) {
  try {
    const supabase = await createClient()

    const { data: conv } = await supabase
      .from("conversations")
      .select("*")
      .eq("id", id)
      .single() as unknown as { data: Conversation | null }

    if (!conv) return null

    const { data: messages } = await supabase
      .from("messages")
      .select("*")
      .eq("conversation_id", id)
      .order("created_at", { ascending: true }) as unknown as { data: Message[] | null }

    return { conv, messages: messages ?? [] }
  } catch {
    return null
  }
}

export default async function ConversationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const data = await getConversation(id)

  if (!data) notFound()

  const { conv, messages } = data

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link href="/admin/conversations">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Conversazioni
          </Button>
        </Link>
      </div>

      <div className="grid xl:grid-cols-3 gap-6">
        {/* Messaggi */}
        <div className="xl:col-span-2">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Messaggi ({messages.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 chat-scrollbar">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex gap-3",
                      msg.role === "user" ? "flex-row-reverse" : "flex-row"
                    )}
                  >
                    <div
                      className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0",
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {msg.role === "user" ? (
                        <User className="w-3 h-3" />
                      ) : (
                        <Bot className="w-3 h-3" />
                      )}
                    </div>
                    <div
                      className={cn(
                        "max-w-[80%] rounded-xl px-3.5 py-2.5 text-sm",
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground rounded-tr-sm"
                          : "bg-muted rounded-tl-sm"
                      )}
                    >
                      <p className="leading-relaxed">{msg.content}</p>
                      <p
                        className={cn(
                          "text-[10px] mt-1",
                          msg.role === "user" ? "text-primary-foreground/60" : "text-muted-foreground"
                        )}
                      >
                        {new Date(msg.created_at).toLocaleTimeString("it-IT", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                        {msg.model_used && ` · ${msg.model_used}`}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Metadata */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Dettagli</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Stato</p>
                {conv.escalated ? (
                  <Badge variant="destructive">
                    <AlertTriangle className="w-3 h-3 mr-1" />
                    Escalata
                  </Badge>
                ) : (
                  <Badge variant="secondary">Completata</Badge>
                )}
              </div>

              {conv.visitor_language && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Lingua</p>
                  <div className="flex items-center gap-1.5 text-sm">
                    <Globe className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="capitalize">{conv.visitor_language}</span>
                  </div>
                </div>
              )}

              <div>
                <p className="text-xs text-muted-foreground mb-1">Visitor ID</p>
                <p className="text-xs font-mono text-foreground">{conv.visitor_id}</p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground mb-1">Inizio conversazione</p>
                <div className="flex items-center gap-1.5 text-sm">
                  <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                  <span>
                    {new Date(conv.created_at).toLocaleDateString("it-IT", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-xs text-muted-foreground mb-1">Messaggi totali</p>
                <p className="text-sm font-medium">{conv.message_count}</p>
              </div>

              {conv.summary && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Riassunto</p>
                  <p className="text-sm text-foreground leading-relaxed">{conv.summary}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
