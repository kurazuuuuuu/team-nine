import styles from './SiteFooter.module.css'

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <span className={styles.mark} aria-hidden="true">落</span>
      <span>みんなでつなぐ、落とし物と持ち主。</span>
    </footer>
  )
}
