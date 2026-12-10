import { useMemo, useState } from 'react'
import { useLocation } from 'react-router'
import { ButtonLink } from '../components/Button'
import { ItemCard } from '../components/ItemCard'
import { LostItemsError } from '../components/LostItemsError'
import { Message } from '../components/Message'
import { PageIntro } from '../components/PageIntro'
import { useLostItems } from '../hooks/useLostItems'
import { categories } from '../lib/lostItemOptions'
import type { RegisteredItem } from '../lib/lostItem'
import styles from './ItemListPage.module.css'

type SortOrder = 'registered' | 'foundDate' | 'category'

function registrationDate(item: RegisteredItem) {
  return item.registeredAt || item.foundDate
}

function compareNewestFirst(a: RegisteredItem, b: RegisteredItem) {
  return registrationDate(b).localeCompare(registrationDate(a))
}

function categoryRank(category: string) {
  const rank = categories.indexOf(category)
  return rank === -1 ? categories.length : rank
}

export function ItemListPage() {
  const { items } = useLostItems()
  const { state } = useLocation()
  const [sortOrder, setSortOrder] = useState<SortOrder>('registered')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const hasDateFilter = startDate !== '' || endDate !== ''

  const filteredItems = useMemo(() => {
    const result = items.filter((item) => {
      if (startDate && item.foundDate < startDate) return false
      if (endDate && item.foundDate > endDate) return false
      return true
    })

    return [...result].sort((a, b) => {
      if (sortOrder === 'foundDate') {
        return b.foundDate.localeCompare(a.foundDate) || compareNewestFirst(a, b)
      }

      if (sortOrder === 'category') {
        const categoryDifference =
          categoryRank(a.category) - categoryRank(b.category)
        if (categoryDifference !== 0) return categoryDifference
        return compareNewestFirst(a, b)
      }

      return compareNewestFirst(a, b)
    })
  }, [items, startDate, endDate, sortOrder])

  function clearDateFilter() {
    setStartDate('')
    setEndDate('')
  }

  return (
    <>
      <PageIntro title="落とし物を探す" copy="届けられた落とし物を一覧で確認できます。" />
      <LostItemsError />
      <section className={styles.card} aria-label="落とし物一覧">
        <div className={styles.heading}>
          <div>
            <h2>最近届けられたもの</h2>
            <p>
              {hasDateFilter
                ? `${items.length}件中 ${filteredItems.length}件`
                : `${items.length}件の落とし物`}
            </p>
          </div>
        </div>
        <div className={styles.controls} aria-label="並び替えと絞り込み">
          <label className={styles.control}>
            <span>並び替え</span>
            <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value as SortOrder)}>
              <option value="registered">↓ 新しい順</option>
              <option value="foundDate">拾った日付順</option>
              <option value="category">カテゴリ順</option>
            </select>
          </label>
          <div className={styles.dateRange}>
            <label className={styles.control}>
              <span>拾った期間（開始）</span>
              <input type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} />
            </label>
            <span className={styles.rangeSeparator} aria-hidden="true">〜</span>
            <label className={styles.control}>
              <span>拾った期間（終了）</span>
              <input type="date" value={endDate} onChange={(event) => setEndDate(event.target.value)} />
            </label>
          </div>
          {hasDateFilter && (
            <button className={styles.clear} type="button" onClick={clearDateFilter}>
              絞り込みを解除
            </button>
          )}
        </div>
        {state?.registered && <Message tone="success">落とし物を登録し、一覧に追加しました。</Message>}
        {filteredItems.length > 0 ? (
          <ul className={styles.list}>
            {filteredItems.map((item) => <li key={item.id}><ItemCard item={item} /></li>)}
          </ul>
        ) : hasDateFilter ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon} aria-hidden="true">⌕</span>
            <p>条件に合う落とし物はありません</p>
            <button className={styles.clearEmpty} type="button" onClick={clearDateFilter}>
              絞り込みを解除
            </button>
          </div>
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
