import { Controller, Get, Query, BadRequestException } from '@nestjs/common'
import { IdolsService } from './idols.service'

@Controller('idols')
export class IdolsController {
  constructor(private readonly idolsService: IdolsService) {}

  // GET /idols
  @Get()
  findAll() {
    return this.idolsService.findAll()
  }

  // GET /idols/pairs
  @Get('pairs')
  findPairs() {
    return this.idolsService.findPairs()
  }

  // GET /idols/pair?group=BLACKPINK&generation=3rd
  @Get('pair')
  findByPair(
    @Query('group')      group:      string,
    @Query('generation') generation: string,
  ) {
    if (!group || !generation) {
      throw new BadRequestException('Parâmetros group e generation são obrigatórios')
    }
    return this.idolsService.findByPair(group, generation)
  }
}
