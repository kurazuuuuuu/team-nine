import { Link } from 'react-router'
import styles from './BackToListLink.module.css'

export function BackToListLink({ className = '' }: { className?: string }) {
  return <Link className={`${styles.link} ${className}`} to="/">← 一覧に戻る</Link>
}
