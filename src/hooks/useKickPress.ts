'use client'

import { useRef, useState } from 'react'

const SWING_MS = 900

/** Plays the Kick icon's swing on press (phones have no hover): spread the result onto the button */
export function useKickPress() {
  const [kicking, setKicking] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  return {
    'data-kicking': kicking || undefined,
    onPointerDown: () => {
      clearTimeout(timer.current)
      setKicking(true)
      timer.current = setTimeout(() => setKicking(false), SWING_MS)
    },
  }
}
