'use client'

export function RetryButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.location.reload()} className="h-11 rounded-full bg-accent px-6 font-extrabold text-black">
      {label}
    </button>
  )
}
