import { ChatWidget } from "@/components/chat/ChatWidget"
import { Badge } from "@/components/ui/badge"
import { FlaskConical } from "lucide-react"

export default function PlaygroundPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl font-semibold text-brand-navy">Playground</h1>
            <Badge variant="secondary" className="text-xs">
              <FlaskConical className="w-3 h-3 mr-1" />
              Test
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">
            Testa l&apos;assistente AI con la configurazione corrente. Le conversazioni qui non vengono
            salvate nelle statistiche.
          </p>
        </div>
      </div>

      {/* Banner test */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-6 flex items-center gap-2">
        <FlaskConical className="w-4 h-4 text-amber-600 flex-shrink-0" />
        <p className="text-sm text-amber-800">
          <strong>Modalità test</strong> — Le conversazioni effettuate qui non vengono salvate
          nelle statistiche né conteggiate nella dashboard.
        </p>
      </div>

      {/* Chat widget in modalità playground */}
      <div className="max-w-lg h-[600px]">
        <ChatWidget isPlayground={true} defaultOpen={true} />
      </div>
    </div>
  )
}
