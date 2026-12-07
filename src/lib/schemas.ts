import * as z from "zod"

export const transactionTypes = ["income", "expense"] as const

export const categories = [
  "Salary",
  "Food",
  "Transport",
  "Bills",
  "Shopping",
  "Health",
  "Entertainment",
  "Other",
] as const

export const transactionSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(100, "Keep it under 100 characters"),
  amount: z.number({ error: "Enter an amount" }).positive("Amount must be greater than 0"),
  type: z.enum(transactionTypes),
  category: z.enum(categories),
  date: z.iso.date({ error: "Pick a date" }),
  note: z.string().max(500, "Keep it under 500 characters"),
})

export type TransactionType = (typeof transactionTypes)[number]
export type Category = (typeof categories)[number]
export type TransactionInput = z.infer<typeof transactionSchema>
export type Transaction = TransactionInput & { id: number }
