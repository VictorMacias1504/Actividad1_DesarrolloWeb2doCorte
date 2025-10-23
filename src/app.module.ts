import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BarajasModule } from './barajas/barajas.module';
import { MundialModule } from './mundial/mundial.module';

@Module({
  imports: [BarajasModule, MundialModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
