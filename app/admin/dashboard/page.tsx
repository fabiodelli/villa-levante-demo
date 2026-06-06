import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare, Users, Globe, AlertTriangle } from "lucide-react"
import { DashboardChart } from "@/components/admin/DashboardChart"

async function getStats() {
  try {
    const supabase = await createClient()

    // Totale conversazioni
    const { count: totalConversations } = await supabase
      .from("conversations")
      .select("*", { count: "exact", head: true })
      .eq("is_playground", false)

    // Totale messaggi
    const { count: totalMessages } = await supabase
      .from("messages")
      .select("*", { count: "exact", head: true })

    // Conversazioni escalate
    const { count: escalated } = await supabase
      .from("conversations")
      .select("*", { count: "exact", head: true })
      .eq("escalated", true)
      .eq("is_playground", false)

    // Distribuzione lingue
    const { data: langData } = await supabase
      .from("conversations")
      .select("visitor_language")
      .eq("is_playground", false)
      .not("visitor_language", "is", null)

    const langMap: Record<string, number> = {}
    langData?.forEach(({ visitor_language }) => {
      if (visitor_language) {
        langMap[visitor_language] = (langMap[visitor_language] || 0) + 1
      }
    })

    // Conversazioni per giorno (ultimi 30 giorni)
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const { data: dailyData } = await supabase
      .from("conversations")
      .select("created_at")
      .eq("is_playground", false)
      .gte("created_at", thirtyDaysAgo.toISOString())

    return {
      totalConversations: totalConversations ?? 0,
      totalMessages: totalMessages ?? 0,
      escalated: escalated ?? 0,
      languages: langMap,
      dailyData: dailyData ?? [],
    }
  } catch {
    return {
      totalConversations: 0,
      totalMessages: 0,
      escalated: 0,
      languages: {},
      dailyData: [],
    }
  }
}

export default async function DashboardPage() {
  const stats = await getStats()

  const escalationRate =
    stats.totalConversations > 0
      ? Math.round((stats.escalated / stats.totalConversations) * 100)
      : 0

  // Formatta distribuzione lingue
  const totalLang = Object.values(stats.languages).reduce((a, b) => a + b, 0)
  const langDisplay =
    totalLang > 0
      ? Object.entries(stats.languages)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 3)
          .map(([lang, count]) => `${lang}: ${Math.round((count / totalLang) * 100)}%`)
          .join(", ")
      : "Nessun dato"

  // Prepara dati per il grafico
  const chartData = buildChartData(stats.dailyData)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-brand-navy">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Panoramica delle conversazioni</p>
      </div>

      {/* Statistiche */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        <StatCard
          title="Conversazioni totali"
          value={stats.totalConversations.toString()}
          icon={Users}
          description="Conversazioni pubbliche"
        />
        <StatCard
          title="Messaggi scambiati"
          value={stats.totalMessages.toString()}
          icon={MessageSquare}
          description="Totale user + assistant"
        />
        <StatCard
          title="Lingue rilevate"
          value={Object.keys(stats.languages).length.toString()}
          icon={Globe}
          description={langDisplay}
        />
        <StatCard
          title="Escalation"
          value={stats.escalated.toString()}
          icon={AlertTriangle}
          description={`${escalationRate}% delle conversazioni`}
          warning={escalationRate > 20}
        />
      </div>

      {/* Grafico */}
      <div className="grid xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Conversazioni — ultimi 30 giorni</CardTitle>
            </CardHeader>
            <CardContent>
              <DashboardChart data={chartData} />
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Distribuzione lingue</CardTitle>
            </CardHeader>
            <CardContent>
              {totalLang > 0 ? (
                <div className="space-y-3">
                  {Object.entries(stats.languages)
                    .sort((a, b) => b[1] - a[1])
                    .map(([lang, count]) => (
                      <div key={lang}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="capitalize text-foreground">{lang}</span>
                          <span className="text-muted-foreground">
                            {Math.round((count / totalLang) * 100)}%
                          </span>
                        </div>
                        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${(count / totalLang) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-sm text-center py-8">
                  Nessuna conversazione ancora
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function StatCard({
  title,
  value,
  icon: Icon,
  description,
  warning = false,
}: {
  title: string
  value: string
  icon: React.ElementType
  description?: string
  warning?: boolean
}) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p
              className={`text-3xl font-semibold mt-1 tabular-nums ${warning ? "text-destructive" : "text-brand-navy"}`}
            >
              {value}
            </p>
            {description && (
              <p className="text-xs text-muted-foreground mt-1.5">{description}</p>
            )}
          </div>
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center ${warning ? "bg-destructive/10" : "bg-muted"}`}
          >
            <Icon className={`w-5 h-5 ${warning ? "text-destructive" : "text-muted-foreground"}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function buildChartData(dailyData: { created_at: string }[]) {
  const map: Record<string, number> = {}
  const now = new Date()

  // Inizializza tutti i 30 giorni a 0
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    const key = d.toISOString().split("T")[0]
    map[key] = 0
  }

  dailyData.forEach(({ created_at }) => {
    const key = created_at.split("T")[0]
    if (key in map) map[key]++
  })

  return Object.entries(map).map(([date, count]) => ({
    date: new Date(date).toLocaleDateString("it-IT", { day: "2-digit", month: "2-digit" }),
    conversazioni: count,
  }))
}
