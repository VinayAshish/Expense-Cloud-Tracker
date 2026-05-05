'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useStore } from '@/lib/store'

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const isAuthenticated = useStore((state) => state.isAuthenticated)
  const [mounted, setMounted] = useState(false)
  const [hasChecked, setHasChecked] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Give persist middleware time to hydrate from localStorage
    const timer = setTimeout(() => {
      setHasChecked(true)
      // Check again after hydration is likely complete
      const checkAuth = useStore.getState().isAuthenticated
      if (!checkAuth) {
        router.push('/login')
      }
    }, 200)
    return () => clearTimeout(timer)
  }, [router])

  // Don't render anything until we've checked auth
  if (!mounted || !hasChecked) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="animate-spin">
          <div className="h-12 w-12 border-4 border-primary border-t-transparent rounded-full"></div>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return <>{children}</>
}
