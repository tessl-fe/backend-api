import { FastifyPluginAsync } from 'fastify'
import bcrypt from 'bcryptjs'
import { randomBytes } from 'crypto'

const REFRESH_TTL_MS = 30 * 24 * 60 * 60 * 1000

const authRoutes: FastifyPluginAsync = async (app) => {
  app.post<{ Body: { email: string; password: string } }>('/register', {
    schema: {
      body: {
        type: 'object', required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email' },
          password: { type: 'string', minLength: 8 }
        }
      }
    }
  }, async (req, reply) => {
    const { email, password } = req.body
    if (await app.prisma.user.findUnique({ where: { email } })) {
      return reply.status(409).send({ error: 'Email already registered' })
    }
    const passwordHash = await bcrypt.hash(password, 10)
    const user = await app.prisma.user.create({ data: { email, passwordHash } })
    const accessToken = app.jwt.sign({ sub: user.id, email }, { expiresIn: '15m' })
    const refreshToken = randomBytes(32).toString('hex')
    await app.prisma.refreshToken.create({
      data: { token: refreshToken, userId: user.id, expiresAt: new Date(Date.now() + REFRESH_TTL_MS) }
    })
    return reply.status(201).send({ accessToken, refreshToken })
  })

  app.post<{ Body: { email: string; password: string } }>('/login', {
    schema: {
      body: {
        type: 'object', required: ['email', 'password'],
        properties: { email: { type: 'string' }, password: { type: 'string' } }
      }
    }
  }, async (req, reply) => {
    const { email, password } = req.body
    const user = await app.prisma.user.findUnique({ where: { email } })
    if (!user || !await bcrypt.compare(password, user.passwordHash)) {
      return reply.status(401).send({ error: 'Invalid credentials' })
    }
    await app.prisma.user.update({ where: { id: user.id }, data: { lastActiveAt: new Date() } })
    const accessToken = app.jwt.sign({ sub: user.id, email }, { expiresIn: '15m' })
    const refreshToken = randomBytes(32).toString('hex')
    await app.prisma.refreshToken.create({
      data: { token: refreshToken, userId: user.id, expiresAt: new Date(Date.now() + REFRESH_TTL_MS) }
    })
    return { accessToken, refreshToken }
  })

  app.post<{ Body: { refreshToken: string } }>('/refresh', {
    schema: {
      body: {
        type: 'object', required: ['refreshToken'],
        properties: { refreshToken: { type: 'string' } }
      }
    }
  }, async (req, reply) => {
    const stored = await app.prisma.refreshToken.findUnique({
      where: { token: req.body.refreshToken },
      include: { user: true }
    })
    if (!stored || stored.expiresAt < new Date()) {
      return reply.status(401).send({ error: 'Invalid or expired refresh token' })
    }
    const accessToken = app.jwt.sign({ sub: stored.user.id, email: stored.user.email }, { expiresIn: '15m' })
    return { accessToken }
  })
}

export default authRoutes
