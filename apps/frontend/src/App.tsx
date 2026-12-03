import { useState, type FormEvent } from 'react'
import './App.css'

function App() {
  const isLoginPage = window.location.pathname === '/login'

  if (isLoginPage) {
    return <LoginPage />
  }

  return (
    <main className="page">
      <header className="site-header">
        <a className="brand" href="/" aria-label="おとしもの案内トップ">
          <span className="brand-mark" aria-hidden="true">落</span>
          <span>おとしもの案内</span>
        </a>
        <a className="login-link" href="/login">ログイン</a>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">キャンパスの落とし物</p>
        <h1 id="page-title">落とし物を探す</h1>
        <p className="intro-copy">届けられた落とし物を一覧で確認できます。</p>
      </section>

      <section className="listing" id="items" aria-label="落とし物一覧">
        <div className="listing-heading">
          <div>
            <h2>最近届けられたもの</h2>
            <p>0件の落とし物</p>
          </div>
          <span className="sort-label"><span aria-hidden="true">↓</span> 新しい順</span>
        </div>

        <p className="empty-state">現在、登録されている落とし物はありません。</p>
      </section>

      <footer className="site-footer">心当たりのある方は、施設窓口までお問い合わせください。</footer>
    </main>
  )
}

function LoginPage() {
  const [notice, setNotice] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice('ログイン機能は現在準備中です。')
  }

  return (
    <main className="page login-page">
      <header className="site-header">
        <a className="brand" href="/" aria-label="おとしもの案内トップ">
          <span className="brand-mark" aria-hidden="true">落</span>
          <span>おとしもの案内</span>
        </a>
      </header>

      <section className="login-panel" aria-labelledby="login-title">
        <p className="eyebrow">施設職員・学生向け</p>
        <h1 id="login-title">ログイン</h1>
        <p className="login-copy">アカウント情報を入力してください。</p>

        <form className="login-form" onSubmit={handleSubmit}>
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

          <button className="login-submit" type="submit">ログイン</button>
          {notice && <p className="login-notice" role="status">{notice}</p>}
        </form>

        <a className="back-link" href="/">落とし物一覧に戻る</a>
      </section>
    </main>
  )
}

export default App
