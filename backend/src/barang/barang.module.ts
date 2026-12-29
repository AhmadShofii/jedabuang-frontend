
import { Module } from '@nestjs/common';

import { BarangService } from './barang.service.js';
import { BarangController } from './barang.controller.js';
import { BarangStatistikController } from './barang-statistik.controller.js';

import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [PrismaModule, AuthModule],

  controllers: [
    BarangController,
    BarangStatistikController,
  ],

  providers: [BarangService, JwtAuthGuard],
})
export class BarangModule { }
