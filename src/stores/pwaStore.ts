import { create } from 'zustand'

/** The browser's install offer (Chrome, Edge, Android); not in TypeScript's DOM types yet */
export interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

// Installing and updating the app (frontend plan 0003, A3 and A4)
interface PwaState {
  installPrompt: InstallPromptEvent | null
  waitingWorker: ServiceWorker | null
  iosStepsOpen: boolean
  setInstallPrompt: (event: InstallPromptEvent | null) => void
  setWaitingWorker: (worker: ServiceWorker | null) => void
  setIosStepsOpen: (open: boolean) => void
}

export const usePwaStore = create<PwaState>()((set) => ({
  installPrompt: null,
  waitingWorker: null,
  iosStepsOpen: false,
  setInstallPrompt: (installPrompt) => set({ installPrompt }),
  setWaitingWorker: (waitingWorker) => set({ waitingWorker }),
  setIosStepsOpen: (iosStepsOpen) => set({ iosStepsOpen }),
}))
