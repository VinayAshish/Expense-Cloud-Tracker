'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '@/lib/store'
import { ProtectedRoute } from '@/components/protected-route'
import { DashboardNav } from '@/components/dashboard-nav'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { AlertCircle, Plus, Trash2 } from 'lucide-react'

const CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Utilities',
  'Healthcare',
  'Education',
  'Other',
]

export default function BudgetsPage() {
  const budgets = useStore((state) => state.budgets)
  const setBudget = useStore((state) => state.setBudget)
  const deleteRecurringExpense = useStore((state) => state.deleteRecurringExpense)
  const user = useStore((state) => state.user)
  const getBudgetStatus = useStore((state) => state.getBudgetStatus)

  const currentMonth = new Date().toISOString().substring(0, 7)
  const [newBudget, setNewBudget] = useState({ category: 'Food & Dining', limit: '' })
  const [error, setError] = useState('')

  const currentBudgets = useMemo(() => {
    return budgets.filter((b) => b.month === currentMonth)
  }, [budgets, currentMonth])

  const addBudget = () => {
    setError('')
    if (!newBudget.limit) {
      setError('Please enter a budget limit')
      return
    }

    const limit = parseFloat(newBudget.limit)
    if (isNaN(limit) || limit <= 0) {
      setError('Please enter a valid amount')
      return
    }

    setBudget(newBudget.category, limit, currentMonth)
    setNewBudget({ category: 'Food & Dining', limit: '' })
  }

  const deleteBudget = (categoryName: string) => {
    // Clear budget by setting to 0 (essentially removing it)
    setBudget(categoryName, 0, currentMonth)
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <DashboardNav />

        <main className="ml-72 p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold mb-2">Budget Management</h1>
            <p className="text-muted-foreground mb-8">Set and monitor your spending limits</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              {/* Add Budget Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="p-6 backdrop-blur-sm">
                  <h2 className="text-lg font-bold mb-4">Add Budget</h2>

                  {error && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="mb-4 p-3 bg-destructive/10 border border-destructive/50 rounded-lg flex gap-2 items-center text-sm text-destructive"
                    >
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      {error}
                    </motion.div>
                  )}

                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Category</label>
                      <select
                        value={newBudget.category}
                        onChange={(e) => setNewBudget({ ...newBudget, category: e.target.value })}
                        className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                      >
                        {CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">Budget Limit (₹)</label>
                      <Input
                        type="number"
                        placeholder="e.g., 500"
                        step="0.01"
                        value={newBudget.limit}
                        onChange={(e) => setNewBudget({ ...newBudget, limit: e.target.value })}
                        className="w-full text-sm"
                      />
                    </div>

                    <Button
                      onClick={addBudget}
                      className="w-full bg-gradient-to-r from-primary to-accent"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Budget
                    </Button>
                  </div>
                </Card>
              </motion.div>

              {/* Budget Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <Card className="p-6 backdrop-blur-sm bg-gradient-to-br from-blue-500/10 to-transparent border-blue-500/20">
                  <h2 className="text-sm font-medium text-muted-foreground mb-2">Total Budget</h2>
                  <p className="text-3xl font-bold mb-1">
                    ₹ {currentBudgets.reduce((sum, b) => sum + b.limit, 0).toFixed(0)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {currentBudgets.length} categories tracked
                  </p>
                </Card>
              </motion.div>

              {/* Budget Alerts */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="p-6 backdrop-blur-sm bg-gradient-to-br from-red-500/10 to-transparent border-red-500/20">
                  <h2 className="text-sm font-medium text-muted-foreground mb-2">Alerts</h2>
                  <div className="space-y-1">
                    {currentBudgets.filter((b) => {
                      const status = getBudgetStatus(b.categoryName, currentMonth)
                      return status.percentage >= 80
                    }).length > 0 ? (
                      <>
                        <p className="text-2xl font-bold text-orange-500">
                          {currentBudgets.filter((b) => {
                            const status = getBudgetStatus(b.categoryName, currentMonth)
                            return status.percentage >= 80
                          }).length}
                        </p>
                        <p className="text-xs text-muted-foreground">Categories over 80%</p>
                      </>
                    ) : (
                      <>
                        <p className="text-2xl font-bold text-green-500">All Good</p>
                        <p className="text-xs text-muted-foreground">No alerts</p>
                      </>
                    )}
                  </div>
                </Card>
              </motion.div>
            </div>

            {/* Budgets List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <Card className="backdrop-blur-sm">
                <div className="p-6 border-b border-border">
                  <h2 className="text-xl font-bold">Your Budgets - {currentMonth}</h2>
                </div>

                {currentBudgets.length > 0 ? (
                  <div className="divide-y divide-border">
                    {currentBudgets.map((budget, index) => {
                      const status = getBudgetStatus(budget.categoryName, currentMonth)
                      const isWarning = status.percentage >= 80
                      const isExceeded = status.percentage >= 100

                      return (
                        <motion.div
                          key={budget.categoryName}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + index * 0.05 }}
                          className="p-6 hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="font-semibold text-lg">{budget.categoryName}</h3>
                              <p className="text-sm text-muted-foreground">
                                ₹{status.spent.toFixed(0)} of ₹{status.limit.toFixed(0)}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className={`font-bold text-lg ${isExceeded ? 'text-red-500' : isWarning ? 'text-orange-500' : 'text-green-500'
                                }`}>
                                {status.percentage.toFixed(0)}%
                              </p>
                              <button
                                onClick={() => deleteBudget(budget.categoryName)}
                                className="mt-1 p-2 hover:bg-destructive/20 rounded transition-colors"
                                title="Remove budget"
                              >
                                <Trash2 className="w-4 h-4 text-destructive" />
                              </button>
                            </div>
                          </div>

                          {/* Progress Bar */}
                          <div className="w-full h-3 bg-muted rounded-full overflow-hidden mb-2">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.min(status.percentage, 100)}%` }}
                              transition={{ duration: 0.5, ease: 'easeOut' }}
                              className={`h-full transition-colors ${isExceeded ? 'bg-red-500' : isWarning ? 'bg-orange-500' : 'bg-green-500'
                                }`}
                            />
                          </div>

                          {/* Status Message */}
                          {isExceeded && (
                            <p className="text-xs text-red-500 font-semibold">
                              Budget exceeded by ₹{(status.spent - status.limit).toFixed(0)}!
                            </p>
                          )}
                          {isWarning && !isExceeded && (
                            <p className="text-xs text-orange-500 font-semibold">
                              Only ₹{(status.limit - status.spent).toFixed(0)} remaining
                            </p>
                          )}
                          {!isWarning && (
                            <p className="text-xs text-green-500 font-semibold">
                              On track! ₹{(status.limit - status.spent).toFixed(0)} to go
                            </p>
                          )}
                        </motion.div>
                      )
                    })}
                  </div>
                ) : (
                  <div className="p-8 text-center text-muted-foreground">
                    <p>No budgets set yet. Create your first budget to get started!</p>
                  </div>
                )}
              </Card>
            </motion.div>
          </motion.div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
