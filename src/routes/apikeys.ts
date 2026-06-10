import { FastifyPluginAsync } from 'fastify'

const apikeysRoutes: FastifyPluginAsync = async (app) => {
  app.addHook('onRequest', app.authenticate)

  app.post<{ Params: { projectId: string }; Body: { label?: string } }>(
    '/projects/:projectId/apikeys',
    { schema: { body: { type: 'object', properties: { label: { type: 'string' } } } } },
    async (req, reply) => {
      const project = await app.prisma.project.findFirst({ where: { id: req.params.projectId, userId: req.userId } })
      if (!project) return reply.status(404).send({ error: 'Project not found' })
      const apiKey = await app.prisma.apiKey.create({ data: { projectId: project.id, label: req.body.label ?? '' } })
      return reply.status(201).send(apiKey)
    }
  )

  app.delete<{ Params: { keyId: string } }>('/apikeys/:keyId', async (req, reply) => {
    const apiKey = await app.prisma.apiKey.findFirst({ where: { id: req.params.keyId }, include: { project: true } })
    if (!apiKey || apiKey.project.userId !== req.userId) return reply.status(404).send({ error: 'Not found' })
    await app.prisma.apiKey.delete({ where: { id: req.params.keyId } })
    return reply.status(204).send()
  })
}

export default apikeysRoutes
