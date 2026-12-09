import type { ReactNode } from 'react'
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
        {label}
        {required && <> <span className={styles.required}>*</span></>}
      </span>
      {children}
      {hints.map((hint) => <span className={styles.hint} key={hint}>{hint}</span>)}
    </Container>
  )
}
