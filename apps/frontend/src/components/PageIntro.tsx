import styles from './PageIntro.module.css'

type PageIntroProps = {
  title: string
  copy?: string
}

export function PageIntro({ title, copy }: PageIntroProps) {
  return (
    <section className={styles.intro} aria-labelledby="page-title">
      <h1 id="page-title">{title}</h1>
      {copy && <p className={styles.copy}>{copy}</p>}
    </section>
  )
}
