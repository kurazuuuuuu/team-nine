import { ChevronLeft } from 'lucide-react'
import { Link } from 'react-router'
import styles from './BackToListLink.module.css'

export function BackToListLink({ className = '' }: { className?: string }) {
  return (
    <Link className={`${styles.link} ${className}`} to="/">
      <ChevronLeft size={18} aria-hidden="true" />
      一覧に戻る
    </Link>
  )
}
