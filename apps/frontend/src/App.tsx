import { useState, type FormEvent } from 'react'
import './App.css'

type LostItem = {
  name: string
  category: string
  foundDate: string
  location: string
  details: string
  description: string
  contact: string
}

type RegisteredItem = LostItem & {
  id: string
  photoName: string
}

const storageKey = 'campus-lost-items'

function isRegisteredItem(value: unknown): value is RegisteredItem {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    'name' in value &&
    typeof value.name === 'string' &&
    'category' in value &&
    typeof value.category === 'string' &&
    'foundDate' in value &&
    typeof value.foundDate === 'string' &&
    'location' in value &&
    typeof value.location === 'string' &&
    'details' in value &&
    typeof value.details === 'string' &&
    'description' in value &&
    typeof value.description === 'string' &&
    'contact' in value &&
    typeof value.contact === 'string' &&
    'photoName' in value &&
    typeof value.photoName === 'string'
  )
}

type StoredItems = {
  items: RegisteredItem[]
  error: string
}

function readStoredItems(): StoredItems {
  try {
    const savedItems = window.localStorage.getItem(storageKey)
    if (!savedItems) return { items: [], error: '' }

    const parsedItems: unknown = JSON.parse(savedItems)
    if (!Array.isArray(parsedItems) || !parsedItems.every(isRegisteredItem)) {
      throw new Error('保存データの形式が正しくありません。')
    }
    return { items: parsedItems, error: '' }
  } catch {
    return {
      items: [],
      error: '保存済みの落とし物を読み込めませんでした。ブラウザの保存領域を確認してください。',
    }
  }
}

const initialItem: LostItem = {
  name: '',
  category: '',
  foundDate: '',
  location: '',
  details: '',
  description: '',
  contact: '',
}

function App() {
  const [view, setView] = useState<'search' | 'register'>('register')
  const [item, setItem] = useState(initialItem)
  const [storedItems, setStoredItems] = useState(readStoredItems)
  const [photoName, setPhotoName] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const { items, error: storageError } = storedItems

  function updateField(field: keyof LostItem, value: string) {
    setItem((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      const newItem: RegisteredItem = {
        ...item,
        id: crypto.randomUUID(),
        photoName,
      }
      const updatedItems = [newItem, ...items]
      window.localStorage.setItem(storageKey, JSON.stringify(updatedItems))
      setStoredItems({ items: updatedItems, error: '' })
      setItem(initialItem)
      setPhotoName('')
      setSuccessMessage('落とし物を登録し、一覧に追加しました。')
      setView('search')
    } catch {
      setStoredItems((current) => ({
        ...current,
        error: '登録内容を保存できませんでした。ブラウザの保存領域を確認して、もう一度お試しください。',
      }))
    }
  }

  return (
    <main className="page">
      <header className="site-header">
        <a
          className="brand"
          href="/"
          aria-label="おとしもの案内トップ"
          onClick={(event) => {
            event.preventDefault()
            setView('search')
          }}
        >
          <span className="brand-mark" aria-hidden="true">落</span>
          <span>おとしもの案内</span>
        </a>
        <nav className="header-nav" aria-label="メインナビゲーション">
          <a
            className={view === 'search' ? 'nav-current' : undefined}
            href="/"
            aria-current={view === 'search' ? 'page' : undefined}
            onClick={(event) => {
              event.preventDefault()
              setView('search')
            }}
          >
            落とし物を探す
          </a>
          <a
            className={view === 'register' ? 'nav-current' : undefined}
            href="/register"
            aria-current={view === 'register' ? 'page' : undefined}
            onClick={(event) => {
              event.preventDefault()
              setView('register')
            }}
          >
            落とし物を登録
          </a>
        </nav>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow"><span aria-hidden="true">✳</span> キャンパスの落とし物</p>
        <h1 id="page-title">
          {view === 'search'
            ? '落とし物を探す'
            : '落とし物を登録する'}
        </h1>
        <p className="intro-copy">
          {view === 'search'
            ? '届けられた落とし物を一覧で確認できます。'
            : '拾ったものの情報を入力してください。持ち主探しをお手伝いします。'}
        </p>
      </section>

      {storageError && <p className="storage-message" role="alert">{storageError}</p>}

      {view === 'search' ? (
        <section className="listing-card" aria-label="落とし物一覧">
          <div className="listing-heading">
            <div>
              <h2>最近届けられたもの</h2>
              <p>{items.length}件の落とし物</p>
            </div>
            <span className="sort-label"><span aria-hidden="true">↓</span> 新しい順</span>
          </div>
          {successMessage && <p className="success-message" role="status">{successMessage}</p>}
          {items.length > 0 ? (
            <ul className="item-list">
              {items.map((lostItem) => (
                <li className="item-card" key={lostItem.id}>
                  <div className="item-card-heading">
                    <span className="category-chip">{lostItem.category}</span>
                    <h3>{lostItem.name}</h3>
                  </div>
                  <p className="item-meta">
                    <span>拾った日</span>{lostItem.foundDate}
                    <span className="meta-divider" aria-hidden="true">·</span>
                    <span>場所</span>{lostItem.location}{lostItem.details && `・${lostItem.details}`}
                  </p>
                  {lostItem.description && <p className="item-description">{lostItem.description}</p>}
                  {lostItem.photoName && <p className="item-photo">📷 {lostItem.photoName}</p>}
                  {lostItem.contact && <p className="item-contact">預け先：{lostItem.contact}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty-state">
              <span className="empty-icon" aria-hidden="true">⌕</span>
              <p>現在、登録されている落とし物はありません。</p>
              <span>落とし物が登録されると、ここに表示されます。</span>
            </div>
          )}
          <button className="button button-primary listing-action" onClick={() => setView('register')} type="button">
            落とし物を登録する <span aria-hidden="true">→</span>
          </button>
        </section>
      ) : (
        <form className="form-card" onSubmit={handleSubmit}>
          <div className="form-heading">
            <span className="step-number" aria-hidden="true">1</span>
            <div>
              <h2>落とし物の情報</h2>
              <p>わかる範囲で入力してください。</p>
            </div>
            <span className="required-note"><span aria-hidden="true">*</span> 必須</span>
          </div>

          <div className="form-grid">
            <label className="field">
              <span className="field-label">落とし物の名前 <span className="required">*</span></span>
              <input
                autoComplete="off"
                maxLength={80}
                onChange={(event) => updateField('name', event.target.value)}
                placeholder="例：黒い折りたたみ傘"
                required
                value={item.name}
              />
            </label>

            <label className="field">
              <span className="field-label">カテゴリ <span className="required">*</span></span>
              <select
                onChange={(event) => updateField('category', event.target.value)}
                required
                value={item.category}
              >
                <option disabled value="">カテゴリを選択</option>
                <option>電子機器</option>
                <option>財布・貴重品</option>
                <option>衣類・傘</option>
                <option>文房具・書籍</option>
                <option>鍵・カード</option>
                <option>その他</option>
              </select>
            </label>

            <label className="field">
              <span className="field-label">拾った日 <span className="required">*</span></span>
              <input
                onChange={(event) => updateField('foundDate', event.target.value)}
                required
                type="date"
                value={item.foundDate}
              />
            </label>

            <label className="field">
              <span className="field-label">拾った場所 <span className="required">*</span></span>
              <select
                onChange={(event) => updateField('location', event.target.value)}
                required
                value={item.location}
              >
                <option disabled value="">場所を選択</option>
                <option>校舎</option>
                <option>図書館</option>
                <option>食堂・カフェ</option>
                <option>体育館・グラウンド</option>
                <option>中庭・屋外</option>
                <option>その他</option>
              </select>
            </label>

            <label className="field field-full">
              <span className="field-label">くわしい場所</span>
              <input
                maxLength={100}
                onChange={(event) => updateField('details', event.target.value)}
                placeholder="例：2階 ラウンジの窓側"
                value={item.details}
              />
              <span className="field-hint">建物名や目印など、わかる範囲で入力してください。</span>
            </label>
          </div>

          <div className="form-divider" />

          <div className="form-heading secondary-heading">
            <span className="step-number step-number-muted" aria-hidden="true">2</span>
            <div>
              <h2>特徴・写真</h2>
              <p>持ち主が見つけやすい情報を追加できます。</p>
            </div>
            <span className="optional-note">任意</span>
          </div>

          <div className="form-grid">
            <label className="field field-full">
              <span className="field-label">特徴</span>
              <textarea
                maxLength={500}
                onChange={(event) => updateField('description', event.target.value)}
                placeholder="色や形、目印などを入力してください。"
                rows={4}
                value={item.description}
              />
              <span className="field-hint">詳しい特徴は、持ち主かどうかの確認に使えます。</span>
            </label>

            <div className="field field-full">
              <span className="field-label">写真</span>
              <label className="upload-area">
                <input
                  accept="image/*"
                  className="visually-hidden"
                  onChange={(event) => setPhotoName(event.target.files?.[0]?.name ?? '')}
                  type="file"
                />
                <span className="upload-icon" aria-hidden="true">＋</span>
                <span className="upload-text">
                  <strong>{photoName || '写真を追加する'}</strong>
                  <span>{photoName ? '別の写真を選ぶ' : 'クリックして画像を選択'}</span>
                </span>
                <span className="upload-format">JPG・PNG</span>
              </label>
              <span className="field-hint">名前や個人情報が写り込まないようご注意ください。</span>
            </div>
          </div>

          <div className="form-divider" />

          <div className="form-heading secondary-heading">
            <span className="step-number step-number-muted" aria-hidden="true">3</span>
            <div>
              <h2>届け先</h2>
              <p>落とし物を預けた窓口を入力してください。</p>
            </div>
            <span className="optional-note">任意</span>
          </div>

          <label className="field">
            <span className="field-label">預け先・連絡先</span>
            <input
              maxLength={120}
              onChange={(event) => updateField('contact', event.target.value)}
              placeholder="例：学生課 受付カウンター"
              value={item.contact}
            />
            <span className="field-hint">個人の電話番号など、公開したくない情報は入力しないでください。</span>
          </label>

          <div className="form-actions">
            <button className="back-link" onClick={() => setView('search')} type="button">← 一覧に戻る</button>
            <button className="button button-primary" type="submit">
              登録して一覧を見る <span aria-hidden="true">→</span>
            </button>
          </div>
        </form>
      )}

      <footer className="site-footer">
        <span className="footer-mark" aria-hidden="true">落</span>
        <span>みんなでつなぐ、落とし物と持ち主。</span>
      </footer>
    </main>
  )
}

export default App
