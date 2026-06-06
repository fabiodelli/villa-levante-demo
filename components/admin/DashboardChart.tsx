"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface ChartDataPoint {
  date: string
  conversazioni: number
}

interface DashboardChartProps {
  data: ChartDataPoint[]
}

export function DashboardChart({ data }: DashboardChartProps) {
  if (data.every((d) => d.conversazioni === 0)) {
    return (
      <div className="flex items-center justify-center h-48 text-muted-foreground text-sm">
        Nessuna conversazione negli ultimi 30 giorni
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="colorConv" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(207, 52%, 21%)" stopOpacity={0.15} />
            <stop offset="95%" stopColor="hsl(207, 52%, 21%)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 15%, 88%)" />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 11, fill: "hsl(0, 0%, 42%)" }}
          tickLine={false}
          axisLine={false}
          interval={6}
        />
        <YAxis
          tick={{ fontSize: 11, fill: "hsl(0, 0%, 42%)" }}
          tickLine={false}
          axisLine={false}
          allowDecimals={false}
        />
        <Tooltip
          contentStyle={{
            background: "white",
            border: "1px solid hsl(40, 15%, 88%)",
            borderRadius: "8px",
            fontSize: "12px",
          }}
          labelStyle={{ color: "hsl(0, 0%, 10%)", fontWeight: 500 }}
        />
        <Area
          type="monotone"
          dataKey="conversazioni"
          stroke="hsl(207, 52%, 21%)"
          strokeWidth={2}
          fill="url(#colorConv)"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
