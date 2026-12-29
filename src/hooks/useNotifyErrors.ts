'use client'

import { useNoticeStore } from '@/stores/noticeStore'
import { useErrorMessage } from './useErrorMessage'

/** Runs a fire-and-forget action and shows its failure, if any, as a notice */
export function useNotifyErrors() {
  const errorMessage = useErrorMessage()
  const show = useNoticeStore((state) => state.show)
  return (action: Promise<unknown>) => void action.catch((err) => show(errorMessage(err)))
}
