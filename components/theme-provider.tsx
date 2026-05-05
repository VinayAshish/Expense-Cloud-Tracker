'use client'

import { useEffect, useState } from 'react'
import { useStore } from '@/lib/store'

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const darkMode = useStore((state) => state.darkMode)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const html = document.documentElement
    if (darkMode) {
      html.classList.add('dark')
      document.documentElement.style.colorScheme = 'dark'
    } else {
      html.classList.remove('dark')
      document.documentElement.style.colorScheme = 'light'
    }
  }, [darkMode, mounted])

  return <>{children}</>
}
