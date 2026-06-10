import { createServer } from './server'

const port = parseInt(process.env.PORT ?? '3001', 10)
const app = createServer()

app.listen({ port, host: '0.0.0.0' }, (err) => {
  if (err) {
    app.log.error(err)
    process.exit(1)
  }
})
