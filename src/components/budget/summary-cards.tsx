import { TrendingDownIcon, TrendingUpIcon, WalletIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatMoney } from "@/lib/format"
import type { Transaction } from "@/lib/schemas"

export function SummaryCards({ transactions }: { transactions: Transaction[] }) {
  let income = 0
  let expenses = 0
  for (const t of transactions) {
    if (t.type === "income") income += t.amount
    else expenses += t.amount
  }
  const balance = income - expenses

  const items = [
    { label: "Balance", value: balance, icon: WalletIcon, className: balance < 0 ? "text-destructive" : "" },
    { label: "Income", value: income, icon: TrendingUpIcon, className: "text-emerald-600" },
    { label: "Expenses", value: expenses, icon: TrendingDownIcon, className: "text-destructive" },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {items.map(({ label, value, icon: Icon, className }) => (
        <Card key={label} className="gap-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
            <Icon className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className={`text-2xl font-bold tabular-nums ${className}`}>{formatMoney(value)}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
