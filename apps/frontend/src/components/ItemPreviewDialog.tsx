import { useEffect, useId, useRef } from 'react'
import { Link } from 'react-router'
import type { RegisteredItem } from '../lib/lostItem'
import { CategoryChip } from './CategoryChip'
import { ItemMeta } from './ItemMeta'
import styles from './ItemPreviewDialog.module.css'

export function ItemPreviewDialog({ item, onClose }: { item: RegisteredItem; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close()
      }}
    >
      <div className={styles.content}>
        <div className={styles.heading}>
          <CategoryChip category={item.category} />
          <h2 id={titleId}>{item.name}</h2>
        </div>
        <ItemMeta item={item} />
        <p className={styles.description}>{item.description}</p>
        <div className={styles.actions}>
          <button className={styles.close} type="button" onClick={() => dialogRef.current?.close()}>
            閉じる
          </button>
          <Link className={styles.detail} to={`/items/${item.id}`}>詳細を見る</Link>
        </div>
      </div>
    </dialog>
  )
}
