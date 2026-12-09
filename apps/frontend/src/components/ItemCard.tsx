import { Link } from 'react-router'
import { formatDate } from '../lib/formatDate'
import { formatLocation } from '../lib/formatLocation'
import type { RegisteredItem } from '../lib/lostItem'
import { CategoryChip } from './CategoryChip'
import styles from './ItemCard.module.css'

export function ItemCard({ item }: { item: RegisteredItem }) {
  return (
    <Link className={styles.card} to={`/items/${item.id}`}>
      <span className={styles.thumbnail} aria-hidden="true">
        {item.photoDataUrl ? <img src={item.photoDataUrl} alt="" /> : <span>落</span>}
      </span>
      <span className={styles.body}>
        <span className={styles.heading}>
          <CategoryChip category={item.category} />
          <span className={styles.name}>{item.name}</span>
        </span>
        <span className={styles.meta}>
          <span>拾った日</span>{formatDate(item.foundDate)}
          <span className={styles.divider} aria-hidden="true">·</span>
          <span>場所</span>{formatLocation(item)}
        </span>
        {item.description && <span className={styles.description}>{item.description}</span>}
      </span>
      <span className={styles.arrow} aria-hidden="true">›</span>
    </Link>
  )
}
