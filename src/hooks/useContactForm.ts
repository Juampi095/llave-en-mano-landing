import { useState, type FormEvent } from 'react'
import { sendContactRequest, type FieldErrors } from '../lib/contactApi'

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent'; firstName: string }
  | { kind: 'error'; message: string; fields: FieldErrors }

export function useContactForm() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>

    setStatus({ kind: 'sending' })
    const result = await sendContactRequest(data)

    if (!result.ok) {
      setStatus({ kind: 'error', message: result.message, fields: result.fields ?? {} })
      return
    }
    form.reset()
    setStatus({ kind: 'sent', firstName: data.name.trim().split(/\s+/)[0] })
  }

  return {
    status,
    fieldErrors: status.kind === 'error' ? status.fields : {},
    handleSubmit,
    reset: () => setStatus({ kind: 'idle' }),
  }
}
