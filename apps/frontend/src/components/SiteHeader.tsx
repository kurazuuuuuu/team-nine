import type { ReactNode } from 'react'
import { PackageSearch } from 'lucide-react'
import { Link } from 'react-router'
import styles from './SiteHeader.module.css'

export function SiteHeader({ children }: { children?: ReactNode }) {
  return (
    <header className={styles.header}>
      <Link className={styles.brand} to="/" aria-label="おとしもの案内トップ">
        <span className={styles.mark} aria-hidden="true"><PackageSearch size={18} strokeWidth={2} /></span>
        <span>おとしもの案内</span>
      </Link>
      {children}
    </header>
  )
}
