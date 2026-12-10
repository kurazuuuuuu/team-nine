import { Plus } from 'lucide-react'
import { FormField } from './FormField'
import styles from './PhotoField.module.css'

type PhotoFieldProps = {
  photoName: string
  onSelect: (file: File | undefined) => void
}

const hints = [
  '名前や個人情報が写り込まないようご注意ください。',
  '写真は登録済みの分と合わせて合計約3MBまで保存できます。',
]

export function PhotoField({ photoName, onSelect }: PhotoFieldProps) {
  return (
    <FormField as="div" label="写真" fullWidth hints={hints}>
      <label className={styles.area}>
        <input
          accept="image/*"
          className={styles.input}
          onChange={(event) => onSelect(event.target.files?.[0])}
          type="file"
        />
        <span className={styles.icon}>
          <Plus aria-hidden="true" size={20} />
        </span>
        <span className={styles.text}>
          <strong>{photoName || '写真を追加する'}</strong>
          <span>{photoName ? '別の写真を選ぶ' : 'クリックして画像を選択'}</span>
        </span>
        <span className={styles.format}>JPG・PNG</span>
      </label>
    </FormField>
  )
}
