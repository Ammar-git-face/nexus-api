import { Module } from '@nestjs/common';
import { NinjasController } from './ninjas.controller.js';
import { NinjasService } from './ninjas.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ninja } from './ninja.entity.js';
import { NinjasRepository } from './ninja.repository.js';

@Module({
 imports: [TypeOrmModule.forFeature([Ninja])],
  controllers: [NinjasController],
  // Bug fix: NinjasService dependency and custom repository were not registered; fixed by adding NinjasRepository to providers.
  providers: [NinjasService, NinjasRepository],
  exports: [NinjasService],
})
export class NinjasModule { }
