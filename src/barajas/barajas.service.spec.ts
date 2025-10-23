import { Test, TestingModule } from '@nestjs/testing';
import { BarajasService } from './barajas.service';

describe('BarajasService', () => {
  let service: BarajasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BarajasService],
    }).compile();

    service = module.get<BarajasService>(BarajasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
