import type { ComponentProps } from 'react'
import { Link } from 'react-router'
import styles from './Button.module.css'

export function Button({ className = '', ...props }: ComponentProps<'button'>) {
  return <button className={`${styles.button} ${className}`} {...props} />
}

export function ButtonLink({ className = '', ...props }: ComponentProps<typeof Link>) {
  return <Link className={`${styles.button} ${className}`} {...props} />
}
