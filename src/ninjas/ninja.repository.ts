import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ninja } from './ninja.entity.js';  
import { GetNinjaFilterDto } from './dto/get-ninja-filter.dto.js';
import { NinjaCondition } from './ninjas.model.js';
@Injectable()
export class NinjasRepository {
  constructor(
    @InjectRepository(Ninja)
    private readonly repository: Repository<Ninja>,
  ) {}

  // Bug fix: NinjasService called Repository methods that this custom repository did not expose; fixed by forwarding standard operations.
  create(data: Partial<Ninja>): Ninja {
    return this.repository.create(data);
  }

  save(ninja: Ninja): Promise<Ninja> {
    return this.repository.save(ninja);
  }

  delete(id: string): Promise<{ affected?: number | null }> {
    return this.repository.delete(id);
  }

  findOne(options: { where: { id: string } }): Promise<Ninja | null> {
    return this.repository.findOne(options);
  }

  async getAll(filterDto: GetNinjaFilterDto): Promise<Ninja[]> {
    const { status, search } = filterDto;
    const query = this.repository.createQueryBuilder('ninja');
    // Bug fix: filtering used a field that the DTO never defined and an entity column name that did not exist.
    if (status) {
      query.andWhere('ninja.condition = :condition', {
        condition: status,
      });
    }
    if (search) {
      query.andWhere(
        '(ninja.name ILIKE :search OR ninja.weapon ILIKE :search)',
        { search: `%${search}%` },
      );
    }

    return query.getMany();
  }
}