import styles from './CategoryChip.module.css'

export function CategoryChip({ category }: { category: string }) {
  return <span className={styles.chip}>{category}</span>
}
