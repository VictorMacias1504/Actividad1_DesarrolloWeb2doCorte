import { Controller, Get, Param } from '@nestjs/common';
import { BarajasService } from './barajas.service';
import { get } from 'http';
import { Tipo } from './barajas.model';


@Controller('barajas')
export class BarajasController {
    constructor(private service: BarajasService) {}
    @Get()
    getbarajas() {
        return this.service.getbarajas();
    }

    @Get(":tipo")
    getbarajasporTipo(@Param('tipo') tipo: Tipo) {
        return this.service.getcartasByTipo(tipo)
    }

}
