export default function InputField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  autoComplete,
  ...rest
}) {
  const inputId = `field-${name}`
  const errorId = `${inputId}-error`

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-700" htmlFor={inputId}>
        {label}
      </label>
      <input
        className={`block w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 ${
          error ? 'border-rose-300' : 'border-slate-200 hover:border-slate-300'
        }`}
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...rest}
      />
      {error && (
        <p className="text-sm text-rose-600" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
