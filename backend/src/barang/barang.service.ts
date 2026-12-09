
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';

import { CreateBarangDto } from './dto/create-barang.dto.js';
import { UpdateBarangDto } from './dto/update-barang.dto.js';
import { Barang } from './entities/barang.entity.js';

const barangSelect = {
  id: true,
  nama: true,
  kategori: true,
  alasan: true,
  tanggalMasuk: true,
  status: true,
  estimasiNilai: true,
  layakPakai: true,
} satisfies Prisma.BarangSelect;

@Injectable()
export class BarangService {
  constructor(
    private readonly prisma: PrismaService,
  ) { }

  // CREATE - Menambahkan barang
  async create(dto: CreateBarangDto): Promise<Barang> {
    const nama = dto.nama.trim();
    const alasan = dto.alasan.trim();

    this.validasiTeks(nama, alasan);

    const tanggalDefault = new Date().toLocaleDateString(
      'id-ID',
      {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'Asia/Jakarta',
      },
    );

    try {
      return await this.prisma.barang.create({
        data: {
          nama,
          namaKunci: nama.toLowerCase(),
          kategori: dto.kategori,
          alasan,
          tanggalMasuk: dto.tanggalMasuk ?? tanggalDefault,
          status: dto.status ?? 'Dipertimbangkan',
          estimasiNilai: dto.estimasiNilai ?? 0,
          layakPakai: dto.layakPakai ?? true,
        },
        select: barangSelect,
      });
    } catch (error) {
      this.handleError(error, '', nama);
    }
  }

  // READ ALL - Menampilkan semua barang
  async findAll(): Promise<Barang[]> {
    return this.prisma.barang.findMany({
      orderBy: [
        { createdAt: 'desc' },
        { id: 'asc' },
      ],
      select: barangSelect,
    });
  }

  // READ ONE - Menampilkan barang berdasarkan ID
  async findOne(id: string): Promise<Barang> {
    try {
      return await this.prisma.barang.findUniqueOrThrow({
        where: { id },
        select: barangSelect,
      });
    } catch (error) {
      this.handleError(error, id);
    }
  }

  // UPDATE - Mengubah data barang
  async update(
    id: string,
    dto: UpdateBarangDto,
  ): Promise<Barang> {
    const data: Prisma.BarangUpdateInput = {};

    const nama = dto.nama?.trim();
    const alasan = dto.alasan?.trim();

    this.validasiTeks(nama, alasan);

    if (nama !== undefined) {
      data.nama = nama;
      data.namaKunci = nama.toLowerCase();
    }

    if (dto.kategori !== undefined) {
      data.kategori = dto.kategori;
    }

    if (alasan !== undefined) {
      data.alasan = alasan;
    }

    if (dto.tanggalMasuk !== undefined) {
      data.tanggalMasuk = dto.tanggalMasuk;
    }

    if (dto.status !== undefined) {
      data.status = dto.status;
    }

    if (dto.estimasiNilai !== undefined) {
      data.estimasiNilai = dto.estimasiNilai;
    }

    if (dto.layakPakai !== undefined) {
      data.layakPakai = dto.layakPakai;
    }

    try {
      return await this.prisma.barang.update({
        where: { id },
        data,
        select: barangSelect,
      });
    } catch (error) {
      this.handleError(error, id, nama);
    }
  }

  // DELETE - Menghapus barang
  async remove(
    id: string,
  ): Promise<{ message: string; deleted: Barang }> {
    try {
      const deleted = await this.prisma.barang.delete({
        where: { id },
        select: barangSelect,
      });

      return {
        message: `Barang "${deleted.nama}" berhasil dihapus.`,
        deleted,
      };
    } catch (error) {
      this.handleError(error, id);
    }
  }

  // STATISTIK - Menghitung jumlah barang
  async statistik() {
    const [
      totalBarang,
      dipertimbangkan,
      didonasikan,
      dibuang,
      disimpan,
      layakPakai,
    ] = await this.prisma.$transaction([
      this.prisma.barang.count(),

      this.prisma.barang.count({
        where: { status: 'Dipertimbangkan' },
      }),

      this.prisma.barang.count({
        where: { status: 'Didonasikan' },
      }),

      this.prisma.barang.count({
        where: { status: 'Dibuang' },
      }),

      this.prisma.barang.count({
        where: { status: 'Disimpan' },
      }),

      this.prisma.barang.count({
        where: { layakPakai: true },
      }),
    ]);

    return {
      totalBarang,
      dipertimbangkan,
      didonasikan,
      dibuang,
      disimpan,
      layakPakai,
      tidakLayakPakai: totalBarang - layakPakai,
    };
  }

  // VALIDASI TEKS
  private validasiTeks(
    nama?: string,
    alasan?: string,
  ): void {
    if (nama !== undefined && nama.length < 3) {
      throw new BadRequestException(
        'Nama barang minimal 3 karakter.',
      );
    }

    if (alasan !== undefined && alasan.length < 5) {
      throw new BadRequestException(
        'Alasan minimal 5 karakter.',
      );
    }
  }

  // ERROR HANDLER
  private handleError(
    error: unknown,
    id: string,
    nama?: string,
  ): never {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError
    ) {
      if (error.code === 'P2002') {
        throw new ConflictException(
          `Barang dengan nama "${nama}" sudah terdaftar.`,
        );
      }

      if (error.code === 'P2025') {
        throw new NotFoundException(
          `Barang dengan ID "${id}" tidak ditemukan.`,
        );
      }
    }

    throw error;
  }
}
