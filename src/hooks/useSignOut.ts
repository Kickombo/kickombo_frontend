'use client'

import { useRouter } from 'next/navigation'
import { authApi } from '@/lib/api'
import { useAuthStore } from '@/stores/authStore'

/** Signs this device out on the server, then locally, then goes home */
export function useSignOut() {
  const logout = useAuthStore((state) => state.logout)
  const router = useRouter()

  return async () => {
    // Best effort: an expired or already revoked session is signed out anyway
    await authApi.logout().catch(() => undefined)
    logout()
    router.push('/')
  }
}
