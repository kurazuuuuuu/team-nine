import { Eyebrow } from './Eyebrow'
import styles from './PageIntro.module.css'

type PageIntroProps = {
  title: string
  copy: string
}

export function PageIntro({ title, copy }: PageIntroProps) {
  return (
    <section className={styles.intro} aria-labelledby="page-title">
      <Eyebrow><span aria-hidden="true">✳</span> キャンパスの落とし物</Eyebrow>
      <h1 id="page-title">{title}</h1>
      <p className={styles.copy}>{copy}</p>
    </section>
  )
}
