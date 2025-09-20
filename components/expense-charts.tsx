"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"
import type { Expense } from "@/app/page"

interface ExpenseChartsProps {
  expenses: Expense[]
}

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
]

export function ExpenseCharts({ expenses }: ExpenseChartsProps) {
  // Prepare data for pie chart (expenses by category)
  const expensesByCategory = expenses
    .filter((expense) => expense.type === "expense")
    .reduce(
      (acc, expense) => {
        acc[expense.category] = (acc[expense.category] || 0) + expense.amount
        return acc
      },
      {} as Record<string, number>,
    )

  const pieData = Object.entries(expensesByCategory).map(([category, amount]) => ({
    name: category,
    value: amount,
  }))

  // Prepare data for bar chart (daily expenses)
  const dailyExpenses = expenses.reduce(
    (acc, expense) => {
      const date = expense.date
      if (!acc[date]) {
        acc[date] = { date, expenses: 0, income: 0 }
      }
      if (expense.type === "expense") {
        acc[date].expenses += expense.amount
      } else {
        acc[date].income += expense.amount
      }
      return acc
    },
    {} as Record<string, { date: string; expenses: number; income: number }>,
  )

  const barData = Object.values(dailyExpenses).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  // Prepare data for line chart (running balance)
  const runningBalance = expenses
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .reduce(
      (acc, expense, index) => {
        const previousBalance = index > 0 ? acc[index - 1].balance : 0
        const change = expense.type === "income" ? expense.amount : -expense.amount
        acc.push({
          date: expense.date,
          balance: previousBalance + change,
          transaction: expense.description,
        })
        return acc
      },
      [] as Array<{ date: string; balance: number; transaction: string }>,
    )

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Pie Chart - Expenses by Category */}
      <Card className="shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader>
          <CardTitle className="text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Expenses by Category
          </CardTitle>
          <CardDescription>Distribution of your spending across categories</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              value: {
                label: "Amount",
                color: "hsl(var(--chart-1))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Bar Chart - Daily Income vs Expenses */}
      <Card className="shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader>
          <CardTitle className="text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Daily Income vs Expenses
          </CardTitle>
          <CardDescription>Compare your daily income and expenses</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              expenses: {
                label: "Expenses",
                color: "hsl(var(--chart-1))",
              },
              income: {
                label: "Income",
                color: "hsl(var(--chart-3))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="expenses" fill="hsl(var(--chart-1))" name="Expenses" />
                <Bar dataKey="income" fill="hsl(var(--chart-3))" name="Income" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Line Chart - Running Balance */}
      <Card className="lg:col-span-2 shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader>
          <CardTitle className="text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Balance Over Time
          </CardTitle>
          <CardDescription>Track how your balance changes with each transaction</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              balance: {
                label: "Balance",
                color: "hsl(var(--chart-4))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={runningBalance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="balance"
                  stroke="hsl(var(--chart-4))"
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--chart-4))", strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
