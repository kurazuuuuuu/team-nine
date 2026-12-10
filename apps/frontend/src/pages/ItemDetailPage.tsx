import { Calendar, Clock, House, MapPin, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { useParams } from 'react-router'
import { BackToListLink } from '../components/BackToListLink'
import { ButtonLink } from '../components/Button'
import { CategoryChip } from '../components/CategoryChip'
import { CategoryIcon } from '../components/CategoryIcon'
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
      <PageIntro title="落とし物の詳細" />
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
        {item.photoDataUrl ? (
          <div className={styles.photo}>
            <img src={item.photoDataUrl} alt={item.name} />
          </div>
        ) : (
          <div className={styles.placeholder} aria-label="写真未登録">
            <span className={styles.placeholderIcon}>
              <CategoryIcon category={item.category} size={28} />
            </span>
            <span>写真未登録</span>
          </div>
        )}
        <div className={styles.summary}>
          <div className={styles.heading}>
            <CategoryChip category={item.category} />
            <h2>{item.name}</h2>
          </div>
          <dl className={styles.info}>
            <InfoRow icon={Calendar} label="拾った日">{formatDate(item.foundDate)}</InfoRow>
            <InfoRow icon={MapPin} label="発見場所">{formatLocation(item)}</InfoRow>
            <InfoRow icon={Clock} label="保管期限">{formatDate(item.retentionDate)}</InfoRow>
            <InfoRow icon={House} label="預け先">{item.contact || '未設定'}</InfoRow>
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
  icon: LucideIcon
  label: string
  children: ReactNode
}

function InfoRow({ icon: Icon, label, children }: InfoRowProps) {
  return (
    <div>
      <dt><Icon aria-hidden="true" size={16} />{label}</dt>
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
