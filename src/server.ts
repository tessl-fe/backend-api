import Fastify, { FastifyInstance } from 'fastify'
import { PrismaClient } from '@prisma/client'

interface ServerOptions {
  logger?: boolean
  prismaClient?: PrismaClient
}

export function createServer(opts: ServerOptions = {}): FastifyInstance {
  const app = Fastify({ logger: opts.logger ?? true })

  app.get('/health', async () => ({ status: 'ok' }))

  return app
}
