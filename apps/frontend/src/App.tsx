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
  retentionDate: string
  pickupRequirements: string
}

type RegisteredItem = LostItem & {
  id: string
  photoName: string
  photoDataUrl: string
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
    typeof value.photoName === 'string' &&
    (!('retentionDate' in value) || typeof value.retentionDate === 'string') &&
    (!('pickupRequirements' in value) || typeof value.pickupRequirements === 'string') &&
    (!('photoDataUrl' in value) || typeof value.photoDataUrl === 'string')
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
    const normalizedItems = parsedItems.map((lostItem) => ({
      ...lostItem,
      retentionDate: lostItem.retentionDate ?? '',
      pickupRequirements: lostItem.pickupRequirements ?? '',
      photoDataUrl: lostItem.photoDataUrl ?? '',
    }))
    return { items: normalizedItems, error: '' }
  } catch (error) {
    console.error('落とし物の読み込みに失敗しました', error)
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
  retentionDate: '',
  pickupRequirements: '',
}

function App() {
  const isLoginPage = window.location.pathname === '/login'
  const [view, setView] = useState<'search' | 'register' | 'detail'>('search')
  const [item, setItem] = useState(initialItem)
  const [storedItems, setStoredItems] = useState(readStoredItems)
  const [photoName, setPhotoName] = useState('')
  const [photoDataUrl, setPhotoDataUrl] = useState('')
  const [selectedItemId, setSelectedItemId] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const { items, error: storageError } = storedItems
  const selectedItem = items.find((lostItem) => lostItem.id === selectedItemId)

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
        photoDataUrl,
      }
      const updatedItems = [newItem, ...items]
      window.localStorage.setItem(storageKey, JSON.stringify(updatedItems))
      setStoredItems({ items: updatedItems, error: '' })
      setItem(initialItem)
      setPhotoName('')
      setPhotoDataUrl('')
      setSuccessMessage('落とし物を登録し、一覧に追加しました。')
      setView('search')
    } catch (error) {
      console.error('落とし物の保存に失敗しました', error)
      setStoredItems((current) => ({
        ...current,
        error: '登録内容を保存できませんでした。ブラウザの保存領域を確認して、もう一度お試しください。',
      }))
    }
  }

  function openDetail(lostItemId: string) {
    setSelectedItemId(lostItemId)
    setView('detail')
  }

  function formatDate(dateValue: string) {
    if (!dateValue) return '未設定'
    const date = new Date(`${dateValue}T00:00:00`)
    if (Number.isNaN(date.getTime())) return dateValue
    return new Intl.DateTimeFormat('ja-JP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date)
  }

  function handlePhotoChange(file: File | undefined) {
    if (!file) {
      setPhotoName('')
      setPhotoDataUrl('')
      return
    }
    setPhotoName(file.name)
    const reader = new FileReader()
    reader.onload = () => setPhotoDataUrl(typeof reader.result === 'string' ? reader.result : '')
    reader.onerror = () => {
      setPhotoName('')
      setPhotoDataUrl('')
    }
    reader.readAsDataURL(file)
  }

  if (isLoginPage) {
    return <LoginPage />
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
          <a className="login-link" href="/login">ログイン</a>
        </nav>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow"><span aria-hidden="true">✳</span> キャンパスの落とし物</p>
        <h1 id="page-title">
          {view === 'search'
            ? '落とし物を探す'
            : view === 'register'
              ? '落とし物を登録する'
              : '落とし物の詳細'}
        </h1>
        <p className="intro-copy">
          {view === 'search'
            ? '届けられた落とし物を一覧で確認できます。'
            : view === 'register'
              ? '拾ったものの情報を入力してください。持ち主探しをお手伝いします。'
              : '特徴を確認し、受け取り方法をチェックしてください。'}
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
                <li key={lostItem.id}>
                  <button className="item-card item-card-link" onClick={() => openDetail(lostItem.id)} type="button">
                    <span className="item-thumbnail" aria-hidden="true">
                      {lostItem.photoDataUrl
                        ? <img src={lostItem.photoDataUrl} alt="" />
                        : <span>落</span>}
                    </span>
                    <span className="item-card-body">
                      <span className="item-card-heading">
                        <span className="category-chip">{lostItem.category}</span>
                        <span className="item-name">{lostItem.name}</span>
                      </span>
                      <span className="item-meta">
                        <span>拾った日</span>{formatDate(lostItem.foundDate)}
                        <span className="meta-divider" aria-hidden="true">·</span>
                        <span>場所</span>{lostItem.location}{lostItem.details && `・${lostItem.details}`}
                      </span>
                      {lostItem.description && <span className="item-description">{lostItem.description}</span>}
                    </span>
                    <span className="item-card-arrow" aria-hidden="true">›</span>
                  </button>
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
      ) : view === 'detail' ? (
        selectedItem ? (
          <article className="detail-card" aria-label={`${selectedItem.name}の詳細`}>
            <button className="detail-back" onClick={() => setView('search')} type="button">← 一覧に戻る</button>
            <div className="detail-layout">
              <div className="detail-photo">
                {selectedItem.photoDataUrl
                  ? <img src={selectedItem.photoDataUrl} alt={selectedItem.name} />
                  : (
                    <div className="detail-photo-placeholder" aria-label="写真未登録">
                      <span aria-hidden="true">落</span>
                      <span>写真未登録</span>
                    </div>
                  )}
              </div>
              <div className="detail-content">
                <div className="detail-heading">
                  <span className="category-chip">{selectedItem.category}</span>
                  <h2>{selectedItem.name}</h2>
                </div>
                <dl className="detail-info">
                  <div>
                    <dt><span aria-hidden="true">◷</span>拾った日時</dt>
                    <dd>{formatDate(selectedItem.foundDate)}</dd>
                  </div>
                  <div>
                    <dt><span aria-hidden="true">⌖</span>発見場所</dt>
                    <dd>{selectedItem.location}{selectedItem.details && `・${selectedItem.details}`}</dd>
                  </div>
                  <div>
                    <dt><span aria-hidden="true">□</span>保管期限</dt>
                    <dd>{formatDate(selectedItem.retentionDate)}</dd>
                  </div>
                  <div>
                    <dt><span aria-hidden="true">⌂</span>預け先</dt>
                    <dd>{selectedItem.contact || '未設定'}</dd>
                  </div>
                </dl>
              </div>
            </div>

            {selectedItem.description && (
              <section className="detail-section" aria-labelledby="detail-description">
                <h3 id="detail-description">特徴・補足</h3>
                <p>{selectedItem.description}</p>
              </section>
            )}

            <section className="detail-section pickup-section" aria-labelledby="detail-pickup">
              <h3 id="detail-pickup">受け取りに必要なこと</h3>
              <p>{selectedItem.pickupRequirements || '預け先で本人確認を行ってください。詳細は窓口にお問い合わせください。'}</p>
            </section>
          </article>
        ) : (
          <section className="detail-card empty-detail" aria-live="polite">
            <p>選択した落とし物が見つかりませんでした。</p>
            <button className="button button-primary" onClick={() => setView('search')} type="button">一覧に戻る</button>
          </section>
        )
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
                  onChange={(event) => handlePhotoChange(event.target.files?.[0])}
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
              <span className="field-hint">写真は登録済みの分と合わせて合計約3MBまで保存できます。</span>
            </div>
          </div>

          <div className="form-divider" />

          <div className="form-heading secondary-heading">
            <span className="step-number step-number-muted" aria-hidden="true">3</span>
            <div>
              <h2>保管・受け取り情報</h2>
              <p>預け先と期限、受け取りに必要なことを入力してください。</p>
            </div>
            <span className="optional-note">任意</span>
          </div>

          <div className="form-grid">
            <label className="field">
              <span className="field-label">預け先・連絡先</span>
              <input
                maxLength={120}
                onChange={(event) => updateField('contact', event.target.value)}
                placeholder="例：学生課 受付カウンター"
                value={item.contact}
              />
            </label>

            <label className="field">
              <span className="field-label">保管期限</span>
              <input
                onChange={(event) => updateField('retentionDate', event.target.value)}
                type="date"
                value={item.retentionDate}
              />
            </label>

            <label className="field field-full">
              <span className="field-label">受け取りに必要なこと</span>
              <textarea
                maxLength={500}
                onChange={(event) => updateField('pickupRequirements', event.target.value)}
                placeholder="例：学生証を持参し、受付でこの落とし物について申請してください。"
                rows={3}
                value={item.pickupRequirements}
              />
              <span className="field-hint">本人確認、持ち物、受付時間などを入力してください。</span>
            </label>
          </div>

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

        <a className="login-back-link" href="/">落とし物一覧に戻る</a>
      </section>
    </main>
  )
}

export default App
