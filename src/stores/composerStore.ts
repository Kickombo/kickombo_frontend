import { create } from 'zustand'
import type { QuotedKick } from '@/types/kick'

// Whether the "write a kick" composer is open, and the kick being quoted if any
interface ComposerState {
  isOpen: boolean
  quoting: QuotedKick | null
  open: (quoting?: QuotedKick) => void
  close: () => void
}

export const useComposerStore = create<ComposerState>()((set) => ({
  isOpen: false,
  quoting: null,
  open: (quoting) => set({ isOpen: true, quoting: quoting ?? null }),
  close: () => set({ isOpen: false, quoting: null }),
}))
