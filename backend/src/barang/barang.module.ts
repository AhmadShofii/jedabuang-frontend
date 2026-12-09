
import { Module } from '@nestjs/common';

import { BarangService } from './barang.service.js';
import { BarangController } from './barang.controller.js';
import { BarangStatistikController } from './barang-statistik.controller.js';

import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],

  controllers: [
    BarangController,
    BarangStatistikController,
  ],

  providers: [BarangService],
})
export class BarangModule { }
