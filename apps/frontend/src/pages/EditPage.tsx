import { ArrowRight } from 'lucide-react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { Button, ButtonLink } from '../components/Button'
import { ItemFormFields } from '../components/ItemFormFields'
import { LostItemsError } from '../components/LostItemsError'
import { PageIntro } from '../components/PageIntro'
import { createItemFormStateFromItem, useItemFormState } from '../hooks/useItemFormState'
import { useLostItems } from '../hooks/useLostItems'
import type { RegisteredItem } from '../lib/lostItem'
import styles from './RegisterPage.module.css'

export function EditPage() {
  const { id } = useParams()
  const { items, isLoading } = useLostItems()
  const item = items.find((lostItem) => lostItem.id === id)

  return (
    <>
      <PageIntro title="落とし物を編集する" />
      <LostItemsError />
      {isLoading ? (
        <p className={styles.loading} role="status">落とし物を読み込んでいます…</p>
      ) : item ? (
        <EditItemForm item={item} />
      ) : (
        <section className={`${styles.card} ${styles.notFound}`} aria-live="polite">
          <p>選択した落とし物が見つかりませんでした。</p>
          <ButtonLink to="/">一覧に戻る</ButtonLink>
        </section>
      )}
    </>
  )
}

function EditItemForm({ item }: { item: RegisteredItem }) {
  const { updateItem, busy } = useLostItems()
  const { values, photoName, photoPreviewUrl, photoFile, updateField, selectPhoto } =
    useItemFormState(() => createItemFormStateFromItem(item))
  const navigate = useNavigate()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const updated = await updateItem(item.id, values, photoFile)
    if (!updated) return
    navigate(`/items/${item.id}`, { state: { updated: true } })
  }

  return (
    <form className={styles.card} onSubmit={handleSubmit} aria-busy={busy}>
      <fieldset className={styles.fields} disabled={busy}>
        <ItemFormFields
          values={values}
          photoName={photoName}
          photoPreviewUrl={photoPreviewUrl}
          onUpdateField={updateField}
          onSelectPhoto={selectPhoto}
        />
      </fieldset>

      <div className={styles.actions}>
        <Link className={styles.textLink} to={`/items/${item.id}`}>
          詳細に戻る
        </Link>
        <Button type="submit" disabled={busy}>
          {busy ? (
            '保存中…'
          ) : (
            <>変更を保存する<ArrowRight aria-hidden="true" size={18} /></>
          )}
        </Button>
      </div>
    </form>
  )
}
