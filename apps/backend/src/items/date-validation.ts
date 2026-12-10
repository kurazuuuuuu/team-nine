export type ItemDateValidation =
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
  return [
    String(now.getUTCFullYear()).padStart(4, '0'),
    String(now.getUTCMonth() + 1).padStart(2, '0'),
    String(now.getUTCDate()).padStart(2, '0'),
  ].join('-')
}

export function addYearsToDateValue(value: string, years: number): string {
  const [year, month, day] = value.split('-').map(Number)
  const targetYear = year + years
  const targetMonth = month - 1
  const lastDay = new Date(Date.UTC(targetYear, targetMonth + 1, 0)).getUTCDate()

  return [
    String(targetYear).padStart(4, '0'),
    String(month).padStart(2, '0'),
    String(Math.min(day, lastDay)).padStart(2, '0'),
  ].join('-')
}

export function validateItemDates(foundDate: string, retentionDate: string): ItemDateValidation {
  if (!foundDate) {
    return { valid: false, field: 'foundDate', message: 'foundDate is required' }
  }
  if (!isValidDateValue(foundDate)) {
    return { valid: false, field: 'foundDate', message: 'foundDate must be a valid date' }
  }
  const today = getTodayDateValue()
  const earliestDate = addYearsToDateValue(today, -1)
  if (foundDate < earliestDate || foundDate > today) {
    return { valid: false, field: 'foundDate', message: 'foundDate must be within one year before today and today' }
  }
  if (!retentionDate) return { valid: true }
  if (!isValidDateValue(retentionDate)) {
    return { valid: false, field: 'retentionDate', message: 'retentionDate must be a valid date' }
  }
  if (retentionDate < foundDate) {
    return { valid: false, field: 'retentionDate', message: 'retentionDate cannot be before foundDate' }
  }
  const latestRetentionDate = addYearsToDateValue(getTodayDateValue(), 1)
  if (retentionDate > latestRetentionDate) {
    return { valid: false, field: 'retentionDate', message: 'retentionDate must be within one year after today' }
  }

  return { valid: true }
}
