import { PrismaClient } from '@prisma/client'
import { createServer } from '../src/server'

export const prisma = new PrismaClient()

export function buildApp() {
  return createServer({ logger: false, prismaClient: prisma })
}
