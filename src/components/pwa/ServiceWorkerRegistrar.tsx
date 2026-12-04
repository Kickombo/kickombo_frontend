'use client'

import { useEffect } from 'react'
import { InstallPromptEvent, usePwaStore } from '@/stores/pwaStore'

// Registers the service worker in production builds and notices a new release waiting. In development it
// removes any worker left from a production run on this address, so it can't serve stale files while coding.
// Also keeps the browser's install offer for the "Install app" menu item
export function ServiceWorkerRegistrar() {
  const { setInstallPrompt, setWaitingWorker } = usePwaStore()

  useEffect(() => {
    const offer = (event: Event) => {
      event.preventDefault() // no browser pop-up; the menu offers it (decision A3)
      setInstallPrompt(event as InstallPromptEvent)
    }
    const installed = () => setInstallPrompt(null)
    window.addEventListener('beforeinstallprompt', offer)
    window.addEventListener('appinstalled', installed)
    return () => {
      window.removeEventListener('beforeinstallprompt', offer)
      window.removeEventListener('appinstalled', installed)
    }
  }, [setInstallPrompt])

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return
    if (process.env.NODE_ENV !== 'production') {
      void navigator.serviceWorker.getRegistrations().then((all) => all.forEach((r) => void r.unregister()))
      return
    }
    // A waiting worker is a new release; only worth saying when an older one runs this page
    const watch = (registration: ServiceWorkerRegistration) => {
      if (registration.waiting && navigator.serviceWorker.controller) setWaitingWorker(registration.waiting)
      registration.addEventListener('updatefound', () => {
        const next = registration.installing
        next?.addEventListener('statechange', () => {
          if (next.state === 'installed' && navigator.serviceWorker.controller) setWaitingWorker(next)
        })
      })
    }
    void navigator.serviceWorker.register(`/sw.js?v=${process.env.NEXT_PUBLIC_APP_VERSION}`).then(watch, () => undefined)
  }, [setWaitingWorker])

  return null
}
