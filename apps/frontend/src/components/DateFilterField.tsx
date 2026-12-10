import { useId, useRef } from 'react'
import { Calendar } from 'lucide-react'
import { formatDate } from '../lib/formatDate'
import styles from './DateFilterField.module.css'

type DateFilterFieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
}

export function DateFilterField({ label, value, onChange }: DateFilterFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const labelId = useId()
  const valueId = useId()

  function openPicker() {
    const input = inputRef.current
    if (!input) return
    try {
      input.showPicker()
    } catch {
      input.focus()
      input.click()
    }
  }

  return (
    <div className={styles.field}>
      <span id={labelId}>{label}</span>
      <button
        className={styles.trigger}
        type="button"
        aria-labelledby={`${labelId} ${valueId}`}
        onClick={openPicker}
      >
        <span id={valueId} className={value ? styles.value : styles.placeholder}>
          {value ? formatDate(value) : '指定なし'}
        </span>
        <Calendar className={styles.icon} aria-hidden="true" size={18} />
      </button>
      <input
        ref={inputRef}
        className={styles.nativeInput}
        type="date"
        tabIndex={-1}
        aria-hidden="true"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
