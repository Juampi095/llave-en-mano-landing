import { contactCopy, type ContactField } from '../../content/contactForm'
import { cn } from '../../lib/cn'

const controlClassName =
  'border-navy/15 text-ink placeholder:text-ink/40 focus:border-navy-600 focus:ring-navy-600/30 mt-1.5 w-full rounded-xl border bg-white px-4 py-3 transition-colors focus:ring-2 focus:outline-none aria-[invalid=true]:border-red-600'

const today = () => new Date().toISOString().slice(0, 10)

/** Renderiza un campo (input, select o textarea) a partir de su configuración. */
export function FormField({ field, error }: { field: ContactField; error?: string }) {
  const errorId = `${field.name}-error`
  const common = {
    id: field.name,
    name: field.name,
    required: field.required,
    maxLength: field.maxLength,
    className: controlClassName,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
  }

  return (
    <div className={cn(field.fullWidth && 'sm:col-span-2')}>
      <label htmlFor={field.name} className="text-navy text-sm font-medium">
        {field.label}
        {!field.required && (
          <span className="text-ink/60 font-normal"> {contactCopy.optional}</span>
        )}
      </label>

      {field.kind === 'input' && (
        <input
          {...common}
          type={field.type}
          minLength={field.minLength}
          min={field.minToday ? today() : undefined}
          autoComplete={field.autoComplete}
          inputMode={field.type === 'tel' ? 'tel' : undefined}
          placeholder={field.placeholder}
        />
      )}
      {field.kind === 'select' && (
        <select {...common} defaultValue="">
          <option value="">{field.emptyOption}</option>
          {field.options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      )}
      {field.kind === 'textarea' && (
        <textarea {...common} rows={field.rows} placeholder={field.placeholder} />
      )}

      {error && (
        <p id={errorId} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}
