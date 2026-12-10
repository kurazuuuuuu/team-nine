import { useState, type FormEvent } from 'react'
import { ChevronLeft } from 'lucide-react'
import { Link } from 'react-router'
import { Eyebrow } from '../components/Eyebrow'
import { Page } from '../components/Page'
import { SiteHeader } from '../components/SiteHeader'
import styles from './LoginPage.module.css'

export function LoginPage() {
  const [notice, setNotice] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice('ログイン機能は現在準備中です。')
  }

  return (
    <Page>
      <SiteHeader />
      <section className={styles.panel} aria-labelledby="login-title">
        <Eyebrow>施設職員・学生向け</Eyebrow>
        <h1 id="login-title">ログイン</h1>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label htmlFor="email">メールアドレス</label>
          <input
            autoComplete="email"
            id="email"
            name="email"
            placeholder="name@example.com"
            required
            type="email"
          />

          <label htmlFor="password">パスワード</label>
          <input
            autoComplete="current-password"
            id="password"
            name="password"
            placeholder="パスワードを入力"
            required
            type="password"
          />

          <button className={styles.submit} type="submit">ログイン</button>
          {notice && <p className={styles.notice} role="status">{notice}</p>}
        </form>

        <Link className={styles.back} to="/">
          <ChevronLeft aria-hidden="true" size={18} />
          落とし物一覧に戻る
        </Link>
      </section>
    </Page>
  )
}
