"use client"

import { useMemo } from "react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts"
import {
  ArrowDownRight,
  ArrowUpRight,
  TrendingUp,
  Wallet,
  CreditCard,
} from "lucide-react"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const monthlyData = [
  { month: "Led", prijmy: 980000, vydaje: 720000 },
  { month: "Úno", prijmy: 1050000, vydaje: 760000 },
  { month: "Bře", prijmy: 1120000, vydaje: 690000 },
  { month: "Dub", prijmy: 1080000, vydaje: 810000 },
  { month: "Kvě", prijmy: 1190000, vydaje: 780000 },
  { month: "Čer", prijmy: 1250000, vydaje: 840000 },
]

const transactions = [
  {
    date: "21. 6. 2026",
    desc: "Platba od klienta — Webová aplikace",
    amount: 185000,
    type: "in" as const,
    status: "Dokončeno",
  },
  {
    date: "18. 6. 2026",
    desc: "Cloudová infrastruktura (Vercel)",
    amount: -12400,
    type: "out" as const,
    status: "Dokončeno",
  },
  {
    date: "15. 6. 2026",
    desc: "Konzultace — AI integrace",
    amount: 96000,
    type: "in" as const,
    status: "Zpracovává se",
  },
  {
    date: "12. 6. 2026",
    desc: "Předplatné nástrojů a licence",
    amount: -8900,
    type: "out" as const,
    status: "Dokončeno",
  },
  {
    date: "9. 6. 2026",
    desc: "Platba od klienta — Kanban systém",
    amount: 142000,
    type: "in" as const,
    status: "Zpracovává se",
  },
]

const currency = (value: number) =>
  new Intl.NumberFormat("cs-CZ", {
    style: "currency",
    currency: "CZK",
    maximumFractionDigits: 0,
  }).format(value)

const chartConfig = {
  prijmy: {
    label: "Příjmy",
    color: "var(--neon)",
  },
  vydaje: {
    label: "Výdaje",
    color: "var(--muted-foreground)",
  },
}

export function FinanceDashboard() {
  const totals = useMemo(() => {
    const prijmy = 1250000
    const vydaje = 840000
    return { prijmy, vydaje, zisk: prijmy - vydaje }
  }, [])

  const kpis = [
    {
      label: "Celkové Příjmy",
      value: totals.prijmy,
      change: "+12% od minulého měsíce",
      up: true,
      icon: Wallet,
      accent: true,
    },
    {
      label: "Celkové Výdaje",
      value: totals.vydaje,
      change: "+4% od minulého měsíce",
      up: false,
      icon: CreditCard,
      accent: false,
    },
    {
      label: "Čistý Zisk",
      value: totals.zisk,
      change: "+18% od minulého měsíce",
      up: true,
      icon: TrendingUp,
      accent: true,
    },
  ]

  return (
    <section
      id="dashboard"
      className="mx-auto max-w-6xl px-4 py-20 sm:py-28"
    >
      <div className="mb-12 text-center">
        <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          Ukázka: Finanční Analytický Dashboard
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground leading-relaxed">
          Interaktivní přehled firemních financí s vizualizací dat v reálném
          čase.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {kpis.map((kpi) => {
          const Icon = kpi.icon
          return (
            <div
              key={kpi.label}
              className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-neon/40"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">
                  {kpi.label}
                </span>
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                    kpi.accent
                      ? "bg-neon/10 text-neon"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
              </div>
              <div className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                {currency(kpi.value)}
              </div>
              <div
                className={`mt-2 flex items-center gap-1 text-sm font-medium ${
                  kpi.up ? "text-neon" : "text-muted-foreground"
                }`}
              >
                {kpi.up ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : (
                  <ArrowDownRight className="h-4 w-4" />
                )}
                {kpi.change}
              </div>
            </div>
          )
        })}
      </div>

      {/* Chart */}
      <div className="mt-6 rounded-2xl border border-border bg-card p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold">Přehled za posledních 6 měsíců</h3>
          <p className="text-sm text-muted-foreground">
            Porovnání příjmů a výdajů (v Kč)
          </p>
        </div>
        <ChartContainer config={chartConfig} className="h-[320px] w-full">
          <BarChart data={monthlyData} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              stroke="var(--muted-foreground)"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={48}
              stroke="var(--muted-foreground)"
              tickFormatter={(v) => `${(v as number) / 1000}k`}
            />
            <ChartTooltip
              cursor={{ fill: "var(--secondary)", opacity: 0.4 }}
              content={
                <ChartTooltipContent
                  formatter={(value, name) => (
                    <div className="flex w-full items-center justify-between gap-3">
                      <span className="text-muted-foreground">
                        {chartConfig[name as keyof typeof chartConfig]?.label}
                      </span>
                      <span className="font-mono font-medium tabular-nums">
                        {currency(value as number)}
                      </span>
                    </div>
                  )}
                />
              }
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="prijmy" fill="var(--color-prijmy)" radius={[6, 6, 0, 0]} />
            <Bar dataKey="vydaje" fill="var(--color-vydaje)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </div>

      {/* Transactions Table */}
      <div className="mt-6 rounded-2xl border border-border bg-card p-6">
        <div className="mb-4">
          <h3 className="text-lg font-semibold">Nedávné transakce</h3>
          <p className="text-sm text-muted-foreground">
            Posledních 5 pohybů na účtu
          </p>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground">Datum</TableHead>
                <TableHead className="text-muted-foreground">Popis</TableHead>
                <TableHead className="text-right text-muted-foreground">
                  Částka
                </TableHead>
                <TableHead className="text-right text-muted-foreground">
                  Status
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((tx, i) => (
                <TableRow
                  key={i}
                  className="border-border transition-colors hover:bg-secondary/50"
                >
                  <TableCell className="whitespace-nowrap font-mono text-sm text-muted-foreground">
                    {tx.date}
                  </TableCell>
                  <TableCell className="font-medium">{tx.desc}</TableCell>
                  <TableCell
                    className={`whitespace-nowrap text-right font-mono font-medium tabular-nums ${
                      tx.type === "in" ? "text-neon" : "text-foreground"
                    }`}
                  >
                    {tx.type === "in" ? "+" : ""}
                    {currency(tx.amount)}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant="outline"
                      className={
                        tx.status === "Dokončeno"
                          ? "border-neon/30 bg-neon/10 text-neon"
                          : "border-border bg-secondary text-muted-foreground"
                      }
                    >
                      {tx.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  )
}
