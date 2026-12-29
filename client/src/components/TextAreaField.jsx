export default function TextAreaField({
  label,
  name,
  value,
  onChange,
  error,
  placeholder,
  rows = 4,
}) {
  const inputId = `field-${name}`
  const errorId = `${inputId}-error`

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-700" htmlFor={inputId}>
        {label}
      </label>
      <textarea
        className={`block w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 ${
          error ? 'border-rose-300' : 'border-slate-200 hover:border-slate-300'
        }`}
        id={inputId}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />
      <div className="flex justify-between gap-3 text-sm">
        {error ? (
          <p className="text-rose-600" id={errorId} role="alert">
            {error}
          </p>
        ) : (
          <span />
        )}
        <span className="ml-auto text-slate-400">{value.length}/500</span>
      </div>
    </div>
  )
}
