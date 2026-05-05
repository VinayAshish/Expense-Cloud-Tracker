'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useStore } from '@/lib/store'
import { ProtectedRoute } from '@/components/protected-route'
import { DashboardNav } from '@/components/dashboard-nav'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { AlertCircle, CheckCircle, Upload, Image } from 'lucide-react'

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

export default function AddExpensePage() {
  const router = useRouter()
  const addExpense = useStore((state) => state.addExpense)
  const user = useStore((state) => state.user)
  
  const [formData, setFormData] = useState({
    merchant: '',
    amount: '',
    category: 'Food & Dining',
    date: new Date().toISOString().split('T')[0],
    description: '',
    tags: '',
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [receiptFile, setReceiptFile] = useState<File | null>(null)
  const [receiptPreview, setReceiptPreview] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please upload an image file')
        return
      }
      if (file.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB')
        return
      }
      setReceiptFile(file)
      const reader = new FileReader()
      reader.onload = (event) => {
        setReceiptPreview(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      if (!formData.merchant || !formData.amount || !formData.category) {
        setError('Please fill in all required fields')
        return
      }

      const amount = parseFloat(formData.amount)
      if (isNaN(amount) || amount <= 0) {
        setError('Please enter a valid amount')
        return
      }

      addExpense({
        merchant: formData.merchant,
        amount,
        category: formData.category,
        date: formData.date,
        description: formData.description,
        tags: formData.tags ? formData.tags.split(',').map(t => t.trim()) : [],
      })

      setSuccess(true)
      setTimeout(() => {
        router.push('/dashboard')
      }, 1500)
    } finally {
      setIsLoading(false)
    }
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
            <h1 className="text-4xl font-bold mb-2">Add New Expense</h1>
            <p className="text-muted-foreground mb-8">Track your spending</p>

            <div className="max-w-2xl">
              <Card className="backdrop-blur-sm p-8">
                {success && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-6 p-4 bg-green-500/10 border border-green-500/50 rounded-lg flex gap-3 items-center"
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <p className="text-sm text-green-600 dark:text-green-400">Expense added successfully!</p>
                  </motion.div>
                )}

                {error && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-6 p-4 bg-destructive/10 border border-destructive/50 rounded-lg flex gap-3 items-center"
                  >
                    <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                    <p className="text-sm text-destructive">{error}</p>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Merchant */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <label className="block text-sm font-semibold mb-2">Merchant/Store Name *</label>
                    <Input
                      type="text"
                      name="merchant"
                      placeholder="e.g., Starbucks, Amazon, Pharmacy"
                      value={formData.merchant}
                      onChange={handleChange}
                      disabled={isLoading}
                      className="w-full"
                    />
                  </motion.div>

                  {/* Amount */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                  >
                    <label className="block text-sm font-semibold mb-2">Amount ({user?.currency}) *</label>
                    <Input
                      type="number"
                      name="amount"
                      placeholder="0.00"
                      step="0.01"
                      value={formData.amount}
                      onChange={handleChange}
                      disabled={isLoading}
                      className="w-full"
                    />
                  </motion.div>

                  {/* Category */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <label className="block text-sm font-semibold mb-2">Category *</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      disabled={isLoading}
                      className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </motion.div>

                  {/* Date */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                  >
                    <label className="block text-sm font-semibold mb-2">Date *</label>
                    <Input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      disabled={isLoading}
                      className="w-full"
                    />
                  </motion.div>

                  {/* Description */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <label className="block text-sm font-semibold mb-2">Description (Optional)</label>
                    <textarea
                      name="description"
                      placeholder="Add notes about this expense..."
                      value={formData.description}
                      onChange={handleChange}
                      disabled={isLoading}
                      rows={4}
                      className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </motion.div>

                  {/* Tags */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                  >
                    <label className="block text-sm font-semibold mb-2">Tags (Optional)</label>
                    <Input
                      type="text"
                      name="tags"
                      placeholder="e.g., work, business, shopping (separate with commas)"
                      value={formData.tags}
                      onChange={handleChange}
                      disabled={isLoading}
                      className="w-full"
                    />
                  </motion.div>

                  {/* Receipt Upload */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.38 }}
                  >
                    <label className="block text-sm font-semibold mb-3">Receipt/Bill (Optional)</label>
                    <div className="space-y-3">
                      <div className="relative">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          disabled={isLoading}
                          className="hidden"
                          id="receipt-upload"
                        />
                        <label
                          htmlFor="receipt-upload"
                          className="flex items-center justify-center gap-3 w-full px-4 py-8 border-2 border-dashed border-border rounded-lg hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer group"
                        >
                          <Upload className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                          <div className="text-center">
                            <p className="font-semibold text-sm">Click to upload receipt</p>
                            <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 5MB</p>
                          </div>
                        </label>
                      </div>
                      
                      {receiptPreview && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="relative"
                        >
                          <div className="relative rounded-lg overflow-hidden border border-border bg-muted/30">
                            <img
                              src={receiptPreview}
                              alt="Receipt preview"
                              className="w-full h-48 object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                setReceiptFile(null)
                                setReceiptPreview('')
                              }}
                              className="absolute top-2 right-2 bg-destructive text-white rounded-full p-1 hover:bg-destructive/80 transition-colors"
                            >
                              ✕
                            </button>
                          </div>
                          <p className="text-xs text-muted-foreground mt-2">
                            {receiptFile?.name}
                          </p>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="pt-4"
                  >
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-lg transition-all"
                    >
                      {isLoading ? 'Adding Expense...' : 'Add Expense'}
                    </Button>
                  </motion.div>
                </form>
              </Card>
            </div>
          </motion.div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
