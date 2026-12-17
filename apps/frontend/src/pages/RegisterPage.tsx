import { ArrowRight } from 'lucide-react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { BackToListLink } from '../components/BackToListLink'
import { Button } from '../components/Button'
import { ItemFormFields } from '../components/ItemFormFields'
import { LostItemsError } from '../components/LostItemsError'
import { PageIntro } from '../components/PageIntro'
import { useLostItems } from '../hooks/useLostItems'
import { useRegisterForm } from '../hooks/useRegisterForm'
import styles from './RegisterPage.module.css'

export function RegisterPage() {
  const { addItem, busy } = useLostItems()
  const { values, photoName, photoPreviewUrl, photoFile, updateField, selectPhoto, reset } =
    useRegisterForm()
  const navigate = useNavigate()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const registered = await addItem(values, photoFile)
    if (!registered) return
    reset()
    navigate('/', { state: { registered: true } })
  }

  return (
    <>
      <PageIntro title="落とし物を登録する" />
      <LostItemsError />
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
          <BackToListLink className={styles.back} />
          <Button type="submit" disabled={busy}>
            {busy ? (
              '登録中…'
            ) : (
              <>登録して一覧を見る<ArrowRight aria-hidden="true" size={18} /></>
            )}
          </Button>
        </div>
      </form>
    </>
  )
}
