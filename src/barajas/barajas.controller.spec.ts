import { Test, TestingModule } from '@nestjs/testing';
import { BarajasController } from './barajas.controller';

describe('BarajasController', () => {
  let controller: BarajasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BarajasController],
    }).compile();

    controller = module.get<BarajasController>(BarajasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
