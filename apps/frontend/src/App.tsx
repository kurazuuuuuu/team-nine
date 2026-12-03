import './App.css'

function App() {
  return (
    <main className="page">
      <header className="site-header">
        <a className="brand" href="/" aria-label="おとしもの案内トップ">
          <span className="brand-mark" aria-hidden="true">落</span>
          <span>おとしもの案内</span>
        </a>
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

export default App
