'use client'

import { useEffect } from 'react'
import { useNoticeStore } from '@/stores/noticeStore'

const SHOW_FOR_MS = 5000

// Mounted once in the app shell; read out by screen readers as it appears
export function Notice() {
  const { message, clear } = useNoticeStore()
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(clear, SHOW_FOR_MS)
    return () => clearTimeout(timer)
  }, [message, clear])

  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-[90px] z-[60] flex justify-center px-4 md:bottom-8">
      {message && <p className="max-w-[440px] rounded-xl bg-accent px-4 py-3 text-center font-semibold text-black shadow-lg">{message}</p>}
    </div>
  )
}
