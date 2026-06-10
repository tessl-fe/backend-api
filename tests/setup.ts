import { execSync } from 'child_process'
import { existsSync, unlinkSync } from 'fs'

process.env.DATABASE_URL = 'file:./test.db'
process.env.JWT_SECRET = 'test-secret-do-not-use-in-prod'

beforeAll(() => {
  if (existsSync('./test.db')) unlinkSync('./test.db')
  execSync('npx prisma db push --accept-data-loss', {
    env: { ...process.env, DATABASE_URL: 'file:./test.db' },
    stdio: 'pipe'
  })
})

afterAll(() => {
  if (existsSync('./test.db')) unlinkSync('./test.db')
})
