import { Plus } from 'lucide-react'
import { useState, type ChangeEvent } from 'react'
import { validatePhotoFile } from '../lib/itemApi'
import { FormField } from './FormField'
import { Message } from './Message'
import styles from './PhotoField.module.css'

type PhotoFieldProps = {
  photoName: string
  photoPreviewUrl: string
  onSelect: (file: File | undefined) => void
}

const hints = [
  '名前や個人情報が写り込まないようご注意ください。',
  '写真は5MB以下のJPEG・PNG・WebP形式の画像を選べます。',
]

const photoFormats = [
  { label: 'JPEG', contentType: 'image/jpeg' },
  { label: 'PNG', contentType: 'image/png' },
  { label: 'WebP', contentType: 'image/webp' },
]
const photoContentTypes = photoFormats.map(({ contentType }) => contentType)
const photoFormatLabel = photoFormats.map(({ label }) => label).join('・')

export function PhotoField({ photoName, photoPreviewUrl, onSelect }: PhotoFieldProps) {
  const [photoError, setPhotoError] = useState('')

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    const file = input.files?.[0]
    input.value = ''

    if (!file) {
      setPhotoError('')
      onSelect(undefined)
      return
    }

    const validationError = validatePhotoFile(file)
    if (validationError) {
      setPhotoError(validationError)
      return
    }

    setPhotoError('')
    onSelect(file)
  }

  return (
    <FormField as="div" label="写真" fullWidth hints={hints}>
      <label className={styles.area}>
        <input
          accept={photoContentTypes.join(',')}
          className={styles.input}
          onChange={handleChange}
          type="file"
        />
        {photoPreviewUrl ? (
          <img className={styles.preview} src={photoPreviewUrl} alt="" />
        ) : (
          <span className={styles.icon}>
            <Plus aria-hidden="true" size={20} />
          </span>
        )}
        <span className={styles.text}>
          <strong>{photoName || '写真を追加する'}</strong>
          <span>{photoName ? '別の写真を選ぶ' : 'クリックして画像を選択'}</span>
        </span>
        <span className={styles.format}>{photoFormatLabel}</span>
      </label>
      {photoError && <Message tone="error">{photoError}</Message>}
    </FormField>
  )
}
