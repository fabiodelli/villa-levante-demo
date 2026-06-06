import { createClient } from "@/lib/supabase/server"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare, Globe, AlertTriangle, ChevronRight } from "lucide-react"
import { truncate } from "@/lib/utils"

async function getConversations() {
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from("conversations")
      .select("*")
      .eq("is_playground", false)
      .order("updated_at", { ascending: false })
      .limit(50)
    return data ?? []
  } catch {
    return []
  }
}

export default async function ConversationsPage() {
  const conversations = await getConversations()

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-brand-navy">Conversazioni</h1>
        <p className="text-muted-foreground text-sm mt-1">
          {conversations.length} conversazione{conversations.length !== 1 ? "i" : ""} totali
        </p>
      </div>

      <Card>
        <CardHeader className="pb-0">
          <CardTitle className="text-base">Tutte le conversazioni</CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          {conversations.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <MessageSquare className="w-8 h-8 mx-auto mb-3 opacity-40" />
              <p className="text-sm">Nessuna conversazione ancora</p>
              <p className="text-xs mt-1">Le conversazioni appariranno qui quando gli utenti interagiranno con Claudia</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {conversations.map((conv) => (
                <Link
                  key={conv.id}
                  href={`/admin/conversations/${conv.id}`}
                  className="flex items-center gap-4 py-4 hover:bg-muted/30 -mx-2 px-2 rounded-lg transition-colors group"
                >
                  {/* Data */}
                  <div className="text-xs text-muted-foreground w-24 flex-shrink-0">
                    {new Date(conv.created_at).toLocaleDateString("it-IT", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "2-digit",
                    })}
                    <br />
                    <span className="text-[10px]">
                      {new Date(conv.created_at).toLocaleTimeString("it-IT", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>

                  {/* Visitor ID */}
                  <div className="w-28 flex-shrink-0">
                    <p className="text-xs font-mono text-muted-foreground">
                      {truncate(conv.visitor_id, 12)}
                    </p>
                  </div>

                  {/* Lingua */}
                  <div className="w-20 flex-shrink-0">
                    {conv.visitor_language ? (
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Globe className="w-3 h-3" />
                        <span className="capitalize">{conv.visitor_language}</span>
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground/50">—</span>
                    )}
                  </div>

                  {/* Messaggi */}
                  <div className="w-16 flex-shrink-0">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MessageSquare className="w-3 h-3" />
                      {conv.message_count}
                    </div>
                  </div>

                  {/* Stato */}
                  <div className="w-24 flex-shrink-0">
                    {conv.escalated ? (
                      <Badge variant="destructive" className="text-[10px]">
                        <AlertTriangle className="w-3 h-3 mr-1" />
                        Escalata
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="text-[10px]">
                        Completata
                      </Badge>
                    )}
                  </div>

                  {/* Summary */}
                  <div className="flex-1 min-w-0">
                    {conv.summary ? (
                      <p className="text-xs text-muted-foreground truncate">{conv.summary}</p>
                    ) : (
                      <p className="text-xs text-muted-foreground/40 italic">Nessun riassunto</p>
                    )}
                  </div>

                  <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
