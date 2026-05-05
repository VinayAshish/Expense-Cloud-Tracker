'use client'

import { Expense, useStore } from '@/lib/store'
import { format } from 'date-fns'
import { motion } from 'framer-motion'
import { Trash2, Edit2, Eye } from 'lucide-react'
import { useState } from 'react'
import { Modal } from './modal'
import { Button } from '@/components/ui/button'

interface ExpenseListProps {
  expenses: Expense[]
  onEdit?: (expense: Expense) => void
  onDelete?: (id: string) => void
  maxItems?: number
}

export function ExpenseList({
  expenses,
  onEdit,
  onDelete,
  maxItems,
}: ExpenseListProps) {
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null)
  const deleteExpense = useStore((state) => state.deleteExpense)
  const currencySymbol = useStore((state) => state.user?.currency || '₹')

  const displayExpenses = maxItems ? expenses.slice(0, maxItems) : expenses

  const handleDelete = (id: string) => {
    deleteExpense(id)
    onDelete?.(id)
  }

  if (displayExpenses.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p className="text-sm">No expenses yet. Add your first expense to get started!</p>
      </div>
    )
  }

  return (
    <>
      <div className="space-y-2">
        {displayExpenses.map((expense, index) => (
          <motion.div
            key={expense.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:bg-accent/50 transition-colors group"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-sm font-semibold">
                  {expense.category.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-medium text-sm">{expense.description}</p>
                  <p className="text-xs text-muted-foreground">
                    {expense.category} • {format(new Date(expense.date), 'MMM d, yyyy')}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-semibold">{currencySymbol}{expense.amount.toFixed(2)}</p>
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => setSelectedExpense(expense)}
                  className="p-2 hover:bg-secondary rounded-lg transition-colors"
                  title="View details"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onEdit?.(expense)}
                  className="p-2 hover:bg-secondary rounded-lg transition-colors"
                  title="Edit"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(expense.id)}
                  className="p-2 hover:bg-red-100 dark:hover:bg-red-950 hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <Modal
        isOpen={!!selectedExpense}
        onClose={() => setSelectedExpense(null)}
        title="Expense Details"
      >
        {selectedExpense && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Description</p>
                <p className="font-medium">{selectedExpense.description}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Amount</p>
                <p className="font-medium text-lg">
                  {currencySymbol}{selectedExpense.amount.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Category</p>
                <p className="font-medium">{selectedExpense.category}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Date</p>
                <p className="font-medium">
                  {format(new Date(selectedExpense.date), 'PPP')}
                </p>
              </div>
              {selectedExpense.notes && (
                <div className="col-span-2">
                  <p className="text-xs text-muted-foreground mb-1">Notes</p>
                  <p className="text-sm">{selectedExpense.notes}</p>
                </div>
              )}
            </div>
            <div className="flex gap-2 pt-4 border-t">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  onEdit?.(selectedExpense)
                  setSelectedExpense(null)
                }}
              >
                Edit
              </Button>
              <Button
                variant="destructive"
                className="flex-1"
                onClick={() => {
                  handleDelete(selectedExpense.id)
                  setSelectedExpense(null)
                }}
              >
                Delete
              </Button>
              <Button
                className="flex-1"
                onClick={() => setSelectedExpense(null)}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
