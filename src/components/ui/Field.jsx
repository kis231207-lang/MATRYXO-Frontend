import { useId } from 'react'

export function Field({ label, hint, error, children }) {
  return (
    <label className="field">
      {label && <span className="field-label">{label}</span>}
      {children}
      {hint && !error && <span className="field-hint">{hint}</span>}
      {error && <span className="field-error" role="alert">{error}</span>}
    </label>
  )
}

export function Input({ label, hint, error, ...rest }) {
  const id = useId()
  return <Field label={label} hint={hint} error={error}><input id={id} className={`input${error ? ' invalid' : ''}`} {...rest} /></Field>
}

export function Select({ label, hint, error, options, ...rest }) {
  return (
    <Field label={label} hint={hint} error={error}>
      <select className={`input${error ? ' invalid' : ''}`} {...rest}>
        {options.map((o) => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
      </select>
    </Field>
  )
}

export function Textarea({ label, hint, error, ...rest }) {
  return <Field label={label} hint={hint} error={error}><textarea className={`input${error ? ' invalid' : ''}`} rows={4} {...rest} /></Field>
}
