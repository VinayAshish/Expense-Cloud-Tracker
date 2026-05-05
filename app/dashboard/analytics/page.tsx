'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '@/lib/store'
import { ProtectedRoute } from '@/components/protected-route'
import { DashboardNav } from '@/components/dashboard-nav'
import { Card } from '@/components/ui/card'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
} from 'recharts'
import { TrendingUp, TrendingDown, Calendar, Award } from 'lucide-react'

export default function AnalyticsPage() {
  const expenses = useStore((state) => state.expenses)
  const user = useStore((state) => state.user)

  // Monthly data for line chart (past 12 months)
  const monthlyData = useMemo(() => {
    const data: Record<string, number> = {}
    const months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ]

    // Initialize with zeros
    months.forEach(month => {
      data[month] = 0
    })

    // Calculate spending per month
    expenses.forEach((exp) => {
      const [year, month] = exp.date.split('-')
      const monthNum = parseInt(month) - 1
      if (monthNum >= 0 && monthNum < 12) {
        data[months[monthNum]] += exp.amount
      }
    })

    return months.map(month => ({
      name: month,
      total: parseFloat(data[month].toFixed(2)),
    }))
  }, [expenses])

  // Yearly comparison (current vs previous year)
  const yearlyComparison = useMemo(() => {
    const currentYear = new Date().getFullYear()
    const previousYear = currentYear - 1

    const months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ]

    const data = months.map((month, index) => {
      const monthStr = String(index + 1).padStart(2, '0')
      const currentTotal = expenses
        .filter(exp => exp.date.startsWith(`${currentYear}-${monthStr}`))
        .reduce((sum, exp) => sum + exp.amount, 0)
      const previousTotal = expenses
        .filter(exp => exp.date.startsWith(`${previousYear}-${monthStr}`))
        .reduce((sum, exp) => sum + exp.amount, 0)

      return {
        name: month,
        [currentYear]: parseFloat(currentTotal.toFixed(2)),
        [previousYear]: parseFloat(previousTotal.toFixed(2)),
      }
    })

    return data
  }, [expenses])

  // Category breakdown
  const categoryData = useMemo(() => {
    const categories: Record<string, number> = {}

    expenses.forEach((exp) => {
      categories[exp.category] = (categories[exp.category] || 0) + exp.amount
    })

    return Object.entries(categories)
      .map(([name, value]) => ({
        name,
        value: parseFloat(value.toFixed(2)),
      }))
      .sort((a, b) => b.value - a.value)
  }, [expenses])

  // Daily spending heatmap data
  const dailyData = useMemo(() => {
    const currentMonth = new Date().toISOString().substring(0, 7)
    const daily: Record<string, number> = {}

    expenses
      .filter(exp => exp.date.startsWith(currentMonth))
      .forEach((exp) => {
        const day = exp.date.split('-')[2]
        daily[day] = (daily[day] || 0) + exp.amount
      })

    return Object.entries(daily)
      .map(([day, amount]) => ({
        day: parseInt(day),
        amount: parseFloat(amount.toFixed(2)),
      }))
      .sort((a, b) => a.day - b.day)
  }, [expenses])

  // Analytics metrics
  const metrics = useMemo(() => {
    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0)
    const avg = expenses.length > 0 ? total / expenses.length : 0

    const currentMonth = new Date().toISOString().substring(0, 7)
    const monthlyExpenses = expenses.filter(exp => exp.date.startsWith(currentMonth))
    const monthlyTotal = monthlyExpenses.reduce((sum, exp) => sum + exp.amount, 0)
    const monthlyAvg = monthlyTotal / 30

    const previousMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 0)
    const prevMonthStr = previousMonth.toISOString().substring(0, 7)
    const prevMonthExpenses = expenses.filter(exp => exp.date.startsWith(prevMonthStr))
    const prevMonthTotal = prevMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0)

    const growth = prevMonthTotal > 0 ? ((monthlyTotal - prevMonthTotal) / prevMonthTotal) * 100 : 0

    return {
      total: parseFloat(total.toFixed(2)),
      average: parseFloat(avg.toFixed(2)),
      monthlyTotal: parseFloat(monthlyTotal.toFixed(2)),
      dailyAverage: parseFloat(monthlyAvg.toFixed(2)),
      growth: parseFloat(growth.toFixed(1)),
      maxDay: dailyData.length > 0 ? Math.max(...dailyData.map(d => d.amount)) : 0,
    }
  }, [expenses, dailyData])

  const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316']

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
            <h1 className="text-4xl font-bold mb-2">Analytics Dashboard</h1>
            <p className="text-muted-foreground mb-8">Visualize your spending patterns</p>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-transparent border-blue-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-muted-foreground">Total Expenses</p>
                    <TrendingUp className="w-5 h-5 text-blue-500" />
                  </div>
                  <p className="text-2xl font-bold">₹ {metrics.total.toFixed(0)}</p>
                  <p className="text-xs text-muted-foreground mt-1">{expenses.length} transactions</p>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <Card className="p-6 bg-gradient-to-br from-green-500/10 to-transparent border-green-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-muted-foreground">Daily Average</p>
                    <Calendar className="w-5 h-5 text-green-500" />
                  </div>
                  <p className="text-2xl font-bold">₹ {metrics.dailyAverage.toFixed(0)}</p>
                  <p className="text-xs text-muted-foreground mt-1">This month</p>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-transparent border-purple-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-muted-foreground">Month vs Month</p>
                    {metrics.growth >= 0 ? (
                      <TrendingDown className="w-5 h-5 text-red-500" />
                    ) : (
                      <TrendingUp className="w-5 h-5 text-green-500" />
                    )}
                  </div>
                  <p className="text-2xl font-bold">
                    {metrics.growth > 0 ? '+' : ''}{metrics.growth.toFixed(1)}%
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Growth vs last month</p>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
              >
                <Card className="p-6 bg-gradient-to-br from-orange-500/10 to-transparent border-orange-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-muted-foreground">Highest Day</p>
                    <Award className="w-5 h-5 text-orange-500" />
                  </div>
                  <p className="text-2xl font-bold">₹ {metrics.maxDay.toFixed(0)}</p>
                  <p className="text-xs text-muted-foreground mt-1">Peak spending</p>
                </Card>
              </motion.div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Monthly Trend */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="p-6 backdrop-blur-sm">
                  <h2 className="text-xl font-bold mb-4">Monthly Spending Trend</h2>
                  {monthlyData.some(d => d.total > 0) ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={monthlyData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="name" stroke="currentColor" />
                        <YAxis stroke="currentColor" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'rgba(0,0,0,0.8)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            borderRadius: '8px',
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="total"
                          stroke="#3b82f6"
                          strokeWidth={3}
                          dot={{ fill: '#3b82f6', r: 5 }}
                          activeDot={{ r: 7 }}
                          isAnimationActive={true}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-300 flex items-center justify-center text-muted-foreground">
                      No data available
                    </div>
                  )}
                </Card>
              </motion.div>

              {/* Category Breakdown */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
              >
                <Card className="p-6 backdrop-blur-sm">
                  <h2 className="text-xl font-bold mb-4">Category Breakdown</h2>
                  {categoryData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={categoryData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, value }) => `${name}: ₹${value}`}
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                          isAnimationActive={true}
                        >
                          {categoryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(value: any) => `₹${value.toFixed(0)}`}
                          contentStyle={{
                            backgroundColor: 'rgba(0,0,0,0.8)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            borderRadius: '8px',
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-300 flex items-center justify-center text-muted-foreground">
                      No data available
                    </div>
                  )}
                </Card>
              </motion.div>
            </div>

            {/* Yearly Comparison */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="p-6 backdrop-blur-sm">
                <h2 className="text-xl font-bold mb-4">Yearly Comparison</h2>
                {yearlyComparison.some(d => Object.values(d).some((v) => typeof v === 'number' && v > 0)) ? (
                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={yearlyComparison}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="name" stroke="currentColor" />
                      <YAxis stroke="currentColor" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(0,0,0,0.8)',
                          border: '1px solid rgba(255,255,255,0.2)',
                          borderRadius: '8px',
                        }}
                      />
                      <Legend />
                      <Bar dataKey={new Date().getFullYear()} fill="#3b82f6" isAnimationActive={true} />
                      <Bar dataKey={new Date().getFullYear() - 1} fill="#10b981" isAnimationActive={true} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-350 flex items-center justify-center text-muted-foreground">
                    No data available
                  </div>
                )}
              </Card>
            </motion.div>

            {/* Daily Heatmap */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="mt-8"
            >
              <Card className="p-6 backdrop-blur-sm">
                <h2 className="text-xl font-bold mb-4">Daily Spending Heatmap (This Month)</h2>
                {dailyData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={dailyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="day" stroke="currentColor" />
                      <YAxis stroke="currentColor" />
                      <Tooltip
                        formatter={(value: any) => `${user?.currency}${value.toFixed(2)}`}
                        contentStyle={{
                          backgroundColor: 'rgba(0,0,0,0.8)',
                          border: '1px solid rgba(255,255,255,0.2)',
                          borderRadius: '8px',
                        }}
                      />
                      <Bar
                        dataKey="amount"
                        fill="#ef4444"
                        radius={[8, 8, 0, 0]}
                        isAnimationActive={true}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-200 flex items-center justify-center text-muted-foreground">
                    No data available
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
