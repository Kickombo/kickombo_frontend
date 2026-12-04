import { create } from 'zustand'

// One short message at the bottom of the screen (e.g. "You're going a bit fast"), cleared after a few seconds
interface NoticeState {
  message: string | null
  show: (message: string) => void
  clear: () => void
}

export const useNoticeStore = create<NoticeState>()((set) => ({
  message: null,
  show: (message) => set({ message }),
  clear: () => set({ message: null }),
}))
