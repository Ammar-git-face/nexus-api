import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateNinjaDto } from './dto/create-ninjas.dto.js';
import { NinjaCondition } from './ninjas.model.js';
import { Ninja } from './ninja.entity.js';
import { GetNinjaFilterDto } from './dto/get-ninja-filter.dto.js';
import { NinjasRepository } from './ninja.repository.js';


@Injectable()
export class NinjasService {
constructor(
  private readonly ninjasRepository: NinjasRepository,
) {}


  async DeleteNinjaById(id: string): Promise<void> {
    const deleteNinja = await this.ninjasRepository.delete(id);
    // Bug fix: deletes could report 0 affected without a useful API 404; fixed to detect both 0 and null affected counts.
    if (!deleteNinja.affected) {
      throw new NotFoundException(`Ninja with ID ${id} not found`);
    }


  }

  deleteNinjaById(id: string): Promise<void> {
    // Bug fix: the public service method name used inconsistent capitalization; fixed by providing a conventional alias.
    return this.DeleteNinjaById(id);
  }
  async getNinjaById(id: string): Promise<Ninja> {
    const found = await this.ninjasRepository.findOne({ where: { id } });

    if (!found) {
      throw new NotFoundException(`Ninja with ID ${id} not found`);
    }
    return found;
  }

  async createNinja(createNinjaDto: CreateNinjaDto): Promise<Ninja> {
    const { name, weapon, status } = createNinjaDto;

    // Bug fix: creation always ignored any valid DTO status and wrote a misspelled entity property; fixed to use status or the strong default.
    const ninja = this.ninjasRepository.create({ name, weapon, condition: status ?? NinjaCondition.strong });
    await this.ninjasRepository.save(ninja);
    return ninja;

  }

  async updateNinjaStatus(id: string, status: NinjaCondition): Promise<Ninja> {
    const ninja = await this.getNinjaById(id);
    // Bug fix: status updates wrote a misspelled, non-persisted entity property; fixed to update the canonical condition column.
    ninja.condition = status;
    await this.ninjasRepository.save(ninja);
    return ninja;
  }
  
getNinjas(filterDto: GetNinjaFilterDto): Promise<Ninja[]> {
  return this.ninjasRepository.getAll(filterDto);
}

}

