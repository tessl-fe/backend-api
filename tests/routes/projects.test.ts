import { describe, it, expect, afterEach, afterAll } from 'vitest'
import { buildApp, prisma } from '../helpers'

async function cleanup() {
  await prisma.apiKey.deleteMany()
  await prisma.project.deleteMany()
  await prisma.refreshToken.deleteMany()
  await prisma.user.deleteMany()
}

async function registerAndGetToken(app: ReturnType<typeof buildApp>) {
  const res = await app.inject({
    method: 'POST', url: '/auth/register',
    payload: { email: `u${Date.now()}@forge.dev`, password: 'password123' }
  })
  return res.json().accessToken as string
}

describe('Projects routes', () => {
  const app = buildApp()
  afterEach(cleanup)
  afterAll(() => app.close())

  it('POST /projects creates a project', async () => {
    const token = await registerAndGetToken(app)
    const res = await app.inject({
      method: 'POST', url: '/projects',
      headers: { authorization: `Bearer ${token}` },
      payload: { name: 'My Project' }
    })
    expect(res.statusCode).toBe(201)
    expect(res.json().name).toBe('My Project')
  })

  it('GET /projects returns only the authed user\'s projects', async () => {
    const token = await registerAndGetToken(app)
    await app.inject({
      method: 'POST', url: '/projects',
      headers: { authorization: `Bearer ${token}` },
      payload: { name: 'Project A' }
    })
    const res = await app.inject({
      method: 'GET', url: '/projects',
      headers: { authorization: `Bearer ${token}` }
    })
    expect(res.statusCode).toBe(200)
    expect(res.json()).toHaveLength(1)
  })

  it('GET /projects/:id returns 404 for another user\'s project', async () => {
    const t1 = await registerAndGetToken(app)
    const t2 = await registerAndGetToken(app)
    const createRes = await app.inject({
      method: 'POST', url: '/projects',
      headers: { authorization: `Bearer ${t1}` },
      payload: { name: 'Private' }
    })
    const { id } = createRes.json()
    const res = await app.inject({
      method: 'GET', url: `/projects/${id}`,
      headers: { authorization: `Bearer ${t2}` }
    })
    expect(res.statusCode).toBe(404)
  })

  it('PATCH /projects/:id updates name', async () => {
    const token = await registerAndGetToken(app)
    const createRes = await app.inject({
      method: 'POST', url: '/projects',
      headers: { authorization: `Bearer ${token}` },
      payload: { name: 'Old' }
    })
    const { id } = createRes.json()
    const res = await app.inject({
      method: 'PATCH', url: `/projects/${id}`,
      headers: { authorization: `Bearer ${token}` },
      payload: { name: 'New' }
    })
    expect(res.statusCode).toBe(200)
    expect(res.json().name).toBe('New')
  })

  it('DELETE /projects/:id removes the project', async () => {
    const token = await registerAndGetToken(app)
    const createRes = await app.inject({
      method: 'POST', url: '/projects',
      headers: { authorization: `Bearer ${token}` },
      payload: { name: 'Temp' }
    })
    const { id } = createRes.json()
    expect((await app.inject({ method: 'DELETE', url: `/projects/${id}`, headers: { authorization: `Bearer ${token}` } })).statusCode).toBe(204)
    expect((await app.inject({ method: 'GET', url: `/projects/${id}`, headers: { authorization: `Bearer ${token}` } })).statusCode).toBe(404)
  })

  it('POST /projects/:id/apikeys creates an API key', async () => {
    const token = await registerAndGetToken(app)
    const proj = await app.inject({
      method: 'POST', url: '/projects',
      headers: { authorization: `Bearer ${token}` },
      payload: { name: 'P' }
    })
    const { id } = proj.json()
    const res = await app.inject({
      method: 'POST', url: `/projects/${id}/apikeys`,
      headers: { authorization: `Bearer ${token}` },
      payload: { label: 'prod-key' }
    })
    expect(res.statusCode).toBe(201)
    expect(res.json().key).toBeDefined()
    expect(res.json().label).toBe('prod-key')
  })
})
