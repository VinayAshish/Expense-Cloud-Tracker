import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Expense {
  id: string
  amount: number
  category: string
  merchant: string
  date: string
  description: string
  tags: string[]
  receipt?: string // base64 image
  ocrData?: {
    merchant?: string
    amount?: number
    date?: string
    confidence?: number
  }
}

export interface Budget {
  categoryName: string
  limit: number
  spent: number
  month: string // YYYY-MM
}

export interface User {
  id: string
  name: string
  email: string
  currency: string
  joinDate: string
}

export interface RecurringExpense {
  id: string
  amount: number
  category: string
  merchant: string
  frequency: 'daily' | 'weekly' | 'monthly' | 'yearly'
  startDate: string
  endDate?: string
  active: boolean
}

interface AppStore {
  // Auth
  isAuthenticated: boolean
  user: User | null
  login: (email: string, password: string) => boolean
  register: (name: string, email: string, password: string) => boolean
  logout: () => void

  // Expenses
  expenses: Expense[]
  addExpense: (expense: Omit<Expense, 'id'>) => void
  updateExpense: (id: string, expense: Partial<Expense>) => void
  deleteExpense: (id: string) => void
  getExpensesByMonth: (month: string) => Expense[]
  getExpensesByCategory: (category: string) => Expense[]

  // Budgets
  budgets: Budget[]
  setBudget: (categoryName: string, limit: number, month: string) => void
  getBudgetStatus: (categoryName: string, month: string) => { spent: number; limit: number; percentage: number }

  // Recurring Expenses
  recurringExpenses: RecurringExpense[]
  addRecurringExpense: (expense: Omit<RecurringExpense, 'id'>) => void
  updateRecurringExpense: (id: string, expense: Partial<RecurringExpense>) => void
  deleteRecurringExpense: (id: string) => void

  // Settings
  darkMode: boolean
  toggleDarkMode: () => void
}

export const useStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Auth
      isAuthenticated: false,
      user: null,

      login: (email: string, password: string) => {
        // Simulate login - check stored credentials
        const stored = localStorage.getItem(`user_${email}`)
        if (stored) {
          const userData = JSON.parse(stored)
          if (userData.password === password) {
            set({
              isAuthenticated: true,
              user: {
                id: userData.id,
                name: userData.name,
                email: userData.email,
                currency: userData.currency || '₹',
                joinDate: userData.joinDate,
              },
            })
            return true
          }
        }
        return false
      },

      register: (name: string, email: string, password: string) => {
        const existing = localStorage.getItem(`user_${email}`)
        if (existing) return false

        const userId = `user_${Date.now()}`
        const userData = {
          id: userId,
          name,
          email,
          password, // In production, this would be hashed
          currency: '₹',
          joinDate: new Date().toISOString().split('T')[0],
        }

        localStorage.setItem(`user_${email}`, JSON.stringify(userData))

        set({
          isAuthenticated: true,
          user: {
            id: userId,
            name,
            email,
            currency: '₹',
            joinDate: userData.joinDate,
          },
        })
        return true
      },

      logout: () => {
        set({ isAuthenticated: false, user: null, expenses: [], budgets: [] })
      },

      // Expenses
      expenses: [],

      addExpense: (expense) => {
        const newExpense: Expense = {
          ...expense,
          id: `exp_${Date.now()}`,
        }
        set((state) => ({ expenses: [...state.expenses, newExpense] }))
      },

      updateExpense: (id, updates) => {
        set((state) => ({
          expenses: state.expenses.map((exp) =>
            exp.id === id ? { ...exp, ...updates } : exp
          ),
        }))
      },

      deleteExpense: (id) => {
        set((state) => ({
          expenses: state.expenses.filter((exp) => exp.id !== id),
        }))
      },

      getExpensesByMonth: (month) => {
        return get().expenses.filter((exp) => exp.date.startsWith(month))
      },

      getExpensesByCategory: (category) => {
        return get().expenses.filter((exp) => exp.category === category)
      },

      // Budgets
      budgets: [],

      setBudget: (categoryName, limit, month) => {
        set((state) => {
          const existing = state.budgets.find(
            (b) => b.categoryName === categoryName && b.month === month
          )
          if (existing) {
            return {
              budgets: state.budgets.map((b) =>
                b.categoryName === categoryName && b.month === month
                  ? { ...b, limit }
                  : b
              ),
            }
          }
          return {
            budgets: [
              ...state.budgets,
              { categoryName, limit, spent: 0, month },
            ],
          }
        })
      },

      getBudgetStatus: (categoryName, month) => {
        const budget = get().budgets.find(
          (b) => b.categoryName === categoryName && b.month === month
        )
        const spent = get()
          .getExpensesByMonth(month)
          .filter((exp) => exp.category === categoryName)
          .reduce((sum, exp) => sum + exp.amount, 0)

        return {
          spent,
          limit: budget?.limit || 0,
          percentage: budget?.limit ? (spent / budget.limit) * 100 : 0,
        }
      },

      // Recurring Expenses
      recurringExpenses: [],

      addRecurringExpense: (expense) => {
        const newExpense: RecurringExpense = {
          ...expense,
          id: `rec_${Date.now()}`,
        }
        set((state) => ({ recurringExpenses: [...state.recurringExpenses, newExpense] }))
      },

      updateRecurringExpense: (id, updates) => {
        set((state) => ({
          recurringExpenses: state.recurringExpenses.map((exp) =>
            exp.id === id ? { ...exp, ...updates } : exp
          ),
        }))
      },

      deleteRecurringExpense: (id) => {
        set((state) => ({
          recurringExpenses: state.recurringExpenses.filter((exp) => exp.id !== id),
        }))
      },

      // Settings
      darkMode: false,
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
    }),
    {
      name: 'expense-tracker-store',
      storage: typeof window !== 'undefined' ? localStorage : undefined,
    }
  )
)
