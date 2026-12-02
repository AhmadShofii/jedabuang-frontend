import {
  IsBoolean,
  IsIn,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  MinLength,
} from 'class-validator';
import type { KategoriBarang, StatusBarang } from '../entities/barang.entity.js';

export const KATEGORI_VALID: KategoriBarang[] = [
  'Elektronik',
  'Pakaian',
  'Buku',
  'Perabot',
  'Lainnya',
];

export const STATUS_VALID: StatusBarang[] = [
  'Dipertimbangkan',
  'Didonasikan',
  'Dibuang',
  'Disimpan',
];

export class CreateBarangDto {
  @IsString({ message: 'Nama barang harus berupa teks.' })
  @MinLength(3, { message: 'Nama barang minimal 3 karakter.' })
  nama: string;

  @IsIn(KATEGORI_VALID, {
    message: `Kategori harus salah satu dari: ${KATEGORI_VALID.join(', ')}.`,
  })
  kategori: KategoriBarang;

  @IsString({ message: 'Alasan harus berupa teks.' })
  @MinLength(5, { message: 'Alasan minimal 5 karakter.' })
  alasan: string;

  @IsOptional()
  @IsString()
  tanggalMasuk?: string;

  @IsOptional()
  @IsIn(STATUS_VALID, {
    message: `Status harus salah satu dari: ${STATUS_VALID.join(', ')}.`,
  })
  status?: StatusBarang;

  @IsOptional()
  @IsNumber({}, { message: 'Estimasi nilai harus berupa angka.' })
  @Min(0, { message: 'Estimasi nilai tidak boleh negatif.' })
  estimasiNilai?: number;

  @IsOptional()
  @IsBoolean({ message: 'Layak pakai harus berupa boolean.' })
  layakPakai?: boolean;
}
