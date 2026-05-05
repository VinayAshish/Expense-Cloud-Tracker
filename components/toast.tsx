'use client'

import { Toast as ToastType, useToastStore } from '@/lib/toast'
import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Info, X, AlertTriangle } from 'lucide-react'

interface ToastProps {
  toast: ToastType
}

export function Toast({ toast }: ToastProps) {
  const removeToast = useToastStore((state) => state.removeToast)

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-green-500" />,
    error: <AlertCircle className="w-5 h-5 text-red-500" />,
    info: <Info className="w-5 h-5 text-blue-500" />,
    warning: <AlertTriangle className="w-5 h-5 text-yellow-500" />,
  }

  const bgColors = {
    success: 'bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-900',
    error: 'bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-900',
    info: 'bg-blue-50 border-blue-200 dark:bg-blue-950/20 dark:border-blue-900',
    warning: 'bg-yellow-50 border-yellow-200 dark:bg-yellow-950/20 dark:border-yellow-900',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className={`flex items-start gap-3 p-4 rounded-lg border backdrop-blur-sm ${bgColors[toast.type]} max-w-sm`}
    >
      <div className="flex-shrink-0 mt-0.5">{icons[toast.type]}</div>
      <div className="flex-1">
        <p className="font-medium text-sm">{toast.title}</p>
        {toast.description && (
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
            {toast.description}
          </p>
        )}
      </div>
      <button
        onClick={() => removeToast(toast.id)}
        className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  )
}
