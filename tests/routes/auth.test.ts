import { describe, it, expect } from 'vitest'
import { buildApp } from '../helpers'

describe('GET /health', () => {
  const app = buildApp()
  it('returns ok', async () => {
    const res = await app.inject({ method: 'GET', url: '/health' })
    expect(res.statusCode).toBe(200)
    expect(res.json()).toEqual({ status: 'ok' })
  })
})
