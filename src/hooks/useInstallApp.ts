'use client'

import { useSyncExternalStore } from 'react'
import { usePwaStore } from '@/stores/pwaStore'

const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
const isInstalled = () => window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true
const iosNeedsSteps = () => isIos() && !isInstalled()

/** Whether "Install app" makes sense here, and what it does: the browser's offer, or the iPhone steps */
export function useInstallApp() {
  const { installPrompt, setInstallPrompt, setIosStepsOpen } = usePwaStore()
  const ios = useSyncExternalStore(() => () => undefined, iosNeedsSteps, () => false)

  return {
    available: Boolean(installPrompt) || ios,
    install: async () => {
      if (installPrompt) {
        await installPrompt.prompt()
        await installPrompt.userChoice
        setInstallPrompt(null) // the browser offers once
      } else if (ios) {
        setIosStepsOpen(true)
      }
    },
  }
}
