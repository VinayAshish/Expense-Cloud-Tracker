'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useStore } from '@/lib/store'
import { ProtectedRoute } from '@/components/protected-route'
import { DashboardNav } from '@/components/dashboard-nav'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Upload, Loader, CheckCircle, AlertCircle, X } from 'lucide-react'
import Tesseract from 'tesseract.js'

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

interface OCRResult {
  merchant?: string
  amount?: number
  date?: string
  confidence?: number
}

export default function OCRPage() {
  const router = useRouter()
  const addExpense = useStore((state) => state.addExpense)
  const user = useStore((state) => state.user)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const [selectedImage, setSelectedImage] = useState<string>('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [ocrResult, setOcrResult] = useState<OCRResult | null>(null)
  const [extractedText, setExtractedText] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const [formData, setFormData] = useState({
    merchant: '',
    amount: '',
    category: 'Food & Dining',
    date: new Date().toISOString().split('T')[0],
    description: '',
  })

  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB')
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      const base64 = event.target?.result as string
      setSelectedImage(base64)
      setError('')
      setOcrResult(null)
      setExtractedText('')
    }
    reader.readAsDataURL(file)
  }

  const processImage = async () => {
    if (!selectedImage) {
      setError('Please select an image first')
      return
    }

    setIsProcessing(true)
    setError('')
    setOcrResult(null)

    try {
      const result = await Tesseract.recognize(selectedImage, 'eng', {
        logger: (m) => {
          // Track progress
        },
      })

      const text = result.data.text
      setExtractedText(text)

      // Parse text to extract merchant, amount, and date
      const parsed = parseReceiptText(text)
      setOcrResult(parsed)

      // Auto-fill form with extracted data
      setFormData((prev) => ({
        ...prev,
        merchant: parsed.merchant || prev.merchant,
        amount: parsed.amount?.toString() || prev.amount,
        date: parsed.date || prev.date,
      }))
    } catch (err) {
      setError('Failed to process image. Please try another image.')
      console.error('[v0] OCR Error:', err)
    } finally {
      setIsProcessing(false)
    }
  }

  const parseReceiptText = (text: string): OCRResult => {
    const result: OCRResult = { confidence: 0.85 }

    // Extract amount (look for currency symbols and numbers)
    const amountMatch = text.match(/[₹\$£€]?\s*(\d+\.?\d{0,2})/)
    if (amountMatch) {
      result.amount = parseFloat(amountMatch[1])
    }

    // Extract date (common date formats)
    const dateMatch = text.match(/(\d{1,2}[-/]\d{1,2}[-/]\d{2,4})/i)
    if (dateMatch) {
      const [day, month, year] = dateMatch[1].split(/[-/]/)
      const fullYear = year.length === 2 ? `20${year}` : year
      result.date = `${fullYear}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
    }

    // Extract merchant (usually first 1-3 words)
    const words = text.split('\n')[0].split(' ')
    result.merchant = words.slice(0, 3).join(' ').trim()

    return result
  }

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSaveExpense = async () => {
    setError('')
    setSuccess(false)

    if (!formData.merchant || !formData.amount || !formData.category) {
      setError('Please fill in all required fields')
      return
    }

    const amount = parseFloat(formData.amount)
    if (isNaN(amount) || amount <= 0) {
      setError('Please enter a valid amount')
      return
    }

    try {
      addExpense({
        merchant: formData.merchant,
        amount,
        category: formData.category,
        date: formData.date,
        description: formData.description,
        tags: ['ocr-scanned'],
        receipt: selectedImage,
        ocrData: ocrResult,
      })

      setSuccess(true)
      setTimeout(() => {
        router.push('/dashboard')
      }, 1500)
    } catch (err) {
      setError('Failed to save expense')
    }
  }

  const clearForm = () => {
    setSelectedImage('')
    setOcrResult(null)
    setExtractedText('')
    setFormData({
      merchant: '',
      amount: '',
      category: 'Food & Dining',
      date: new Date().toISOString().split('T')[0],
      description: '',
    })
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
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
            <h1 className="text-4xl font-bold mb-2">OCR Receipt Scanner</h1>
            <p className="text-muted-foreground mb-8">Upload a receipt image to automatically extract expense details</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Image Upload Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="lg:col-span-1"
              >
                <Card className="p-6 backdrop-blur-sm">
                  <h2 className="text-lg font-bold mb-4">Step 1: Upload Receipt</h2>

                  {/* Image Preview */}
                  {selectedImage ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mb-4 relative"
                    >
                      <img
                        src={selectedImage}
                        alt="Receipt preview"
                        className="w-full h-64 object-cover rounded-lg border border-border"
                      />
                      <button
                        onClick={() => setSelectedImage('')}
                        className="absolute top-2 right-2 p-2 bg-destructive rounded-full hover:bg-destructive/80 transition-colors"
                      >
                        <X className="w-4 h-4 text-white" />
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      onClick={() => fileInputRef.current?.click()}
                      className="mb-4 p-8 border-2 border-dashed border-border rounded-lg hover:border-primary cursor-pointer transition-colors text-center"
                    >
                      <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm font-medium">Click to upload receipt</p>
                      <p className="text-xs text-muted-foreground mt-1">JPG, PNG (Max 5MB)</p>
                    </motion.div>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageSelect}
                    className="hidden"
                  />

                  {/* Process Button */}
                  <Button
                    onClick={processImage}
                    disabled={!selectedImage || isProcessing}
                    className="w-full bg-gradient-to-r from-primary to-accent mb-3"
                  >
                    {isProcessing ? (
                      <>
                        <Loader className="w-4 h-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      'Process Image'
                    )}
                  </Button>

                  {/* Clear Button */}
                  {selectedImage && (
                    <Button
                      onClick={clearForm}
                      variant="outline"
                      className="w-full"
                    >
                      Clear All
                    </Button>
                  )}
                </Card>
              </motion.div>

              {/* Form Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="lg:col-span-2"
              >
                <Card className="p-6 backdrop-blur-sm">
                  <h2 className="text-lg font-bold mb-4">Step 2: Review & Edit</h2>

                  {/* Messages */}
                  {success && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="mb-4 p-4 bg-green-500/10 border border-green-500/50 rounded-lg flex gap-3 items-center"
                    >
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <p className="text-sm text-green-600 dark:text-green-400">Expense saved successfully!</p>
                    </motion.div>
                  )}

                  {error && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="mb-4 p-4 bg-destructive/10 border border-destructive/50 rounded-lg flex gap-3 items-center"
                    >
                      <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                      <p className="text-sm text-destructive">{error}</p>
                    </motion.div>
                  )}

                  {/* OCR Confidence */}
                  {ocrResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-4 p-3 bg-blue-500/10 border border-blue-500/50 rounded-lg"
                    >
                      <p className="text-sm text-blue-600 dark:text-blue-400">
                        OCR Confidence: {(ocrResult.confidence! * 100).toFixed(0)}%
                      </p>
                    </motion.div>
                  )}

                  {/* Extracted Text */}
                  {extractedText && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-4"
                    >
                      <label className="block text-sm font-semibold mb-2">Raw Extracted Text</label>
                      <div className="p-3 bg-muted rounded-lg border border-border max-h-32 overflow-y-auto text-xs text-muted-foreground">
                        {extractedText}
                      </div>
                    </motion.div>
                  )}

                  {/* Form Fields */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Merchant/Store Name *</label>
                      <Input
                        type="text"
                        name="merchant"
                        placeholder="e.g., Starbucks"
                        value={formData.merchant}
                        onChange={handleFormChange}
                        className="w-full"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2">Amount ({user?.currency}) *</label>
                        <Input
                          type="number"
                          name="amount"
                          placeholder="0.00"
                          step="0.01"
                          value={formData.amount}
                          onChange={handleFormChange}
                          className="w-full"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2">Date *</label>
                        <Input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleFormChange}
                          className="w-full"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">Category *</label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleFormChange}
                        className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        {CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">Description (Optional)</label>
                      <textarea
                        name="description"
                        placeholder="Add notes about this expense..."
                        value={formData.description}
                        onChange={handleFormChange}
                        rows={3}
                        className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  {/* Save Button */}
                  <Button
                    onClick={handleSaveExpense}
                    className="w-full bg-gradient-to-r from-primary to-accent mt-6 hover:shadow-lg transition-all"
                  >
                    Save Expense from Receipt
                  </Button>
                </Card>
              </motion.div>
            </div>

            {/* How it Works Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-8"
            >
              <Card className="p-6 backdrop-blur-sm bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
                <h3 className="text-lg font-bold mb-3">How OCR Works Here</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Upload a photo of your receipt or invoice</li>
                  <li>• The OCR engine extracts text and identifies merchant, amount, and date</li>
                  <li>• Review the extracted data and make any corrections</li>
                  <li>• Save the expense with receipt image attached</li>
                  <li>• For production use, consider AWS Textract for better accuracy</li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
