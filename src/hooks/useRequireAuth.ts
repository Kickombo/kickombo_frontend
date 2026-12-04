'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/stores/authStore'
import { useAuthReady } from './useAuthReady'

/** The signed-in user, or null while loading; sends signed-out visitors to /login */
export function useRequireAuth() {
  const user = useAuthStore((state) => state.user)
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const ready = useAuthReady()
  const router = useRouter()

  useEffect(() => {
    if (ready && !isAuthenticated) router.replace('/login')
  }, [ready, isAuthenticated, router])

  return ready && isAuthenticated ? user : null
}
