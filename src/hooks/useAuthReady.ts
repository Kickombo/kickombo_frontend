'use client'

import { useEffect, useState } from 'react'
import { useAuthStore } from '@/stores/authStore'

/**
 * True once the saved sign-in has been read from storage. Until then the
 * store looks signed out, so pages must not redirect to /login before this.
 */
export function useAuthReady(): boolean {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (useAuthStore.persist.hasHydrated()) setReady(true)
    return useAuthStore.persist.onFinishHydration(() => setReady(true))
  }, [])

  return ready
}
