import { create } from 'zustand'
import type { ReportTarget } from '@/lib/api'
import type { UserSummary } from '@/types/kick'

// The report dialog: what's being reported, and whose it is (to offer block or mute after)
interface ReportState {
  target: ReportTarget | null
  person: Pick<UserSummary, 'id' | 'username'> | null
  open: (target: ReportTarget, person: Pick<UserSummary, 'id' | 'username'>) => void
  close: () => void
}

export const useReportStore = create<ReportState>()((set) => ({
  target: null,
  person: null,
  open: (target, person) => set({ target, person }),
  close: () => set({ target: null, person: null }),
}))
