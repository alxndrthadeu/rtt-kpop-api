import { Module } from '@nestjs/common'
import { IdolsController } from './idols.controller'
import { IdolsService } from './idols.service'
import { PrismaService } from '../prisma/prisma.service'

@Module({
  controllers: [IdolsController],
  providers:   [IdolsService, PrismaService],
})
export class IdolsModule {}
