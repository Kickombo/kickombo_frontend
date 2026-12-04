export function FormNotice({ message }: { message: string }) {
  if (!message) return null

  return (
    <div role="status" className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
      {message}
    </div>
  )
}
