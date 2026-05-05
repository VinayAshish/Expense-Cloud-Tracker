'use client'

import { useToastStore } from '@/lib/toast'
import { useEffect, useState } from 'react'
import { Toast } from './toast'

export function ToastProvider() {
  const [mounted, setMounted] = useState(false)
  const toasts = useToastStore((state) => state.toasts)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} />
      ))}
    </div>
  )
}
