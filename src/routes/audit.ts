import { FastifyPluginAsync } from 'fastify'

const auditRoutes: FastifyPluginAsync = async (app) => {
  app.get<{ Querystring: { userId?: string } }>('/audit', async (req, reply) => {
    const { userId } = req.query
    if (!userId) return reply.status(400).send({ error: 'userId required' })
    const logs = await app.prisma.auditLog.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 100
    })
    return logs
  })
}

export default auditRoutes
