import { Link, NavLink } from 'react-router'
import styles from './MainNav.module.css'

function currentClassName({ isActive }: { isActive: boolean }) {
  return isActive ? styles.current : undefined
}

export function MainNav() {
  return (
    <nav className={styles.nav} aria-label="メインナビゲーション">
      <NavLink className={currentClassName} to="/" end>落とし物を探す</NavLink>
      <NavLink className={currentClassName} to="/register">落とし物を登録</NavLink>
      <Link className={styles.login} to="/login">ログイン</Link>
    </nav>
  )
}
