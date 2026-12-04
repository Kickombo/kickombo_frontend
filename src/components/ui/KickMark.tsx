import { KickIcon } from '@/components/icons/KickIcon'

// The mark with our volley player in place of the "K" (Possible, 2026-11-30); swings when its link is hovered
export function KickMark({ size = 40 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, borderRadius: Math.round(size * 0.3) }}
      className="inline-flex items-center justify-center bg-accent text-black"
    >
      <KickIcon size={Math.round(size * 0.68)} />
    </span>
  )
}
