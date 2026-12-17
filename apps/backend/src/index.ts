import { Hono } from 'hono'
import { imageRoutes } from './images/routes'
import { itemRoutes } from './items/routes'
import { userRoutes } from './users/routes'

const app = new Hono<{ Bindings: Env }>()
  .basePath('/api')
  .get('/health', async (c) => {
    const db = await c.env.DB.prepare('SELECT 1 AS ok').first<{ ok: number }>()
    return c.json({ status: 'ok', db: db?.ok === 1 })
  })
  .route('/images', imageRoutes)
  .route('/items', itemRoutes)
  .route('/users', userRoutes)

export type AppType = typeof app

export type { Item as ApiItem } from './items/item-schema'

export default app
