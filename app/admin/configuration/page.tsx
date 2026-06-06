"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { defaultHotelConfig } from "@/lib/hotel/config"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { generateSystemPrompt } from "@/lib/ai/system-prompt"
import type { HotelConfig } from "@/lib/hotel/types"
import type { HotelConfigRow } from "@/lib/supabase/types"
import { Save, CheckCircle, Loader2 } from "lucide-react"

export default function ConfigurationPage() {
  const [config, setConfig] = useState<HotelConfig>(defaultHotelConfig)
  const [isSaving, setIsSaving] = useState(false)
  const [savedAt, setSavedAt] = useState<Date | null>(null)
  const [configId, setConfigId] = useState<string | null>(null)

  // Carica configurazione da Supabase
  useEffect(() => {
    const loadConfig = async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from("hotel_config")
        .select("*")
        .order("updated_at", { ascending: false })
        .limit(1)
        .maybeSingle() as unknown as { data: HotelConfigRow | null }

      if (data) {
        setConfigId(data.id)
        setConfig({
          ...defaultHotelConfig,
          name: data.name,
          description: data.description,
          rooms: data.rooms as HotelConfig["rooms"],
          services: data.services as HotelConfig["services"],
          rules: data.rules as HotelConfig["rules"],
          seasons: data.seasons as HotelConfig["seasons"],
          contact: data.contact as HotelConfig["contact"],
          assistant: {
            ...defaultHotelConfig.assistant,
            name: data.assistant_name,
            tone: data.assistant_tone,
          },
        })
      }
    }
    loadConfig()
  }, [])

  const handleSave = async () => {
    setIsSaving(true)
    const supabase = createClient()

    // Cast esplicito a Json per compatibilità con i tipi Supabase
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const payload: Record<string, any> = {
      name: config.name,
      description: config.description,
      rooms: config.rooms,
      services: config.services,
      rules: config.rules,
      seasons: config.seasons,
      contact: config.contact,
      assistant_name: config.assistant.name,
      assistant_tone: config.assistant.tone,
      updated_at: new Date().toISOString(),
    }

    if (configId) {
      await supabase.from("hotel_config").update(payload).eq("id", configId)
    } else {
      const { data } = await supabase.from("hotel_config").insert(payload).select().single() as unknown as { data: HotelConfigRow | null }
      if (data) setConfigId(data.id)
    }

    setSavedAt(new Date())
    setIsSaving(false)
  }

  const generatedPrompt = generateSystemPrompt(config)

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-brand-navy">Configurazione</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Modifica le informazioni dell&apos;hotel e dell&apos;assistente AI
          </p>
        </div>

        <div className="flex items-center gap-3">
          {savedAt && (
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5 text-green-500" />
              Salvato alle {savedAt.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" })}
            </span>
          )}
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Save className="w-4 h-4 mr-2" />
            )}
            Salva tutto
          </Button>
        </div>
      </div>

      <Tabs defaultValue="general">
        <TabsList className="mb-6">
          <TabsTrigger value="general">Generale</TabsTrigger>
          <TabsTrigger value="rooms">Camere</TabsTrigger>
          <TabsTrigger value="services">Servizi</TabsTrigger>
          <TabsTrigger value="rules">Regole</TabsTrigger>
          <TabsTrigger value="prompt">System Prompt</TabsTrigger>
        </TabsList>

        {/* Tab 1 — Generale */}
        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>Informazioni generali</CardTitle>
              <CardDescription>Dati principali dell&apos;hotel e dell&apos;assistente</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <Label>Nome hotel</Label>
                  <Input
                    value={config.name}
                    onChange={(e) => setConfig({ ...config, name: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Location</Label>
                  <Input
                    value={config.location}
                    onChange={(e) => setConfig({ ...config, location: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Descrizione</Label>
                <Textarea
                  rows={4}
                  value={config.description}
                  onChange={(e) => setConfig({ ...config, description: e.target.value })}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <Label>Nome assistente AI</Label>
                  <Input
                    value={config.assistant.name}
                    onChange={(e) =>
                      setConfig({ ...config, assistant: { ...config.assistant, name: e.target.value } })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Tono di voce</Label>
                  <Input
                    value={config.assistant.tone}
                    onChange={(e) =>
                      setConfig({ ...config, assistant: { ...config.assistant, tone: e.target.value } })
                    }
                    placeholder="es. raffinato, calmo, ospitale"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-5">
                <div className="space-y-1.5">
                  <Label>Email contatto</Label>
                  <Input
                    type="email"
                    value={config.contact.email}
                    onChange={(e) =>
                      setConfig({ ...config, contact: { ...config.contact, email: e.target.value } })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Telefono</Label>
                  <Input
                    value={config.contact.phone}
                    onChange={(e) =>
                      setConfig({ ...config, contact: { ...config.contact, phone: e.target.value } })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Indirizzo</Label>
                  <Input
                    value={config.contact.address}
                    onChange={(e) =>
                      setConfig({ ...config, contact: { ...config.contact, address: e.target.value } })
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 2 — Camere */}
        <TabsContent value="rooms">
          <Card>
            <CardHeader>
              <CardTitle>Tipologie camere</CardTitle>
              <CardDescription>{config.rooms.length} camere configurate</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {config.rooms.map((room, i) => (
                <div key={room.id} className="border border-border rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-sm">{room.name}</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-xs">Nome</Label>
                      <Input
                        value={room.name}
                        onChange={(e) => {
                          const rooms = [...config.rooms]
                          rooms[i] = { ...rooms[i], name: e.target.value }
                          setConfig({ ...config, rooms })
                        }}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Vista</Label>
                      <Input
                        value={room.view}
                        onChange={(e) => {
                          const rooms = [...config.rooms]
                          rooms[i] = { ...rooms[i], view: e.target.value }
                          setConfig({ ...config, rooms })
                        }}
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Descrizione</Label>
                    <Textarea
                      rows={2}
                      value={room.description}
                      onChange={(e) => {
                        const rooms = [...config.rooms]
                        rooms[i] = { ...rooms[i], description: e.target.value }
                        setConfig({ ...config, rooms })
                      }}
                    />
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    <div className="space-y-1.5">
                      <Label className="text-xs">Mq</Label>
                      <Input
                        type="number"
                        value={room.size_sqm}
                        onChange={(e) => {
                          const rooms = [...config.rooms]
                          rooms[i] = { ...rooms[i], size_sqm: parseInt(e.target.value) }
                          setConfig({ ...config, rooms })
                        }}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Bassa (€)</Label>
                      <Input
                        type="number"
                        value={room.price_low_season}
                        onChange={(e) => {
                          const rooms = [...config.rooms]
                          rooms[i] = { ...rooms[i], price_low_season: parseInt(e.target.value) }
                          setConfig({ ...config, rooms })
                        }}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Media (€)</Label>
                      <Input
                        type="number"
                        value={room.price_mid_season}
                        onChange={(e) => {
                          const rooms = [...config.rooms]
                          rooms[i] = { ...rooms[i], price_mid_season: parseInt(e.target.value) }
                          setConfig({ ...config, rooms })
                        }}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Alta (€)</Label>
                      <Input
                        type="number"
                        value={room.price_high_season}
                        onChange={(e) => {
                          const rooms = [...config.rooms]
                          rooms[i] = { ...rooms[i], price_high_season: parseInt(e.target.value) }
                          setConfig({ ...config, rooms })
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 3 — Servizi */}
        <TabsContent value="services">
          <div className="space-y-6">
            {/* Servizi inclusi */}
            <Card>
              <CardHeader>
                <CardTitle>Servizi inclusi</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {config.services.filter((s) => s.category === "included").map((service) => (
                  <div key={service.id} className="flex gap-3 items-center border border-border rounded-lg p-3">
                    <div className="flex-1">
                      <Input
                        value={service.name}
                        className="h-8 text-sm border-0 p-0 shadow-none focus-visible:ring-0"
                        onChange={(e) => {
                          const services = [...config.services]
                          const idx = services.findIndex((s) => s.id === service.id)
                          services[idx] = { ...services[idx], name: e.target.value }
                          setConfig({ ...config, services })
                        }}
                      />
                    </div>
                    <Input
                      placeholder="Descrizione"
                      value={service.description ?? ""}
                      className="h-8 text-sm flex-1 text-muted-foreground"
                      onChange={(e) => {
                        const services = [...config.services]
                        const idx = services.findIndex((s) => s.id === service.id)
                        services[idx] = { ...services[idx], description: e.target.value }
                        setConfig({ ...config, services })
                      }}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Servizi a pagamento */}
            <Card>
              <CardHeader>
                <CardTitle>Servizi a pagamento</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {config.services.filter((s) => s.category === "paid").map((service) => (
                  <div key={service.id} className="flex gap-3 items-center border border-border rounded-lg p-3">
                    <div className="flex-1">
                      <Input
                        value={service.name}
                        className="h-8 text-sm border-0 p-0 shadow-none focus-visible:ring-0"
                        onChange={(e) => {
                          const services = [...config.services]
                          const idx = services.findIndex((s) => s.id === service.id)
                          services[idx] = { ...services[idx], name: e.target.value }
                          setConfig({ ...config, services })
                        }}
                      />
                    </div>
                    <div className="w-24">
                      <Input
                        type="number"
                        placeholder="Prezzo €"
                        value={service.price ?? ""}
                        className="h-8 text-sm"
                        onChange={(e) => {
                          const services = [...config.services]
                          const idx = services.findIndex((s) => s.id === service.id)
                          services[idx] = { ...services[idx], price: parseInt(e.target.value) }
                          setConfig({ ...config, services })
                        }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tab 4 — Regole */}
        <TabsContent value="rules">
          <Card>
            <CardHeader>
              <CardTitle>Regole pratiche</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <Label>Check-in (dalle)</Label>
                  <Input
                    type="time"
                    value={config.rules.check_in_from}
                    onChange={(e) =>
                      setConfig({ ...config, rules: { ...config.rules, check_in_from: e.target.value } })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Check-out (entro le)</Label>
                  <Input
                    type="time"
                    value={config.rules.check_out_by}
                    onChange={(e) =>
                      setConfig({ ...config, rules: { ...config.rules, check_out_by: e.target.value } })
                    }
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Politica bambini</Label>
                <Input
                  value={config.rules.children_policy}
                  onChange={(e) =>
                    setConfig({ ...config, rules: { ...config.rules, children_policy: e.target.value } })
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>Politica cancellazione</Label>
                <Input
                  value={config.rules.cancellation_policy}
                  onChange={(e) =>
                    setConfig({ ...config, rules: { ...config.rules, cancellation_policy: e.target.value } })
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>Politica pagamento</Label>
                <Input
                  value={config.rules.payment_policy}
                  onChange={(e) =>
                    setConfig({ ...config, rules: { ...config.rules, payment_policy: e.target.value } })
                  }
                />
              </div>
              {config.rules.pets_note && (
                <div className="space-y-1.5">
                  <Label>Note animali</Label>
                  <Input
                    value={config.rules.pets_note}
                    onChange={(e) =>
                      setConfig({ ...config, rules: { ...config.rules, pets_note: e.target.value } })
                    }
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 5 — System Prompt */}
        <TabsContent value="prompt">
          <Card>
            <CardHeader>
              <CardTitle>System Prompt generato</CardTitle>
              <CardDescription>
                Questo è il prompt inviato al modello AI ad ogni conversazione.
                Viene rigenerato automaticamente dalle configurazioni sopra.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="bg-muted rounded-lg p-4 text-xs font-mono leading-relaxed whitespace-pre-wrap overflow-auto max-h-96 text-foreground/80">
                {generatedPrompt}
              </pre>
              <p className="text-xs text-muted-foreground mt-3">
                ~{Math.ceil(generatedPrompt.length / 4)} token stimati · Modifica le tab
                precedenti per aggiornarlo
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
