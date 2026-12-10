export type LostItemDateValidation =
  | { valid: true }
  | { valid: false; field: 'foundDate' | 'retentionDate'; message: string }

export function isValidDateValue(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false

  const [year, month, day] = value.split('-').map(Number)
  if (year < 1) return false

  const date = new Date(Date.UTC(year, month - 1, day))
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  )
}

export function getTodayDateValue(): string {
  const now = new Date()
  const year = String(now.getFullYear()).padStart(4, '0')
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function addYearsToDateValue(value: string, years: number): string {
  const [year, month, day] = value.split('-').map(Number)
  const targetYear = year + years
  const daysInTargetMonth = new Date(targetYear, month, 0).getDate()

  return [
    String(targetYear).padStart(4, '0'),
    String(month).padStart(2, '0'),
    String(Math.min(day, daysInTargetMonth)).padStart(2, '0'),
  ].join('-')
}

export function validateLostItemDates(foundDate: string, retentionDate: string): LostItemDateValidation {
  if (!foundDate) {
    return { valid: false, field: 'foundDate', message: '拾った日を入力してください。' }
  }
  if (!isValidDateValue(foundDate)) {
    return { valid: false, field: 'foundDate', message: '拾った日には正しい日付を入力してください。' }
  }
  const today = getTodayDateValue()
  const earliestDate = addYearsToDateValue(today, -1)
  if (foundDate < earliestDate || foundDate > today) {
    return { valid: false, field: 'foundDate', message: '拾った日は過去1年以内かつ今日までの日付を入力してください。' }
  }

  if (!retentionDate) return { valid: true }
  if (!isValidDateValue(retentionDate)) {
    return { valid: false, field: 'retentionDate', message: '保管期限には正しい日付を入力してください。' }
  }
  if (retentionDate < foundDate) {
    return { valid: false, field: 'retentionDate', message: '保管期限は拾った日以降の日付を入力してください。' }
  }
  const latestRetentionDate = addYearsToDateValue(today, 1)
  if (retentionDate > latestRetentionDate) {
    return { valid: false, field: 'retentionDate', message: '保管期限は今日から1年以内の日付を入力してください。' }
  }

  return { valid: true }
}
