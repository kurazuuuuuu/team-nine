export const categoryOptions = [
  { id: 'electronics', label: '電子機器' },
  { id: 'valuables', label: '財布・貴重品' },
  { id: 'clothing', label: '衣類・傘' },
  { id: 'stationery', label: '文房具・書籍' },
  { id: 'keys-cards', label: '鍵・カード' },
  { id: 'other', label: 'その他' },
] as const

export const categories: string[] = categoryOptions.map((category) => category.label)

export const locations = ['校舎', '図書館', '食堂・カフェ', '体育館・グラウンド', '中庭・屋外', 'その他']

export function toCategoryId(label: string) {
  return categoryOptions.find((category) => category.label === label)?.id ?? ''
}

export function toCategoryLabel(id: string) {
  return categoryOptions.find((category) => category.id === id)?.label ?? id
}
