import { Hono } from 'hono'
import { createR2ImageStore, isImageContentType } from './image-store'

const maxImageBytes = 5 * 1024 * 1024

const imageKeyPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/

export const imageRoutes = new Hono<{ Bindings: CloudflareBindings }>()
  .post('/', async (c) => {
    const contentType = c.req.header('Content-Type')?.split(';')[0].trim().toLowerCase() ?? ''
    if (!isImageContentType(contentType)) {
      return c.json({ error: 'unsupported_media_type' }, 415)
    }

    const declaredLength = Number(c.req.header('Content-Length'))
    if (declaredLength > maxImageBytes) {
      return c.json({ error: 'payload_too_large' }, 413)
    }

    const data = await c.req.arrayBuffer()
    if (data.byteLength === 0) {
      return c.json({ error: 'empty_body' }, 400)
    }
    if (data.byteLength > maxImageBytes) {
      return c.json({ error: 'payload_too_large' }, 413)
    }

    const key = await createR2ImageStore(c.env.IMAGES).put(data, contentType)
    return c.json({ id: key, url: `/api/images/${key}` }, 201)
  })
  .get('/:id', async (c) => {
    const key = c.req.param('id')
    if (!imageKeyPattern.test(key)) {
      return c.json({ error: 'not_found' }, 404)
    }

    const image = await createR2ImageStore(c.env.IMAGES).get(key)
    if (!image) {
      return c.json({ error: 'not_found' }, 404)
    }

    return c.body(image.body, 200, {
      'Content-Type': image.contentType,
      'Content-Length': String(image.size),
      ETag: image.etag,
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    })
  })
