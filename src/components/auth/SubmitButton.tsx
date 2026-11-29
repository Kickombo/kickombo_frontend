interface SubmitButtonProps {
  isLoading: boolean
  label: string
  loadingLabel: string
}

export function SubmitButton({ isLoading, label, loadingLabel }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={isLoading}
      className="btn-primary w-full py-3 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoading ? loadingLabel : label}
    </button>
  )
}
