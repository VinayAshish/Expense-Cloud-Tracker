'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '@/lib/store'
import { ProtectedRoute } from '@/components/protected-route'
import { DashboardNav } from '@/components/dashboard-nav'
import { Card } from '@/components/ui/card'
import { TrendingUp, TrendingDown, DollarSign, Target } from 'lucide-react'

export default function DashboardPage() {
  const expenses = useStore((state) => state.expenses)
  const user = useStore((state) => state.user)
  const [stats, setStats] = useState({
    totalSpent: 0,
    monthlyAverage: 0,
    highestCategory: '',
    highestAmount: 0,
  })

  useEffect(() => {
    if (expenses.length > 0) {
      const total = expenses.reduce((sum, exp) => sum + exp.amount, 0)
      const monthly = total / (new Date().getMonth() + 1)
      
      const categoryTotals: Record<string, number> = {}
      expenses.forEach((exp) => {
        categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount
      })
      
      const highest = Object.entries(categoryTotals).sort(([, a], [, b]) => b - a)[0]

      setStats({
        totalSpent: total,
        monthlyAverage: monthly,
        highestCategory: highest?.[0] || 'N/A',
        highestAmount: highest?.[1] || 0,
      })
    }
  }, [expenses])

  const recentExpenses = expenses.slice(-5).reverse()
  const currentMonth = new Date().toISOString().substring(0, 7)
  const monthlyExpenses = expenses.filter(exp => exp.date.startsWith(currentMonth))
  const monthlyTotal = monthlyExpenses.reduce((sum, exp) => sum + exp.amount, 0)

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
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-2">
                Hey, {user?.name?.split(' ')[0]}! 👋
              </h1>
              <p className="text-muted-foreground text-lg">
                Here&apos;s your expense overview
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {/* Total Spent */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="relative overflow-hidden backdrop-blur-sm bg-gradient-to-br from-primary/10 to-transparent border-primary/20 p-6 hover:border-primary/40 transition-all cursor-pointer group">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-muted-foreground">Total Spent</p>
                      <DollarSign className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-3xl font-bold mb-1">
                      {user?.currency} {stats.totalSpent.toFixed(2)}
                    </p>
                    <p className="text-xs text-muted-foreground">All time</p>
                  </div>
                </Card>
              </motion.div>

              {/* Monthly Average */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <Card className="relative overflow-hidden backdrop-blur-sm bg-gradient-to-br from-accent/10 to-transparent border-accent/20 p-6 hover:border-accent/40 transition-all cursor-pointer group">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-muted-foreground">Monthly Avg</p>
                      <TrendingUp className="w-5 h-5 text-accent" />
                    </div>
                    <p className="text-3xl font-bold mb-1">
                      {user?.currency} {stats.monthlyAverage.toFixed(2)}
                    </p>
                    <p className="text-xs text-muted-foreground">Per month</p>
                  </div>
                </Card>
              </motion.div>

              {/* Current Month */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="relative overflow-hidden backdrop-blur-sm bg-gradient-to-br from-blue-500/10 to-transparent border-blue-500/20 p-6 hover:border-blue-500/40 transition-all cursor-pointer group">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-muted-foreground">This Month</p>
                      <Target className="w-5 h-5 text-blue-500" />
                    </div>
                    <p className="text-3xl font-bold mb-1">
                      {user?.currency} {monthlyTotal.toFixed(2)}
                    </p>
                    <p className="text-xs text-muted-foreground">{monthlyExpenses.length} expenses</p>
                  </div>
                </Card>
              </motion.div>

              {/* Top Category */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
              >
                <Card className="relative overflow-hidden backdrop-blur-sm bg-gradient-to-br from-orange-500/10 to-transparent border-orange-500/20 p-6 hover:border-orange-500/40 transition-all cursor-pointer group">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-muted-foreground">Top Category</p>
                      <TrendingDown className="w-5 h-5 text-orange-500" />
                    </div>
                    <p className="text-3xl font-bold mb-1">{stats.highestCategory}</p>
                    <p className="text-xs text-muted-foreground">
                      {user?.currency} {stats.highestAmount.toFixed(2)}
                    </p>
                  </div>
                </Card>
              </motion.div>
            </div>

            {/* Recent Expenses Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="backdrop-blur-sm">
                <div className="p-6 border-b border-border">
                  <h2 className="text-xl font-bold">Recent Expenses</h2>
                </div>
                {recentExpenses.length > 0 ? (
                  <div className="divide-y divide-border">
                    {recentExpenses.map((expense, index) => (
                      <motion.div
                        key={expense.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.35 + index * 0.05 }}
                        className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex-1">
                          <p className="font-semibold">{expense.merchant}</p>
                          <p className="text-sm text-muted-foreground">{expense.category}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg">
                            {user?.currency} {expense.amount.toFixed(2)}
                          </p>
                          <p className="text-xs text-muted-foreground">{expense.date}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center text-muted-foreground">
                    <p>No expenses yet. Start by adding your first expense!</p>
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
