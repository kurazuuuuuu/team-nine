import type { ApiItem } from 'backend'
import { apiBaseUrl, buildImageUrl } from './apiClient'
import type { LostItem, RegisteredItem } from './lostItem'
import { toCategoryId, toCategoryLabel } from './lostItemOptions'

export class ApiRequestError extends Error {}

export const allowedImageTypes = ['image/jpeg', 'image/png', 'image/webp']
export const maxImageBytes = 5 * 1024 * 1024

export function validatePhotoFile(file: File): string | null {
  if (!allowedImageTypes.includes(file.type)) {
    return '写真はJPEG・PNG・WebP形式の画像を選んでください。'
  }
  if (file.size > maxImageBytes) {
    return '写真は5MB以下の画像を選んでください。'
  }
  return null
}

export type ItemApiPayload = {
  name: string
  category_id: string
  found_on: string
  found_area: string
  found_detail: string
  description: string
  storage_place: string
  pickup_requirements: string
  image_key: string | null
  retention_until: string
  verification_level?: 'low'
}

export function toItemPayload(values: LostItem, imageKey: string | null): ItemApiPayload {
  const categoryId = toCategoryId(values.category)
  return {
    name: values.name,
    category_id: categoryId,
    found_on: values.foundDate,
    found_area: values.location,
    found_detail: values.details,
    description: values.description,
    storage_place: values.contact,
    pickup_requirements: values.pickupRequirements,
    image_key: imageKey,
    retention_until: values.retentionDate,
    // 「その他」カテゴリは既定の確認レベルを持たないため、新規登録時は low を指定する
    verification_level: categoryId === 'other' ? 'low' : undefined,
  }
}

export function toRegisteredItem(item: ApiItem): RegisteredItem {
  return {
    id: item.id,
    name: item.name,
    category: toCategoryLabel(item.category_id),
    foundDate: item.found_on,
    location: item.found_area,
    details: item.found_detail ?? '',
    description: item.description ?? '',
    contact: item.storage_place ?? '',
    retentionDate: item.retention_until ?? '',
    pickupRequirements: item.pickup_requirements ?? '',
    imageKey: item.image_key,
    photoName: item.image_key ? '登録済みの写真' : '',
    photoDataUrl: buildImageUrl(item.image_key),
    registeredAt: new Date(item.created_at).toISOString(),
  }
}

type ApiErrorBody = {
  error?: string
  message?: string
}

export function getApiErrorMessage(status: number, body: unknown): string {
  const error = typeof body === 'object' && body !== null ? (body as ApiErrorBody) : {}
  if (status === 413 || error.error === 'payload_too_large') {
    return '写真のサイズが大きすぎます。5MB以下の画像を選んでください。'
  }
  if (status === 415 || error.error === 'unsupported_media_type') {
    return '写真はJPEG・PNG・WebP形式の画像を選んでください。'
  }
  if (error.error === 'invalid_date') {
    return '日付の入力に誤りがあります。拾った日と保管期限を確認してください。'
  }
  if (error.error === 'category_not_found') {
    return '選択したカテゴリが見つかりませんでした。'
  }
  if (error.error === 'image_not_found') {
    return 'アップロードした写真が見つかりませんでした。もう一度お試しください。'
  }
  if (error.error === 'invalid_request') {
    return '入力内容に誤りがあります。各項目を確認してください。'
  }
  if (status === 404 || error.error === 'not_found') {
    return '対象の落とし物が見つかりませんでした。'
  }
  if (status === 409 || error.error === 'has_claims') {
    return '問い合わせが登録されているため、この落とし物は削除できません。'
  }
  return '通信に失敗しました。時間をおいてもう一度お試しください。'
}

type JsonResponse = {
  status: number
  json(): Promise<unknown>
}

export async function readApiError(response: JsonResponse): Promise<string> {
  let body: unknown = null
  try {
    body = await response.json()
  } catch {
    body = null
  }
  return getApiErrorMessage(response.status, body)
}

export async function uploadImage(file: File): Promise<string> {
  const response = await fetch(`${apiBaseUrl}/api/images`, {
    method: 'POST',
    headers: { 'Content-Type': file.type },
    body: await file.arrayBuffer(),
  })
  if (!response.ok) {
    throw new ApiRequestError(await readApiError(response))
  }
  const result: unknown = await response.json()
  if (typeof result !== 'object' || result === null || !('id' in result) || typeof result.id !== 'string') {
    throw new ApiRequestError('写真のアップロード結果を確認できませんでした。')
  }
  return result.id
}
