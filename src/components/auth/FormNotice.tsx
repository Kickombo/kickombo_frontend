export function FormNotice({ message }: { message: string }) {
  if (!message) return null

  return (
    <div role="status" className="rounded-xl border border-accent/50 bg-accent/10 px-4 py-3 text-accent">
      {message}
    </div>
  )
}
