import { Hono } from 'hono'
import { imageRoutes } from './images/routes'

const app = new Hono<{ Bindings: CloudflareBindings }>().basePath('/api')

app.get('/health', async (c) => {
  const db = await c.env.DB.prepare('SELECT 1 AS ok').first<{ ok: number }>()
  return c.json({ status: 'ok', db: db?.ok === 1 })
})

app.route('/images', imageRoutes)

export default app
