import type { AppType } from 'backend'
import { hc } from 'hono/client'

export const apiClient = hc<AppType>('/').api
