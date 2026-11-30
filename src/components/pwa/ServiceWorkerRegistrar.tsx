'use client'

import { useEffect } from 'react'

// Registers the service worker in production builds. In development it removes any left from a
// production run on this address, so it can't serve stale files while coding
export function ServiceWorkerRegistrar() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return
    if (process.env.NODE_ENV !== 'production') {
      void navigator.serviceWorker.getRegistrations().then((all) => all.forEach((r) => void r.unregister()))
      return
    }
    void navigator.serviceWorker.register(`/sw.js?v=${process.env.NEXT_PUBLIC_APP_VERSION}`).catch(() => undefined)
  }, [])
  return null
}
