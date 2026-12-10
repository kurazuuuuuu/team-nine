import { zValidator } from '@hono/zod-validator'
import { Hono, type Context } from 'hono'
import type { ZodType } from 'zod'
import { createR2ImageStore, type ImageStore } from '../images/image-store'
import { createItemRepository, toItemChanges, type Category } from './item-repository'
import { createItemSchema, updateItemSchema, type VerificationLevel } from './item-schema'
import { validateItemDates } from './date-validation'

type Env = { Bindings: CloudflareBindings }

function jsonBody<T extends ZodType>(schema: T) {
  return zValidator('json', schema, (result, c) => {
    if (!result.success) {
      return c.json({ error: 'invalid_request', issues: result.error.issues }, 400)
    }
  })
}

function resolveVerificationLevel(
  category: Category,
  requested: VerificationLevel | undefined,
  current?: VerificationLevel,
) {
  return category.verification_level ?? requested ?? current ?? null
}

async function discardImage(images: ImageStore, key: string | null) {
  if (!key) return
  try {
    await images.delete(key)
  } catch (error) {
    console.error('使われなくなった画像を削除できませんでした', key, error)
  }
}

function invalid(c: Context<Env>, error: string) {
  return c.json({ error }, 400)
}

export const itemRoutes = new Hono<Env>()
  .get('/', async (c) => {
    const items = await createItemRepository(c.env.DB).listStored()
    return c.json({ items })
  })
  .get('/:id', async (c) => {
    const item = await createItemRepository(c.env.DB).find(c.req.param('id'))
    if (!item) return c.json({ error: 'not_found' }, 404)
    return c.json(item)
  })
  .post('/', jsonBody(createItemSchema), async (c) => {
    const input = c.req.valid('json')
    const dateValidation = validateItemDates(input.found_on, input.retention_until ?? '')
    if (!dateValidation.valid) {
      return c.json({
        error: 'invalid_date',
        field: dateValidation.field,
        message: dateValidation.message,
      }, 400)
    }

    const repository = createItemRepository(c.env.DB)

    const category = await repository.findCategory(input.category_id)
    if (!category) return invalid(c, 'category_not_found')

    const verificationLevel = resolveVerificationLevel(category, input.verification_level)
    if (!verificationLevel) return invalid(c, 'verification_level_required')

    if (input.image_key && !(await createR2ImageStore(c.env.IMAGES).exists(input.image_key))) {
      return invalid(c, 'image_not_found')
    }

    const item = await repository.create(input, verificationLevel)
    return c.json(item, 201)
  })
  .patch('/:id', jsonBody(updateItemSchema), async (c) => {
    const input = c.req.valid('json')
    const repository = createItemRepository(c.env.DB)
    const images = createR2ImageStore(c.env.IMAGES)

    const current = await repository.find(c.req.param('id'))
    if (!current) return c.json({ error: 'not_found' }, 404)

    const dateValidation = validateItemDates(
      input.found_on ?? current.found_on,
      input.retention_until === undefined ? current.retention_until ?? '' : input.retention_until ?? '',
    )
    if (!dateValidation.valid) {
      return c.json({
        error: 'invalid_date',
        field: dateValidation.field,
        message: dateValidation.message,
      }, 400)
    }

    const category = await repository.findCategory(input.category_id ?? current.category_id)
    if (!category) return invalid(c, 'category_not_found')

    const replacesImage = input.image_key !== undefined && input.image_key !== current.image_key
    if (replacesImage && input.image_key && !(await images.exists(input.image_key))) {
      return invalid(c, 'image_not_found')
    }

    const verificationLevel = resolveVerificationLevel(category, input.verification_level, current.verification_level)
    if (!verificationLevel) return invalid(c, 'verification_level_required')

    const item = await repository.update(current.id, toItemChanges(input, verificationLevel))
    if (!item) return c.json({ error: 'not_found' }, 404)

    if (replacesImage) await discardImage(images, current.image_key)
    return c.json(item)
  })
  .delete('/:id', async (c) => {
    const result = await createItemRepository(c.env.DB).delete(c.req.param('id'))
    if (result.status === 'not_found') return c.json({ error: 'not_found' }, 404)
    if (result.status === 'has_claims') return c.json({ error: 'has_claims' }, 409)

    await discardImage(createR2ImageStore(c.env.IMAGES), result.imageKey)
    return c.body(null, 204)
  })
