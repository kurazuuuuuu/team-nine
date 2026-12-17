import type { AppType } from 'backend'
import { hc } from 'hono/client'

const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL ?? ''

export const apiBaseUrl = configuredBaseUrl.replace(/\/+$/, '')

export const apiClient = hc<AppType>(apiBaseUrl || '/').api

export function buildImageUrl(imageKey: string | null) {
  if (!imageKey) return ''
  return `${apiBaseUrl}/api/images/${imageKey}`
}
