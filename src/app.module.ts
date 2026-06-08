import { Module } from '@nestjs/common'
import { IdolsModule } from './idols/idols.module'

@Module({
  imports: [IdolsModule],
})
export class AppModule {}
