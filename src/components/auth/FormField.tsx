interface FormFieldProps {
  id: string
  label: string
  type: 'email' | 'password' | 'text'
  value: string
  placeholder: string
  onChange: (value: string) => void
  // Browser autofill hint, e.g. "one-time-code" so codes don't get a saved email
  autoComplete?: string
}

export function FormField({ id, label, type, value, placeholder, onChange, autoComplete }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <input
        type={type}
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input-field"
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
      />
    </div>
  )
}
