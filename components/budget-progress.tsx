'use client'

import { motion } from 'framer-motion'

interface BudgetProgressProps {
  spent: number
  budget: number
  label: string
  currencySymbol: string
}

export function BudgetProgress({
  spent,
  budget,
  label,
  currencySymbol,
}: BudgetProgressProps) {
  const percentage = budget > 0 ? (spent / budget) * 100 : 0
  const remaining = Math.max(0, budget - spent)
  const isOverBudget = spent > budget

  const getColor = () => {
    if (percentage >= 100) return 'bg-red-500'
    if (percentage >= 80) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  const getTextColor = () => {
    if (percentage >= 100) return 'text-red-600 dark:text-red-400'
    if (percentage >= 80) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-green-600 dark:text-green-400'
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">{label}</p>
        <p className={`text-sm font-semibold ${getTextColor()}`}>
          {currencySymbol}{spent.toFixed(0)} / {currencySymbol}{budget.toFixed(0)}
        </p>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(percentage, 100)}%` }}
          transition={{ duration: 0.5 }}
          className={`h-full ${getColor()} transition-all rounded-full`}
        />
      </div>
      <p className="text-xs text-muted-foreground">
        {isOverBudget
          ? `${currencySymbol}${Math.abs(remaining).toFixed(0)} over budget`
          : `${currencySymbol}${remaining.toFixed(0)} remaining`}
      </p>
    </div>
  )
}
