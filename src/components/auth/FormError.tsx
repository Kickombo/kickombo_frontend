export function FormError({ message }: { message: string }) {
  if (!message) return null

  return (
    <div role="alert" className="rounded-xl border border-live-strong/60 bg-live-strong/15 px-4 py-3 text-live-text">
      {message}
    </div>
  )
}
