import fp from 'fastify-plugin'
import fastifyJwt from '@fastify/jwt'
import { FastifyRequest, FastifyReply } from 'fastify'

declare module 'fastify' {
  interface FastifyInstance {
    authenticate: (req: FastifyRequest, reply: FastifyReply) => Promise<void>
  }
  interface FastifyRequest {
    userId: string
  }
}

export default fp(async (app) => {
  app.register(fastifyJwt, {
    secret: process.env.JWT_SECRET ?? 'forge-dev-secret-change-in-prod'
  })

  app.decorate('authenticate', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const payload = await request.jwtVerify<{ sub: string }>()
      request.userId = payload.sub
    } catch (err) {
      reply.send(err)
    }
  })
})
