
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { BarangService } from './barang.service.js';

@Controller('statistik/barang')
@UseGuards(JwtAuthGuard)
export class BarangStatistikController {
    constructor(
        private readonly barangService: BarangService,
    ) { }

    @Get()
    statistik() {
        return this.barangService.statistik();
    }
}
