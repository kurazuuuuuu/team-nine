import { formatDate } from '../lib/formatDate'
import { formatLocation } from '../lib/formatLocation'
import type { RegisteredItem } from '../lib/lostItem'
import styles from './ItemMeta.module.css'

export function ItemMeta({ item }: { item: RegisteredItem }) {
  return (
    <span className={styles.meta}>
      <span><span className={styles.label}>拾った日 </span>{formatDate(item.foundDate)}</span>
      <span><span className={styles.label}>場所 </span>{formatLocation(item)}</span>
    </span>
  )
}
