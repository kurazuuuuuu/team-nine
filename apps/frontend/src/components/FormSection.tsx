import type { ReactNode } from 'react'
import styles from './FormSection.module.css'

type FormSectionProps = {
  step: number
  title: string
  copy: string
  required?: boolean
  children: ReactNode
}

export function FormSection({ step, title, copy, required = false, children }: FormSectionProps) {
  return (
    <>
      <div className={required ? styles.heading : `${styles.heading} ${styles.optional}`}>
        <span className={styles.step} aria-hidden="true">{step}</span>
        <div>
          <h2>{title}</h2>
          <p>{copy}</p>
        </div>
        <span className={styles.note}>
          {required ? <><span aria-hidden="true">*</span> 必須</> : '任意'}
        </span>
      </div>
      <div className={styles.grid}>{children}</div>
    </>
  )
}

export function FormDivider() {
  return <div className={styles.divider} />
}
