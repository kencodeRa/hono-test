import "./index.css"
import { useMemo, useState } from "react"
import { PlusIcon, SearchIcon } from "lucide-react"
import { toast } from "sonner"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SummaryCards } from "@/components/budget/summary-cards"
import { TransactionFormDialog } from "@/components/budget/transaction-form-dialog"
import { TransactionsTable } from "@/components/budget/transactions-table"
import type { Transaction, TransactionInput, TransactionType } from "@/lib/schemas"

const sampleTransactions: Transaction[] = [
  { id: 1, title: "Monthly salary", amount: 45000, type: "income", category: "Salary", date: "2026-12-01", note: "" },
  { id: 2, title: "Electricity bill", amount: 3200, type: "expense", category: "Bills", date: "2026-12-02", note: "November usage" },
  { id: 3, title: "Groceries", amount: 2750.5, type: "expense", category: "Food", date: "2026-12-03", note: "" },
  { id: 4, title: "Jeepney and MRT", amount: 480, type: "expense", category: "Transport", date: "2026-12-04", note: "Weekly commute" },
]

export function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>(sampleTransactions)
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState<TransactionType | "all">("all")

  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Transaction | undefined>()
  const [deleting, setDeleting] = useState<Transaction | undefined>()

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase()
    return transactions
      .filter((t) => typeFilter === "all" || t.type === typeFilter)
      .filter((t) => !q || t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q))
      .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)
  }, [transactions, search, typeFilter])

  function openCreate() {
    setEditing(undefined)
    setFormOpen(true)
  }

  function openEdit(transaction: Transaction) {
    setEditing(transaction)
    setFormOpen(true)
  }

  async function handleSave(values: TransactionInput) {
    if (editing) {

      const updated = { ...values, id: editing.id }
      setTransactions((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
      toast.success("Transaction updated")
    } else {

      const created = { ...values, id: Math.max(0, ...transactions.map((t) => t.id)) + 1 }
      setTransactions((prev) => [...prev, created])
      toast.success("Transaction added")
    }
    setFormOpen(false)
  }

  function handleDelete() {
    if (!deleting) return
    // TODO: call your API here to delete
    setTransactions((prev) => prev.filter((t) => t.id !== deleting.id))
    toast.success("Transaction deleted")
    setDeleting(undefined)
  }

  return (
    <div className="w-full max-w-6xl self-start p-4 sm:p-8 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Budget Tracker</h1>
          <p className="text-muted-foreground">Track your income and expenses.</p>
        </div>
        <Button onClick={openCreate}>
          <PlusIcon /> Add transaction
        </Button>
      </header>

      <SummaryCards transactions={transactions} />

      <Card>
        <CardHeader className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle>Transactions</CardTitle>
          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <SearchIcon className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-48 pl-8"
              />
            </div>
            <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v as TransactionType | "all")}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <TransactionsTable
            transactions={visible}
            onEdit={openEdit}
            onDelete={setDeleting}
          />
        </CardContent>
      </Card>

      <TransactionFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        transaction={editing}
        onSubmit={handleSave}
      />

      <AlertDialog open={!!deleting} onOpenChange={(open) => !open && setDeleting(undefined)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete transaction?</AlertDialogTitle>
            <AlertDialogDescription>
              "{deleting?.title}" will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

export default Dashboard
