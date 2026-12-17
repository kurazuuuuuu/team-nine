import { Plus } from 'lucide-react'
import { useState, type ChangeEvent } from 'react'
import { FormField } from './FormField'
import { Message } from './Message'
import styles from './PhotoField.module.css'

type PhotoFieldProps = {
  photoName: string
  onSelect: (file: File | undefined) => void
}

const hints = [
  '名前や個人情報が写り込まないようご注意ください。',
  '写真は登録済みの分と合わせて合計約3MBまで保存できます。',
]

const photoFormats = [
  { label: 'JPEG', contentType: 'image/jpeg' },
  { label: 'PNG', contentType: 'image/png' },
  { label: 'WebP', contentType: 'image/webp' },
]
const photoContentTypes = photoFormats.map(({ contentType }) => contentType)
const photoFormatLabel = photoFormats.map(({ label }) => label).join('・')

export function PhotoField({ photoName, onSelect }: PhotoFieldProps) {
  const [hasUnsupportedFormat, setHasUnsupportedFormat] = useState(false)

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    const file = input.files?.[0]
    if (file && !photoContentTypes.includes(file.type)) {
      input.value = ''
      setHasUnsupportedFormat(true)
      return
    }

    setHasUnsupportedFormat(false)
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
        <span className={styles.icon}>
          <Plus aria-hidden="true" size={20} />
        </span>
        <span className={styles.text}>
          <strong>{photoName || '写真を追加する'}</strong>
          <span>{photoName ? '別の写真を選ぶ' : 'クリックして画像を選択'}</span>
        </span>
        <span className={styles.format}>{photoFormatLabel}</span>
      </label>
      {hasUnsupportedFormat && (
        <Message tone="error">{photoFormatLabel}形式の写真を選択してください。</Message>
      )}
    </FormField>
  )
}
