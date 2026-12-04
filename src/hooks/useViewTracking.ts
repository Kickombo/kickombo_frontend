'use client'

import { useEffect, useRef } from 'react'
import { viewQueue } from '@/lib/views/ViewQueue'

const VISIBLE_SHARE = 0.5
const VISIBLE_FOR_MS = 1000

/** Queues a kick as seen once at least half of it has stayed on screen for a second (decision V1) */
export function useViewTracking<T extends HTMLElement>(kickId: string, enabled: boolean) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!enabled || !element || typeof IntersectionObserver === 'undefined') return
    let timer: ReturnType<typeof setTimeout> | undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && entry.intersectionRatio >= VISIBLE_SHARE) {
          timer ??= setTimeout(() => {
            viewQueue.add(kickId)
            observer.disconnect()
          }, VISIBLE_FOR_MS)
        } else if (timer) {
          clearTimeout(timer)
          timer = undefined
        }
      },
      { threshold: VISIBLE_SHARE }
    )
    observer.observe(element)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [kickId, enabled])

  return ref
}
