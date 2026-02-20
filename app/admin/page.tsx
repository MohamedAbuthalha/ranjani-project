'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminPanel from '@/components/admin-panel'
import { Loader2 } from 'lucide-react'

export default function AdminPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = require('react').useState(false)
  const [loading, setLoading] = require('react').useState(true)

  useEffect(() => {
    // Check if user is authenticated
    const authData = localStorage.getItem('adminAuth')
    
    if (!authData) {
      // Redirect to login if not authenticated
      router.push('/admin/login')
      return
    }

    try {
      const auth = JSON.parse(authData)
      // Check if token is still valid (basic check)
      if (auth.token && auth.username) {
        setIsAuthenticated(true)
      } else {
        router.push('/admin/login')
      }
    } catch (error) {
      router.push('/admin/login')
    }

    setLoading(false)
  }, [router])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-amber-600" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-muted-foreground">Redirecting to login...</p>
      </div>
    )
  }

  return <AdminPanel />
}
