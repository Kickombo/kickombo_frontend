import { create } from 'zustand'

// Whether the "write a kick" composer is open; any Kick button opens it
interface ComposerState {
  isOpen: boolean
  open: () => void
  close: () => void
}

export const useComposerStore = create<ComposerState>()((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}))
