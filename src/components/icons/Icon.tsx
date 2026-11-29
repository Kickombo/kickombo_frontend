import { ICON_PATHS, IconName } from './paths'

interface IconProps {
  name: IconName
  size?: number
  strokeWidth?: number
  className?: string
}

// Decorative line icon; the control that holds it carries the accessible name
export function Icon({ name, size = 20, strokeWidth = 1.8, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  )
}
