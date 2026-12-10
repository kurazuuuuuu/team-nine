import { zValidator } from '@hono/zod-validator'
import { Hono, type Context } from 'hono'
import type { ZodType } from 'zod'
import { hashPassword, verifyPassword } from './password'
import { createUserRepository } from './user-repository'
import { createUserSchema, updateUserSchema, type User } from './user-schema'

type Env = { Bindings: CloudflareBindings }

function jsonBody<T extends ZodType>(schema: T) {
  return zValidator('json', schema, (result, c) => {
    if (!result.success) return c.json({ error: 'invalid_request', issues: result.error.issues }, 400)
  })
}

async function authenticatedUser(c: Context<Env>): Promise<User | null> {
  const authorization = c.req.header('Authorization')
  if (!authorization?.startsWith('Basic ')) return null
  let email: string
  let password: string
  try {
    const encoded = authorization.slice(6)
    const credentials = new TextDecoder('utf-8', { fatal: true, ignoreBOM: false }).decode(
      Uint8Array.from(atob(encoded), (character) => character.charCodeAt(0)),
    )
    const separator = credentials.indexOf(':')
    if (separator < 1) return null
    email = credentials.slice(0, separator).toLowerCase()
    password = credentials.slice(separator + 1)
    if (password.length > 1024) return null
  } catch {
    return null
  }
  const user = await createUserRepository(c.env.DB).findForAuthentication(email)
  if (!user || !(await verifyPassword(password, user.password_hash))) return null
  if (user.id !== c.req.param('id')) return null
  const { password_hash: _passwordHash, ...publicUser } = user
  return publicUser
}

function unauthorized(c: Context<Env>) {
  c.header('WWW-Authenticate', 'Basic realm="users", charset="UTF-8"')
  return c.json({ error: 'unauthorized' }, 401)
}

export const userRoutes = new Hono<Env>()
  .post('/', jsonBody(createUserSchema), async (c) => {
    const input = c.req.valid('json')
    const passwordHash = await hashPassword(input.password)
    const user = await createUserRepository(c.env.DB).create(input.email, passwordHash)
    if (!user) return c.json({ error: 'email_already_exists' }, 409)
    c.header('Location', `/api/users/${user.id}`)
    return c.json(user, 201)
  })
  .get('/:id', async (c) => {
    const user = await authenticatedUser(c)
    return user ? c.json(user) : unauthorized(c)
  })
  .patch('/:id', jsonBody(updateUserSchema), async (c) => {
    const user = await authenticatedUser(c)
    if (!user) return unauthorized(c)
    const input = c.req.valid('json')
    const updated = await createUserRepository(c.env.DB).update(user.id, {
      email: input.email,
      passwordHash: input.password === undefined ? undefined : await hashPassword(input.password),
    })
    if (!updated) return c.json({ error: 'email_already_exists' }, 409)
    return c.json(updated)
  })
  .delete('/:id', async (c) => {
    const user = await authenticatedUser(c)
    if (!user) return unauthorized(c)
    await createUserRepository(c.env.DB).delete(user.id)
    return c.body(null, 204)
  })
