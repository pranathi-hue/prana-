"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PlusCircle, Wallet, TrendingUp, TrendingDown, DollarSign } from "lucide-react"
import { ExpenseForm } from "@/components/expense-form"
import { ExpenseCharts } from "@/components/expense-charts"
import { ExpenseList } from "@/components/expense-list"

export interface Expense {
  id: string
  amount: number
  category: string
  description: string
  date: string
  type: "expense" | "income"
}

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([
    {
      id: "1",
      amount: 45.5,
      category: "Food",
      description: "Lunch at restaurant",
      date: "2024-01-15",
      type: "expense",
    },
    {
      id: "2",
      amount: 120.0,
      category: "Transportation",
      description: "Gas for car",
      date: "2024-01-14",
      type: "expense",
    },
    {
      id: "3",
      amount: 2500.0,
      category: "Salary",
      description: "Monthly salary",
      date: "2024-01-01",
      type: "income",
    },
    {
      id: "4",
      amount: 89.99,
      category: "Entertainment",
      description: "Movie tickets",
      date: "2024-01-13",
      type: "expense",
    },
  ])

  const [showExpenseForm, setShowExpenseForm] = useState(false)

  const addExpense = (expense: Omit<Expense, "id">) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
    }
    setExpenses([newExpense, ...expenses])
    setShowExpenseForm(false)
  }

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter((expense) => expense.id !== id))
  }

  // Calculate totals
  const totalIncome = expenses
    .filter((expense) => expense.type === "income")
    .reduce((sum, expense) => sum + expense.amount, 0)

  const totalExpenses = expenses
    .filter((expense) => expense.type === "expense")
    .reduce((sum, expense) => sum + expense.amount, 0)

  const balance = totalIncome - totalExpenses

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Daily Expense Tracker
          </h1>
          <p className="text-muted-foreground text-lg">Track your daily expenses with beautiful visualizations</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-l-4 border-l-chart-3 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Income</CardTitle>
              <TrendingUp className="h-4 w-4 text-chart-3" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chart-3">${totalIncome.toFixed(2)}</div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-chart-1 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
              <TrendingDown className="h-4 w-4 text-chart-1" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chart-1">${totalExpenses.toFixed(2)}</div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-accent shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Balance</CardTitle>
              <Wallet className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${balance >= 0 ? "text-chart-3" : "text-chart-1"}`}>
                ${balance.toFixed(2)}
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-secondary shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Transactions</CardTitle>
              <DollarSign className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-secondary">{expenses.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Add Expense Button */}
        <div className="flex justify-center">
          <Button
            onClick={() => setShowExpenseForm(true)}
            className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            size="lg"
          >
            <PlusCircle className="mr-2 h-5 w-5" />
            Add New Expense
          </Button>
        </div>

        {/* Expense Form Modal */}
        {showExpenseForm && <ExpenseForm onSubmit={addExpense} onCancel={() => setShowExpenseForm(false)} />}

        {/* Charts Section */}
        <ExpenseCharts expenses={expenses} />

        {/* Recent Expenses */}
        <ExpenseList expenses={expenses} onDelete={deleteExpense} />
      </div>
    </div>
  )
}
