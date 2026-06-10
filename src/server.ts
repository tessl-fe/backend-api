import Fastify, { FastifyInstance } from 'fastify'
import { PrismaClient } from '@prisma/client'
import prismaPlugin from './plugins/prisma'
import jwtPlugin from './plugins/jwt'
import authRoutes from './routes/auth'

interface ServerOptions {
  logger?: boolean
  prismaClient?: PrismaClient
}

export function createServer(opts: ServerOptions = {}): FastifyInstance {
  const app = Fastify({ logger: opts.logger ?? true })

  app.register(prismaPlugin, { client: opts.prismaClient })
  app.register(jwtPlugin)

  app.get('/health', async () => ({ status: 'ok' }))

  app.register(authRoutes, { prefix: '/auth' })

  return app
}
