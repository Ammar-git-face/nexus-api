import { Test, TestingModule } from '@nestjs/testing';
import { NinjasController } from './ninjas.controller.js';
import { NinjasService } from './ninjas.service.js';

describe('NinjasController', () => {
  let controller: NinjasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NinjasController],
      // Bug fix: the unit test did not provide the controller's NinjasService dependency.
      providers: [{ provide: NinjasService, useValue: {} }],
    }).compile();

    controller = module.get<NinjasController>(NinjasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
