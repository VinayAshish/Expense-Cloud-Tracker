'use client'

import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useStore } from '@/lib/store'
import {
  BarChart3,
  Home,
  PlusCircle,
  Receipt,
  Zap,
  MessageSquare,
  BookOpen,
  Settings,
  LogOut,
  Moon,
  Sun,
  HelpCircle,
} from 'lucide-react'
import { Button } from './ui/button'

export function DashboardNav() {
  const router = useRouter()
  const pathname = usePathname()
  const logout = useStore((state) => state.logout)
  const darkMode = useStore((state) => state.darkMode)
  const toggleDarkMode = useStore((state) => state.toggleDarkMode)
  const user = useStore((state) => state.user)

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: Home },
    { label: 'Add Expense', href: '/dashboard/add-expense', icon: PlusCircle },
    { label: 'All Expenses', href: '/dashboard/expenses', icon: Receipt },
    { label: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
    { label: 'OCR Scanner', href: '/dashboard/ocr', icon: Receipt },
    { label: 'Budgets', href: '/dashboard/budgets', icon: Zap },
    { label: 'Chatbot', href: '/dashboard/chatbot', icon: MessageSquare },
    { label: 'AWS Guide', href: '/dashboard/aws-guide', icon: BookOpen },
    { label: 'Help', href: '/dashboard/help', icon: HelpCircle },
    { label: 'Settings', href: '/dashboard/settings', icon: Settings },
  ]

  return (
    <motion.nav
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed left-0 top-0 h-screen w-72 bg-gradient-to-b from-card via-card to-muted border-r border-border backdrop-blur-xl z-50"
    >
      {/* Header */}
      <div className="p-6 border-b border-border">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            ExpenseTracker
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Welcome, {user?.name}!
          </p>
        </motion.div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {navItems.map((item, index) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              <Link href={item.href}>
                <div
                  className={`relative group flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-primary/20 to-accent/20 text-primary'
                      : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-indicator"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-accent rounded-r-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              </Link>
            </motion.div>
          )
        })}
      </div>

      {/* Footer Actions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="p-4 border-t border-border space-y-3"
      >
        {/* Theme Toggle */}
        <Button
          variant="outline"
          size="sm"
          onClick={toggleDarkMode}
          className="w-full flex items-center justify-center gap-2"
        >
          {darkMode ? (
            <>
              <Sun className="w-4 h-4" />
              Light Mode
            </>
          ) : (
            <>
              <Moon className="w-4 h-4" />
              Dark Mode
            </>
          )}
        </Button>

        {/* Logout */}
        <Button
          variant="destructive"
          size="sm"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </motion.div>
    </motion.nav>
  )
}
