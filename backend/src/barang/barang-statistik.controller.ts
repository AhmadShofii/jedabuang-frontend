
import { Controller, Get } from '@nestjs/common';
import { BarangService } from './barang.service.js';

@Controller('statistik/barang')
export class BarangStatistikController {
    constructor(
        private readonly barangService: BarangService,
    ) { }

    @Get()
    statistik() {
        return this.barangService.statistik();
    }
}
