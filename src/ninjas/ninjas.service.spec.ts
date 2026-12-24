import { Test, TestingModule } from '@nestjs/testing';
import { NinjasService } from './ninjas.service.js';
import { NinjasRepository } from './ninja.repository.js';

describe('NinjasService', () => {
  let service: NinjasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      // Bug fix: the unit test did not provide the service's NinjasRepository dependency.
      providers: [
        NinjasService,
        { provide: NinjasRepository, useValue: {} },
      ],
    }).compile();

    service = module.get<NinjasService>(NinjasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
