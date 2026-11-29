// Text with #hashtags and @mentions in the accent colour (their pages come later, so no links yet)
const TOKEN = /([#@][\p{L}\p{N}_]+)/gu

export function KickText({ content, large = false }: { content: string; large?: boolean }) {
  const parts = content.split(TOKEN)
  return (
    <p className={`whitespace-pre-wrap break-words ${large ? 'text-[19px] leading-snug' : ''}`}>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="text-accent">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </p>
  )
}
