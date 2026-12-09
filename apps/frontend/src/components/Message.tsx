import type { ReactNode } from 'react'
import styles from './Message.module.css'

type MessageProps = {
  tone: 'success' | 'error'
  children: ReactNode
}

export function Message({ tone, children }: MessageProps) {
  return (
    <p className={`${styles.message} ${styles[tone]}`} role={tone === 'error' ? 'alert' : 'status'}>
      {children}
    </p>
  )
}
