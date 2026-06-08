import 'reflect-metadata'
import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  app.enableCors({
    origin: process.env.FRONTEND_URL ?? 'http://localhost:3002',
    methods: ['GET'],
  })

  const port = process.env.PORT ?? 3001
  await app.listen(port)
  console.log(`API rodando em http://localhost:${port}`)
}

bootstrap()
