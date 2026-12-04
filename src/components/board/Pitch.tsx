import { forwardRef } from 'react'

// The concept's pitch, drawn horizontally (own goal on the left): touchlines, halfway line, centre circle, both boxes
export const Pitch = forwardRef<HTMLDivElement, { children: React.ReactNode; className?: string }>(function Pitch({ children, className = '' }, ref) {
  const line = 'absolute border-2 border-white/35'
  return (
    <div ref={ref} className={`relative aspect-[9/5] w-full overflow-hidden bg-pitch ${className}`}>
      <div aria-hidden="true">
        <div className={`${line} inset-[4%]`} />
        <div className={`${line} inset-y-[4%] left-1/2 w-0 border-y-0 border-r-0`} />
        <div className={`${line} left-1/2 top-1/2 aspect-square h-[26%] -translate-x-1/2 -translate-y-1/2 rounded-full`} />
        <div className={`${line} left-[4%] top-[30%] h-[40%] w-[11%] border-l-0`} />
        <div className={`${line} right-[4%] top-[30%] h-[40%] w-[11%] border-r-0`} />
      </div>
      {children}
    </div>
  )
})

/** Where a slot sits inside the pitch's lines (they're inset 4%), as CSS */
export const slotPosition = (x: number, y: number) => ({ left: `${4 + x * 92}%`, top: `${4 + y * 92}%` })
