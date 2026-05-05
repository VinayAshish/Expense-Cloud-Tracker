'use client'

import { useStore, Expense } from '@/lib/store'
import { useRouter, useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ProtectedRoute } from '@/components/protected-route'
import { ArrowLeft } from 'lucide-react'
import { showToast } from '@/lib/toast'

const CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Bills & Utilities',
  'Healthcare',
  'Travel',
  'Education',
  'Business',
  'Other',
]

export default function EditExpensePage() {
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<Partial<Expense>>({
    description: '',
    amount: 0,
    category: 'Food & Dining',
    date: new Date().toISOString().split('T')[0],
    notes: '',
  })

  const params = useParams()
  const router = useRouter()
  const expenses = useStore((state) => state.expenses)
  const updateExpense = useStore((state) => state.updateExpense)

  useEffect(() => {
    setMounted(true)
    const expense = expenses.find((e) => e.id === params.id)
    if (expense) {
      setFormData({
        ...expense,
        date: new Date(expense.date).toISOString().split('T')[0],
      })
    }
  }, [params.id, expenses])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (!formData.description || !formData.amount || !formData.date) {
        showToast('Please fill in all required fields', '', 'error')
        setLoading(false)
        return
      }

      updateExpense(params.id as string, {
        ...formData,
        date: new Date(formData.date as string).toISOString(),
      } as Expense)

      showToast('Expense updated successfully!', '', 'success')
      router.push('/dashboard/expenses')
    } catch (error) {
      showToast('Failed to update expense', '', 'error')
    } finally {
      setLoading(false)
    }
  }

  if (!mounted) return null

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <div className="max-w-2xl mx-auto p-6">
          {/* Header */}
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Edit Expense</h1>
            <p className="text-muted-foreground">
              Update your expense details
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-2 block">
                Description *
              </label>
              <Input
                placeholder="What did you spend on?"
                value={formData.description || ''}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Amount *
                </label>
                <Input
                  type="number"
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  value={formData.amount || ''}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      amount: parseFloat(e.target.value) || 0,
                    }))
                  }
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Category
                </label>
                <select
                  value={formData.category || ''}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      category: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Date *
              </label>
              <Input
                type="date"
                value={formData.date || ''}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    date: e.target.value,
                  }))
                }
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Notes
              </label>
              <textarea
                placeholder="Add any additional notes..."
                value={formData.notes || ''}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    notes: e.target.value,
                  }))
                }
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground min-h-24 resize-none"
              />
            </div>

            <div className="flex gap-3">
              <Button
                type="submit"
                disabled={loading}
                className="flex-1"
              >
                {loading ? 'Updating...' : 'Update Expense'}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => router.back()}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </ProtectedRoute>
  )
}
