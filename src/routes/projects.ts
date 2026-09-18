// ApiKey.label renamed to ApiKey.name — see migration 20260611_rename_apikey_label
import { FastifyPluginAsync } from 'fastify'

const projectsRoutes: FastifyPluginAsync = async (app) => {
  app.addHook('onRequest', app.authenticate)

  app.get('/', async (req) =>
    app.prisma.project.findMany({ where: { userId: req.userId }, orderBy: { createdAt: 'desc' } })
  )

  app.post<{ Body: { name: string } }>('/', {
    schema: { body: { type: 'object', required: ['name'], properties: { name: { type: 'string', minLength: 1 } } } }
  }, async (req, reply) => {
    const project = await app.prisma.project.create({ data: { name: req.body.name, userId: req.userId } })
    return reply.status(201).send(project)
  })

  app.get<{ Params: { id: string } }>('/:id', async (req, reply) => {
    const project = await app.prisma.project.findFirst({
      where: { id: req.params.id, userId: req.userId },
      include: { apiKeys: true }
    })
    if (!project) return reply.status(404).send({ error: 'Not found' })
    return project
  })

  app.patch<{ Params: { id: string }; Body: { name: string } }>('/:id', {
    schema: { body: { type: 'object', required: ['name'], properties: { name: { type: 'string', minLength: 1 } } } }
  }, async (req, reply) => {
    const existing = await app.prisma.project.findFirst({ where: { id: req.params.id, userId: req.userId } })
    if (!existing) return reply.status(404).send({ error: 'Not found' })
    return app.prisma.project.update({ where: { id: req.params.id }, data: { name: req.body.name } })
  })

  app.delete<{ Params: { id: string } }>('/:id', async (req, reply) => {
    const existing = await app.prisma.project.findFirst({ where: { id: req.params.id, userId: req.userId } })
    if (!existing) return reply.status(404).send({ error: 'Not found' })
    await app.prisma.project.delete({ where: { id: req.params.id } })
    return reply.status(204).send()
  })
}

export default projectsRoutes
