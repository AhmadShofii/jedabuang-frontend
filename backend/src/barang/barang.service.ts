import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { CreateBarangDto } from './dto/create-barang.dto.js';
import { UpdateBarangDto } from './dto/update-barang.dto.js';
import { Barang } from './entities/barang.entity.js';

@Injectable()
export class BarangService {
  private barangList: Barang[] = [
    {
      id: 'barang-001',
      nama: 'Headphone Kabel Lama',
      kategori: 'Elektronik',
      alasan: 'Suara sebelah kiri sudah tidak berfungsi.',
      tanggalMasuk: '20 Okt 2026',
      status: 'Dipertimbangkan',
      estimasiNilai: 75000,
      layakPakai: false,
    },
    {
      id: 'barang-002',
      nama: 'Jaket Denim',
      kategori: 'Pakaian',
      alasan: 'Sudah jarang dipakai karena ukurannya kurang sesuai.',
      tanggalMasuk: '21 Okt 2026',
      status: 'Dipertimbangkan',
      estimasiNilai: 150000,
      layakPakai: true,
    },
    {
      id: 'barang-003',
      nama: 'Buku Kalkulus Semester 1',
      kategori: 'Buku',
      alasan: 'Mata kuliah sudah selesai dan buku masih layak digunakan.',
      tanggalMasuk: '18 Okt 2026',
      status: 'Didonasikan',
      estimasiNilai: 80000,
      layakPakai: true,
    },
  ];

  create(createBarangDto: CreateBarangDto): Barang {
    const duplikat = this.barangList.find(
      (item) =>
        item.nama.trim().toLowerCase() ===
        createBarangDto.nama.trim().toLowerCase(),
    );
    if (duplikat) {
      throw new ConflictException(
        `Barang dengan nama "${createBarangDto.nama}" sudah terdaftar.`,
      );
    }

    const tanggalDefault = new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    const barangBaru: Barang = {
      id: randomUUID(),
      nama: createBarangDto.nama.trim(),
      kategori: createBarangDto.kategori,
      alasan: createBarangDto.alasan.trim(),
      tanggalMasuk: createBarangDto.tanggalMasuk ?? tanggalDefault,
      status: createBarangDto.status ?? 'Dipertimbangkan',
      estimasiNilai: createBarangDto.estimasiNilai ?? 0,
      layakPakai: createBarangDto.layakPakai ?? true,
    };

    this.barangList.unshift(barangBaru);
    return barangBaru;
  }

  findAll(): Barang[] {
    return this.barangList;
  }

  findOne(id: string): Barang {
    const barang = this.barangList.find((item) => item.id === id);
    if (!barang) {
      throw new NotFoundException(`Barang dengan ID "${id}" tidak ditemukan.`);
    }
    return barang;
  }

  update(id: string, updateBarangDto: UpdateBarangDto): Barang {
    const index = this.barangList.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Barang dengan ID "${id}" tidak ditemukan.`);
    }

    if (updateBarangDto.nama) {
      const duplikat = this.barangList.find(
        (item) =>
          item.id !== id &&
          item.nama.trim().toLowerCase() ===
            updateBarangDto.nama!.trim().toLowerCase(),
      );
      if (duplikat) {
        throw new ConflictException(
          `Barang dengan nama "${updateBarangDto.nama}" sudah terdaftar.`,
        );
      }
    }

    const updated: Barang = {
      ...this.barangList[index],
      ...updateBarangDto,
      nama: updateBarangDto.nama
        ? updateBarangDto.nama.trim()
        : this.barangList[index].nama,
      alasan: updateBarangDto.alasan
        ? updateBarangDto.alasan.trim()
        : this.barangList[index].alasan,
    };

    this.barangList[index] = updated;
    return updated;
  }

  remove(id: string): { message: string; deleted: Barang } {
    const index = this.barangList.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Barang dengan ID "${id}" tidak ditemukan.`);
    }

    const [deleted] = this.barangList.splice(index, 1);
    return {
      message: `Barang "${deleted.nama}" berhasil dihapus.`,
      deleted,
    };
  }
}
