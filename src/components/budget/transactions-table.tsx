import { PencilIcon, Trash2Icon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { formatDate, formatMoney } from "@/lib/format"
import type { Transaction } from "@/lib/schemas"

type Props = {
  transactions: Transaction[]
  onEdit: (transaction: Transaction) => void
  onDelete: (transaction: Transaction) => void
}

export function TransactionsTable({ transactions, onEdit, onDelete }: Props) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Date</TableHead>
          <TableHead>Title</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Type</TableHead>
          <TableHead className="text-right">Amount</TableHead>
          <TableHead className="w-24 text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.length === 0 ? (
          <TableRow>
            <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
              No transactions found.
            </TableCell>
          </TableRow>
        ) : (
          transactions.map((t) => (
            <TableRow key={t.id}>
              <TableCell className="whitespace-nowrap">{formatDate(t.date)}</TableCell>
              <TableCell>
                <div className="font-medium">{t.title}</div>
                {t.note && <div className="max-w-xs truncate text-xs text-muted-foreground">{t.note}</div>}
              </TableCell>
              <TableCell>
                <Badge variant="outline">{t.category}</Badge>
              </TableCell>
              <TableCell>
                <Badge variant={t.type === "income" ? "secondary" : "outline"} className="capitalize">
                  {t.type}
                </Badge>
              </TableCell>
              <TableCell
                className={`text-right font-medium tabular-nums ${
                  t.type === "income" ? "text-emerald-600" : "text-destructive"
                }`}
              >
                {t.type === "income" ? "+" : "-"}
                {formatMoney(t.amount)}
              </TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="icon" aria-label={`Edit ${t.title}`} onClick={() => onEdit(t)}>
                  <PencilIcon />
                </Button>
                <Button variant="ghost" size="icon" aria-label={`Delete ${t.title}`} onClick={() => onDelete(t)}>
                  <Trash2Icon className="text-destructive" />
                </Button>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}
