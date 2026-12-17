import { useMemo, useState } from 'react'
import { useLocation, useNavigationType } from 'react-router'
import { DateFilterField } from '../components/DateFilterField'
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
  const { items, isLoading, error } = useLostItems()
  const { state } = useLocation()
  const navigationType = useNavigationType()
  const showRegistrationSuccess = navigationType === 'PUSH' && state?.registered === true
  const showDeletedSuccess = navigationType === 'PUSH' && state?.deleted === true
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
      <PageIntro title="落とし物を探す" />
      <LostItemsError />
      <section className={styles.section} aria-label="落とし物一覧">
        <div className={styles.heading}>
          <h2>最近届けられたもの</h2>
          <p>
            {hasDateFilter
              ? `${items.length}件中 ${filteredItems.length}件`
              : `${items.length}件の落とし物`}
          </p>
        </div>
        <div className={styles.controls} aria-label="並び替えと絞り込み">
          <label className={styles.control}>
            <span>並び替え</span>
            <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value as SortOrder)}>
              <option value="registered">新しい順</option>
              <option value="foundDate">拾った日付順</option>
              <option value="category">カテゴリ順</option>
            </select>
          </label>
          <div className={styles.dateRange}>
            <DateFilterField label="拾った期間（開始）" value={startDate} onChange={setStartDate} />
            <span className={styles.rangeSeparator} aria-hidden="true">〜</span>
            <DateFilterField label="拾った期間（終了）" value={endDate} onChange={setEndDate} />
          </div>
          {hasDateFilter && (
            <button className={styles.clear} type="button" onClick={clearDateFilter}>
              絞り込みを解除
            </button>
          )}
        </div>
        {showRegistrationSuccess && <Message tone="success">落とし物を登録し、一覧に追加しました。</Message>}
        {showDeletedSuccess && <Message tone="success">落とし物を削除しました。</Message>}
        {isLoading && items.length === 0 ? (
          <p className={styles.loading} role="status">落とし物を読み込んでいます…</p>
        ) : filteredItems.length > 0 ? (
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
        ) : error ? null : (
          <div className={styles.empty}>
            <span className={styles.emptyIcon} aria-hidden="true">⌕</span>
            <p>現在、登録されている落とし物はありません。</p>
            <span>落とし物が登録されると、ここに表示されます。</span>
          </div>
        )}
      </section>
    </>
  )
}
