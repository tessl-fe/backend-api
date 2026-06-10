import fp from 'fastify-plugin'
import { FastifyPluginAsync } from 'fastify'
import { PrismaClient } from '@prisma/client'

declare module 'fastify' {
  interface FastifyInstance {
    prisma: PrismaClient
  }
}

interface Options {
  client?: PrismaClient
}

const prismaPlugin: FastifyPluginAsync<Options> = fp(async (app, opts) => {
  const prisma = opts.client ?? new PrismaClient()
  await prisma.$connect()
  app.decorate('prisma', prisma)
  app.addHook('onClose', async () => { await prisma.$disconnect() })
})

export default prismaPlugin
