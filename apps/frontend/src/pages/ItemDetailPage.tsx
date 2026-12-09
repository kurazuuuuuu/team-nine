import type { ReactNode } from 'react'
import { useParams } from 'react-router'
import { BackToListLink } from '../components/BackToListLink'
import { ButtonLink } from '../components/Button'
import { CategoryChip } from '../components/CategoryChip'
import { LostItemsError } from '../components/LostItemsError'
import { PageIntro } from '../components/PageIntro'
import { useLostItems } from '../hooks/useLostItems'
import { formatDate } from '../lib/formatDate'
import { formatLocation } from '../lib/formatLocation'
import type { RegisteredItem } from '../lib/lostItem'
import styles from './ItemDetailPage.module.css'

export function ItemDetailPage() {
  const { id } = useParams()
  const { items } = useLostItems()
  const item = items.find((lostItem) => lostItem.id === id)

  return (
    <>
      <PageIntro title="落とし物の詳細" copy="特徴を確認し、受け取り方法をチェックしてください。" />
      <LostItemsError />
      {item ? <ItemDetail item={item} /> : <ItemNotFound />}
    </>
  )
}

function ItemDetail({ item }: { item: RegisteredItem }) {
  return (
    <article className={styles.card} aria-label={`${item.name}の詳細`}>
      <BackToListLink className={styles.back} />
      <div className={styles.layout}>
        <div className={styles.photo}>
          {item.photoDataUrl ? (
            <img src={item.photoDataUrl} alt={item.name} />
          ) : (
            <div className={styles.placeholder} aria-label="写真未登録">
              <span aria-hidden="true">落</span>
              <span>写真未登録</span>
            </div>
          )}
        </div>
        <div>
          <div className={styles.heading}>
            <CategoryChip category={item.category} />
            <h2>{item.name}</h2>
          </div>
          <dl className={styles.info}>
            <InfoRow icon="◷" label="拾った日時">{formatDate(item.foundDate)}</InfoRow>
            <InfoRow icon="⌖" label="発見場所">{formatLocation(item)}</InfoRow>
            <InfoRow icon="□" label="保管期限">{formatDate(item.retentionDate)}</InfoRow>
            <InfoRow icon="⌂" label="預け先">{item.contact || '未設定'}</InfoRow>
          </dl>
        </div>
      </div>

      {item.description && (
        <section className={styles.section} aria-labelledby="detail-description">
          <h3 id="detail-description">特徴・補足</h3>
          <p>{item.description}</p>
        </section>
      )}

      <section className={`${styles.section} ${styles.pickup}`} aria-labelledby="detail-pickup">
        <h3 id="detail-pickup">受け取りに必要なこと</h3>
        <p>{item.pickupRequirements || '預け先で本人確認を行ってください。詳細は窓口にお問い合わせください。'}</p>
      </section>
    </article>
  )
}

type InfoRowProps = {
  icon: string
  label: string
  children: ReactNode
}

function InfoRow({ icon, label, children }: InfoRowProps) {
  return (
    <div>
      <dt><span aria-hidden="true">{icon}</span>{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

function ItemNotFound() {
  return (
    <section className={`${styles.card} ${styles.notFound}`} aria-live="polite">
      <p>選択した落とし物が見つかりませんでした。</p>
      <ButtonLink to="/">一覧に戻る</ButtonLink>
    </section>
  )
}
