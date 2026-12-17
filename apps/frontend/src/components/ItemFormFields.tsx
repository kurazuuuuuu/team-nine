import { addYearsToDateValue, getTodayDateValue } from '../lib/dateValidation'
import type { LostItem } from '../lib/lostItem'
import { categories, locations } from '../lib/lostItemOptions'
import { FormField, FormFieldGroup } from './FormField'
import { FormDivider, FormSection } from './FormSection'
import { PhotoField } from './PhotoField'
import { SelectInput } from './SelectInput'

type ItemFormFieldsProps = {
  values: LostItem
  photoName: string
  photoPreviewUrl: string
  onUpdateField: (field: keyof LostItem, value: string) => void
  onSelectPhoto: (file: File | undefined) => void
}

export function ItemFormFields({
  values,
  photoName,
  photoPreviewUrl,
  onUpdateField,
  onSelectPhoto,
}: ItemFormFieldsProps) {
  const today = getTodayDateValue()
  const earliestDate = addYearsToDateValue(today, -1)
  const latestRetentionDate = addYearsToDateValue(today, 1)

  return (
    <>
      <FormSection step={1} title="落とし物の情報" copy="わかる範囲で入力してください。" required>
        <FormField label="落とし物の名前" required fullWidth>
          <input
            autoComplete="off"
            maxLength={80}
            onChange={(event) => onUpdateField('name', event.target.value)}
            placeholder="例：黒い折りたたみ傘"
            required
            value={values.name}
          />
        </FormField>
        <FormField label="カテゴリ" required>
          <SelectInput
            onChange={(value) => onUpdateField('category', value)}
            options={categories}
            placeholder="カテゴリを選択"
            value={values.category}
          />
        </FormField>
        <FormField label="拾った日" required>
          <input
            max={today}
            min={earliestDate}
            onChange={(event) => onUpdateField('foundDate', event.target.value)}
            required
            type="date"
            value={values.foundDate}
          />
        </FormField>
        <FormFieldGroup label="拾った場所" required hint="建物名や目印など、わかる範囲で入力してください。">
          <FormField label="場所" required>
            <SelectInput
              onChange={(value) => onUpdateField('location', value)}
              options={locations}
              placeholder="場所を選択"
              value={values.location}
            />
          </FormField>
          <FormField label="補足情報">
            <input
              maxLength={100}
              onChange={(event) => onUpdateField('details', event.target.value)}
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
            onChange={(event) => onUpdateField('description', event.target.value)}
            placeholder="色や形、目印などを入力してください。"
            rows={4}
            value={values.description}
          />
        </FormField>
        <PhotoField
          onSelect={onSelectPhoto}
          photoName={photoName}
          photoPreviewUrl={photoPreviewUrl}
        />
      </FormSection>

      <FormDivider />

      <FormSection step={3} title="保管・受け取り情報" copy="預け先と期限、受け取りに必要なことを入力してください。">
        <FormField label="預け先">
          <input
            maxLength={120}
            onChange={(event) => onUpdateField('contact', event.target.value)}
            placeholder="例：学生課 受付カウンター"
            value={values.contact}
          />
        </FormField>
        <FormField label="保管期限">
          <input
            max={latestRetentionDate}
            min={values.foundDate || earliestDate}
            onChange={(event) => onUpdateField('retentionDate', event.target.value)}
            type="date"
            value={values.retentionDate}
          />
        </FormField>
        <FormField label="受け取りに必要なこと" fullWidth hints={['本人確認、持ち物、受付時間などを入力してください。']}>
          <textarea
            maxLength={500}
            onChange={(event) => onUpdateField('pickupRequirements', event.target.value)}
            placeholder="例：学生証を持参し、受付でこの落とし物について申請してください。"
            rows={3}
            value={values.pickupRequirements}
          />
        </FormField>
      </FormSection>
    </>
  )
}
