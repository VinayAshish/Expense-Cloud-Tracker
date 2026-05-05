'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  HelpCircle, 
  Lock, 
  Image, 
  BarChart3, 
  MessageSquare, 
  Cloud,
  Zap,
  DollarSign,
  Eye,
  Download
} from 'lucide-react'
import Link from 'next/link'

const features = [
  {
    icon: DollarSign,
    title: 'Add Expenses',
    description: 'Track your daily expenses with categories, notes, and receipts.',
    link: '/dashboard/add-expense'
  },
  {
    icon: Eye,
    title: 'View All Expenses',
    description: 'See a comprehensive list of all your expenses with filters and search.',
    link: '/dashboard/expenses'
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Dynamic charts showing spending trends, monthly/yearly comparisons, and insights.',
    link: '/dashboard/analytics'
  },
  {
    icon: Image,
    title: 'Receipt Scanner (OCR)',
    description: 'Upload receipt images and automatically extract merchant, amount, and date.',
    link: '/dashboard/ocr'
  },
  {
    icon: Lock,
    title: 'Budget Tracking',
    description: 'Set monthly budgets, track spending, and get alerts when approaching limits.',
    link: '/dashboard/budgets'
  },
  {
    icon: MessageSquare,
    title: 'Chatbot Guide',
    description: 'Learn how to train and integrate your own chatbot with the app.',
    link: '/dashboard/chatbot'
  },
  {
    icon: Cloud,
    title: 'AWS Implementation Guide',
    description: 'Comprehensive guide on implementing AWS services (Textract, S3, Lambda, etc.).',
    link: '/dashboard/aws-guide'
  },
  {
    icon: Zap,
    title: 'Settings',
    description: 'Customize currency, theme, notifications, and account preferences.',
    link: '/dashboard/settings'
  }
]

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold">Help & Features Guide</h1>
          </div>
          <p className="text-xl text-muted-foreground">Everything you need to know about ExpenseTracker</p>
        </div>

        {/* Demo Account Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-primary/10 border border-primary/30 rounded-lg p-6 mb-8"
        >
          <h2 className="text-lg font-semibold mb-2">Demo Account</h2>
          <p className="text-foreground mb-3">Try out the app with these credentials:</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Email:</p>
              <p className="font-mono font-semibold">demo@example.com</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Password:</p>
              <p className="font-mono font-semibold">password123</p>
            </div>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link href={feature.link}>
                  <Card className="h-full p-6 hover:border-primary/50 transition-colors cursor-pointer group">
                    <Icon className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </Card>
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="grid gap-4">
            <Card className="p-6">
              <h3 className="font-semibold mb-2">Where is my data stored?</h3>
              <p className="text-muted-foreground">All your data is stored locally in your browser using localStorage. No data is sent to external servers. Clear your browser data to reset your account.</p>
            </Card>
            
            <Card className="p-6">
              <h3 className="font-semibold mb-2">How does OCR work?</h3>
              <p className="text-muted-foreground">We use Tesseract.js to process images locally in your browser. Upload a receipt image, and the system will extract text including merchant name, amount, and date. You can edit the extracted data before saving.</p>
            </Card>
            
            <Card className="p-6">
              <h3 className="font-semibold mb-2">Can I export my data?</h3>
              <p className="text-muted-foreground">Yes! Visit the Settings page to export your expenses as CSV or PDF for use in spreadsheets or accounting software.</p>
            </Card>
            
            <Card className="p-6">
              <h3 className="font-semibold mb-2">How do I set up the chatbot?</h3>
              <p className="text-muted-foreground">The Chatbot Guide page has detailed instructions for integrating OpenAI, Anthropic Claude, or other LLM providers. The guide includes code snippets and security best practices.</p>
            </Card>
            
            <Card className="p-6">
              <h3 className="font-semibold mb-2">What about AWS integration?</h3>
              <p className="text-muted-foreground">The AWS Implementation Guide provides comprehensive instructions for deploying with AWS services (Textract, S3, Lambda, Cognito, RDS). This is for production deployment guidance.</p>
            </Card>
          </div>
        </motion.div>

        {/* Getting Started */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 p-8 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border border-primary/20"
        >
          <h2 className="text-2xl font-bold mb-4">Getting Started</h2>
          <ol className="space-y-3 text-foreground">
            <li><strong>1. Start on Dashboard:</strong> View your spending overview and quick stats.</li>
            <li><strong>2. Add Expense:</strong> Manually enter expenses or use OCR to scan receipts.</li>
            <li><strong>3. View Analytics:</strong> Check trends, comparisons, and insights.</li>
            <li><strong>4. Set Budgets:</strong> Create category budgets and track spending.</li>
            <li><strong>5. Configure Settings:</strong> Set preferences and export data.</li>
          </ol>
        </motion.div>
      </motion.div>
    </div>
  )
}
