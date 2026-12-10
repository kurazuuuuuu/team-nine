import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import type { RegisteredItem } from '../lib/lostItem'
import { CategoryChip } from './CategoryChip'
import { CategoryIcon } from './CategoryIcon'
import { ItemMeta } from './ItemMeta'
import { ItemPreviewDialog } from './ItemPreviewDialog'
import styles from './ItemCard.module.css'

function useIsTruncated<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [isTruncated, setIsTruncated] = useState(false)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const measure = () => setIsTruncated(element.scrollHeight > element.clientHeight + 1)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return { ref, isTruncated }
}

export function ItemCard({ item }: { item: RegisteredItem }) {
  const description = useIsTruncated<HTMLParagraphElement>()
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  return (
    <div className={styles.card}>
      <div className={styles.media}>
        {item.photoDataUrl ? (
          <img src={item.photoDataUrl} alt="" />
        ) : (
          <CategoryIcon category={item.category} size={40} />
        )}
      </div>
      <div className={styles.body}>
        <span className={styles.heading}>
          <CategoryChip category={item.category} />
          <Link className={styles.name} to={`/items/${item.id}`}>{item.name}</Link>
        </span>
        <ItemMeta item={item} />
        {item.description && (
          <p ref={description.ref} className={styles.description}>{item.description}</p>
        )}
        {item.description && description.isTruncated && (
          <button className={styles.more} type="button" onClick={() => setIsPreviewOpen(true)}>
            続きを見る
          </button>
        )}
      </div>
      {isPreviewOpen && <ItemPreviewDialog item={item} onClose={() => setIsPreviewOpen(false)} />}
    </div>
  )
}
