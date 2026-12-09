import { useLocation } from 'react-router'
import { ButtonLink } from '../components/Button'
import { ItemCard } from '../components/ItemCard'
import { LostItemsError } from '../components/LostItemsError'
import { Message } from '../components/Message'
import { PageIntro } from '../components/PageIntro'
import { useLostItems } from '../hooks/useLostItems'
import styles from './ItemListPage.module.css'

export function ItemListPage() {
  const { items } = useLostItems()
  const { state } = useLocation()

  return (
    <>
      <PageIntro title="落とし物を探す" copy="届けられた落とし物を一覧で確認できます。" />
      <LostItemsError />
      <section className={styles.card} aria-label="落とし物一覧">
        <div className={styles.heading}>
          <div>
            <h2>最近届けられたもの</h2>
            <p>{items.length}件の落とし物</p>
          </div>
          <span className={styles.sort}><span aria-hidden="true">↓</span> 新しい順</span>
        </div>
        {state?.registered && <Message tone="success">落とし物を登録し、一覧に追加しました。</Message>}
        {items.length > 0 ? (
          <ul className={styles.list}>
            {items.map((item) => <li key={item.id}><ItemCard item={item} /></li>)}
          </ul>
        ) : (
          <div className={styles.empty}>
            <span className={styles.emptyIcon} aria-hidden="true">⌕</span>
            <p>現在、登録されている落とし物はありません。</p>
            <span>落とし物が登録されると、ここに表示されます。</span>
          </div>
        )}
        <ButtonLink className={styles.action} to="/register">
          落とし物を登録する <span aria-hidden="true">→</span>
        </ButtonLink>
      </section>
    </>
  )
}
