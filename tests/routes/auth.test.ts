import { describe, it, expect, afterEach, afterAll } from 'vitest'
import { buildApp, prisma } from '../helpers'

async function cleanup() {
  await prisma.refreshToken.deleteMany()
  await prisma.user.deleteMany()
}

describe('POST /auth/register', () => {
  const app = buildApp()
  afterEach(cleanup)
  afterAll(() => app.close())

  it('creates a user and returns tokens', async () => {
    const res = await app.inject({
      method: 'POST', url: '/auth/register',
      payload: { email: 'alice@forge.dev', password: 'password123' }
    })
    expect(res.statusCode).toBe(201)
    const body = res.json()
    expect(body.accessToken).toBeDefined()
    expect(body.refreshToken).toBeDefined()
  })

  it('returns 409 for duplicate email', async () => {
    await app.inject({
      method: 'POST', url: '/auth/register',
      payload: { email: 'alice@forge.dev', password: 'password123' }
    })
    const res = await app.inject({
      method: 'POST', url: '/auth/register',
      payload: { email: 'alice@forge.dev', password: 'password123' }
    })
    expect(res.statusCode).toBe(409)
  })
})

describe('POST /auth/login', () => {
  const app = buildApp()
  afterEach(cleanup)
  afterAll(() => app.close())

  it('returns tokens for valid credentials', async () => {
    await app.inject({
      method: 'POST', url: '/auth/register',
      payload: { email: 'bob@forge.dev', password: 'password123' }
    })
    await prisma.refreshToken.deleteMany()

    const res = await app.inject({
      method: 'POST', url: '/auth/login',
      payload: { email: 'bob@forge.dev', password: 'password123' }
    })
    expect(res.statusCode).toBe(200)
    expect(res.json().accessToken).toBeDefined()
  })

  it('returns 401 for wrong password', async () => {
    await app.inject({
      method: 'POST', url: '/auth/register',
      payload: { email: 'bob@forge.dev', password: 'password123' }
    })
    const res = await app.inject({
      method: 'POST', url: '/auth/login',
      payload: { email: 'bob@forge.dev', password: 'wrongpassword' }
    })
    expect(res.statusCode).toBe(401)
  })
})

describe('POST /auth/refresh', () => {
  const app = buildApp()
  afterEach(cleanup)
  afterAll(() => app.close())

  it('returns new access token for valid refresh token', async () => {
    const reg = await app.inject({
      method: 'POST', url: '/auth/register',
      payload: { email: 'carol@forge.dev', password: 'password123' }
    })
    const { refreshToken } = reg.json()
    const res = await app.inject({
      method: 'POST', url: '/auth/refresh',
      payload: { refreshToken }
    })
    expect(res.statusCode).toBe(200)
    expect(res.json().accessToken).toBeDefined()
  })

  it('returns 401 for invalid refresh token', async () => {
    const res = await app.inject({
      method: 'POST', url: '/auth/refresh',
      payload: { refreshToken: 'not-a-real-token' }
    })
    expect(res.statusCode).toBe(401)
  })
})
