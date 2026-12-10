import { useId, type ReactNode } from 'react'
import styles from './FormField.module.css'

type FormFieldProps = {
  as?: 'label' | 'div'
  label: string
  required?: boolean
  fullWidth?: boolean
  hints?: string[]
  children: ReactNode
}

export function FormField({
  as: Container = 'label',
  label,
  required = false,
  fullWidth = false,
  hints = [],
  children,
}: FormFieldProps) {
  return (
    <Container className={fullWidth ? `${styles.field} ${styles.fullWidth}` : styles.field}>
      <span className={styles.label}>
        <FieldLabelText label={label} required={required} />
      </span>
      {children}
      {hints.map((hint) => <span className={styles.hint} key={hint}>{hint}</span>)}
    </Container>
  )
}

type FormFieldGroupProps = {
  label: string
  required?: boolean
  hint?: string
  children: ReactNode
}

export function FormFieldGroup({ label, required = false, hint, children }: FormFieldGroupProps) {
  const labelId = useId()
  return (
    <div className={styles.group} role="group" aria-labelledby={labelId}>
      <span className={styles.label} id={labelId}>
        <FieldLabelText label={label} required={required} />
      </span>
      <div className={styles.groupFields}>
        {children}
        {hint && <span className={`${styles.hint} ${styles.groupHint}`}>{hint}</span>}
      </div>
    </div>
  )
}

function FieldLabelText({ label, required }: { label: string; required: boolean }) {
  return (
    <>
      {label}
      {required && <> <span className={styles.required}>*</span></>}
    </>
  )
}
