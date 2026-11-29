// Initials on a colour chosen from the person's id, as in the concept, until photos exist
const COLOURS = ['#3B4A6B', '#7A3E8E', '#1F6F5C', '#8A4B1F', '#5B5F2A', '#264E86', '#7A2E3A', '#2F6B4F']

const colourFor = (id: string) => COLOURS[[...id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % COLOURS.length]

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join('')

interface AvatarProps {
  id: string
  name: string
  url?: string | null
  size?: number
}

export function Avatar({ id, name, url, size = 42 }: AvatarProps) {
  const style = { width: size, height: size, fontSize: Math.round(size * 0.33) }
  if (url) {
    // eslint-disable-next-line @next/next/no-img-element -- user uploads come from any storage host
    return <img src={url} alt="" style={style} className="shrink-0 rounded-full object-cover" />
  }
  return (
    <span
      aria-hidden="true"
      style={{ ...style, background: colourFor(id) }}
      className="inline-flex shrink-0 items-center justify-center rounded-full font-bold text-white"
    >
      {initialsOf(name)}
    </span>
  )
}
