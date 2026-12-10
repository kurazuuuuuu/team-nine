import { ArrowRight } from 'lucide-react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { BackToListLink } from '../components/BackToListLink'
import { Button } from '../components/Button'
import { FormField, FormFieldGroup } from '../components/FormField'
import { FormDivider, FormSection } from '../components/FormSection'
import { LostItemsError } from '../components/LostItemsError'
import { PageIntro } from '../components/PageIntro'
import { PhotoField } from '../components/PhotoField'
import { SelectInput } from '../components/SelectInput'
import { useLostItems } from '../hooks/useLostItems'
import { useRegisterForm } from '../hooks/useRegisterForm'
import { addYearsToDateValue, getTodayDateValue } from '../lib/dateValidation'
import { categories, locations } from '../lib/lostItemOptions'
import styles from './RegisterPage.module.css'

export function RegisterPage() {
  const { addItem } = useLostItems()
  const { values, updateField, selectPhoto, reset } = useRegisterForm()
  const navigate = useNavigate()
  const today = getTodayDateValue()
  const earliestDate = addYearsToDateValue(today, -1)
  const latestRetentionDate = addYearsToDateValue(today, 1)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const registered = await addItem(values)
    if (!registered) return
    reset()
    navigate('/', { state: { registered: true } })
  }

  return (
    <>
      <PageIntro title="落とし物を登録する" />
      <LostItemsError />
      <form className={styles.card} onSubmit={handleSubmit}>
        <FormSection step={1} title="落とし物の情報" copy="わかる範囲で入力してください。" required>
          <FormField label="落とし物の名前" required fullWidth>
            <input
              autoComplete="off"
              maxLength={80}
              onChange={(event) => updateField('name', event.target.value)}
              placeholder="例：黒い折りたたみ傘"
              required
              value={values.name}
            />
          </FormField>
          <FormField label="カテゴリ" required>
            <SelectInput
              onChange={(value) => updateField('category', value)}
              options={categories}
              placeholder="カテゴリを選択"
              value={values.category}
            />
          </FormField>
          <FormField label="拾った日" required>
            <input
              max={today}
              min={earliestDate}
              onChange={(event) => updateField('foundDate', event.target.value)}
              required
              type="date"
              value={values.foundDate}
            />
          </FormField>
          <FormFieldGroup label="拾った場所" required hint="建物名や目印など、わかる範囲で入力してください。">
            <FormField label="場所" required>
              <SelectInput
                onChange={(value) => updateField('location', value)}
                options={locations}
                placeholder="場所を選択"
                value={values.location}
              />
            </FormField>
            <FormField label="補足情報">
              <input
                maxLength={100}
                onChange={(event) => updateField('details', event.target.value)}
                placeholder="例：2階 ラウンジの窓側"
                value={values.details}
              />
            </FormField>
          </FormFieldGroup>
        </FormSection>

        <FormDivider />

        <FormSection step={2} title="特徴・写真" copy="持ち主が見つけやすい情報を追加できます。">
          <FormField label="特徴" fullWidth hints={['詳しい特徴は、持ち主かどうかの確認に使えます。']}>
            <textarea
              maxLength={500}
              onChange={(event) => updateField('description', event.target.value)}
              placeholder="色や形、目印などを入力してください。"
              rows={4}
              value={values.description}
            />
          </FormField>
          <PhotoField onSelect={selectPhoto} photoName={values.photoName} />
        </FormSection>

        <FormDivider />

        <FormSection step={3} title="保管・受け取り情報" copy="預け先と期限、受け取りに必要なことを入力してください。">
          <FormField label="預け先・連絡先">
            <input
              maxLength={120}
              onChange={(event) => updateField('contact', event.target.value)}
              placeholder="例：学生課 受付カウンター"
              value={values.contact}
            />
          </FormField>
          <FormField label="保管期限">
            <input
              max={latestRetentionDate}
              min={values.foundDate || earliestDate}
              onChange={(event) => updateField('retentionDate', event.target.value)}
              type="date"
              value={values.retentionDate}
            />
          </FormField>
          <FormField label="受け取りに必要なこと" fullWidth hints={['本人確認、持ち物、受付時間などを入力してください。']}>
            <textarea
              maxLength={500}
              onChange={(event) => updateField('pickupRequirements', event.target.value)}
              placeholder="例：学生証を持参し、受付でこの落とし物について申請してください。"
              rows={3}
              value={values.pickupRequirements}
            />
          </FormField>
        </FormSection>

        <div className={styles.actions}>
          <BackToListLink className={styles.back} />
          <Button type="submit">
            登録して一覧を見る<ArrowRight aria-hidden="true" size={18} />
          </Button>
        </div>
      </form>
    </>
  )
}
