'use client'

import { useStore } from '@/lib/store'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ExpenseList } from '@/components/expense-list'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ProtectedRoute } from '@/components/protected-route'
import { Plus, Filter, TrendingDown } from 'lucide-react'
import { format } from 'date-fns'
import { motion } from 'framer-motion'

export default function ExpensesPage() {
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState<string>('')
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({
    start: format(new Date(new Date().getFullYear(), 0, 1), 'yyyy-MM-dd'),
    end: format(new Date(), 'yyyy-MM-dd'),
  })

  const expenses = useStore((state) => state.expenses)
  const user = useStore((state) => state.user)
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
  }, [])

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch = expense.description
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
    const matchesCategory =
      !filterCategory || expense.category === filterCategory
    const expenseDate = new Date(expense.date)
    const startDate = new Date(dateRange.start)
    const endDate = new Date(dateRange.end)
    const matchesDateRange =
      expenseDate >= startDate && expenseDate <= endDate

    return matchesSearch && matchesCategory && matchesDateRange
  })

  if (!mounted) return null

  const categories = Array.from(
    new Set(expenses.map((e) => e.category))
  ).sort()

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <div className="max-w-6xl mx-auto p-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h1 className="text-3xl font-bold mb-2">Expenses</h1>
              <p className="text-muted-foreground">
                Manage and track all your expenses
              </p>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button onClick={() => router.push('/dashboard/add-expense')}>
                <Plus className="w-4 h-4 mr-2" />
                Add Expense
              </Button>
            </motion.div>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="bg-card border border-border rounded-lg p-4 mb-6 space-y-4"
          >
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-4 h-4" />
              <h3 className="font-semibold">Filters</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Search
                </label>
                <Input
                  placeholder="Search expenses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Category
                </label>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  From Date
                </label>
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) =>
                    setDateRange((prev) => ({
                      ...prev,
                      start: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  To Date
                </label>
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) =>
                    setDateRange((prev) => ({
                      ...prev,
                      end: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchTerm('')
                  setFilterCategory('')
                  setDateRange({
                    start: format(new Date(new Date().getFullYear(), 0, 1), 'yyyy-MM-dd'),
                    end: format(new Date(), 'yyyy-MM-dd'),
                  })
                }}
              >
                Reset Filters
              </Button>
            </div>
            </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-3 gap-4 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-card border border-border rounded-lg p-4 hover:shadow-lg transition-shadow"
            >
              <p className="text-xs text-muted-foreground mb-1">
                Total Expenses
              </p>
              <p className="text-2xl font-bold">
                {user?.currency || 'USD'} {filteredExpenses
                  .reduce((sum, e) => sum + e.amount, 0)
                  .toFixed(2)}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                {filteredExpenses.length} transactions
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-card border border-border rounded-lg p-4 hover:shadow-lg transition-shadow"
            >
              <p className="text-xs text-muted-foreground mb-1">
                Average Expense
              </p>
              <p className="text-2xl font-bold">
                {user?.currency || 'USD'} {filteredExpenses.length > 0
                  ? (
                      filteredExpenses.reduce((sum, e) => sum + e.amount, 0) /
                      filteredExpenses.length
                    ).toFixed(2)
                  : '0.00'}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-card border border-border rounded-lg p-4 hover:shadow-lg transition-shadow"
            >
              <p className="text-xs text-muted-foreground mb-1">
                Highest Expense
              </p>
              <p className="text-2xl font-bold">
                {user?.currency || 'USD'} {filteredExpenses.length > 0
                  ? Math.max(...filteredExpenses.map((e) => e.amount)).toFixed(2)
                  : '0.00'}
              </p>
            </motion.div>
          </motion.div>

          {/* Expense List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="bg-card border border-border rounded-lg p-6"
          >
            <h2 className="text-lg font-semibold mb-4">
              {filteredExpenses.length} Expense
              {filteredExpenses.length !== 1 ? 's' : ''}
            </h2>
            <ExpenseList
              expenses={filteredExpenses}
              onEdit={(expense) =>
                router.push(`/dashboard/edit-expense/${expense.id}`)
              }
            />
          </motion.div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
