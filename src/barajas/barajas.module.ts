import { Module } from '@nestjs/common';
import { BarajasService } from './barajas.service';
import { BarajasController } from './barajas.controller';

@Module({
  providers: [BarajasService],
  controllers: [BarajasController]
})
export class BarajasModule {}
