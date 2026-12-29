export default function SelectField({
  label,
  name,
  value,
  onChange,
  error,
  options,
  placeholder = 'Select an option',
}) {
  const inputId = `field-${name}`
  const errorId = `${inputId}-error`

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-700" htmlFor={inputId}>
        {label}
      </label>
      <select
        className={`block w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-slate-900 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 ${
          error ? 'border-rose-300' : 'border-slate-200 hover:border-slate-300'
        }`}
        id={inputId}
        name={name}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-sm text-rose-600" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
