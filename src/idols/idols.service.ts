import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

// Shape que o frontend espera (group em vez de groupName)
function toResponse(idol: any) {
  const { groupName, ...rest } = idol
  return { ...rest, group: groupName }
}

@Injectable()
export class IdolsService {
  constructor(private readonly prisma: PrismaService) {}

  // GET /idols — todas as cartas
  async findAll() {
    const idols = await this.prisma.idol.findMany({
      orderBy: [{ generation: 'asc' }, { groupName: 'asc' }, { name: 'asc' }],
    })
    return idols.map(toResponse)
  }

  // GET /idols/pairs — pares únicos (group, generation) para o sorteio
  async findPairs(): Promise<{ group: string; generation: string }[]> {
    const rows = await this.prisma.idol.findMany({
      select:   { groupName: true, generation: true },
      distinct: ['groupName', 'generation'],
      orderBy:  [{ generation: 'asc' }, { groupName: 'asc' }],
    })
    return rows.map(r => ({ group: r.groupName, generation: r.generation }))
  }

  // GET /idols/pair?group=X&generation=Y — idols de um par específico
  async findByPair(group: string, generation: string) {
    const idols = await this.prisma.idol.findMany({
      where:   { groupName: group, generation },
      orderBy: { name: 'asc' },
    })
    return idols.map(toResponse)
  }
}
