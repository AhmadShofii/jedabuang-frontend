export type KategoriBarang =
  | 'Elektronik'
  | 'Pakaian'
  | 'Buku'
  | 'Perabot'
  | 'Lainnya';

export type StatusBarang =
  | 'Dipertimbangkan'
  | 'Didonasikan'
  | 'Dibuang'
  | 'Disimpan';

export class Barang {
  id: string;
  nama: string;
  kategori: KategoriBarang;
  alasan: string;
  tanggalMasuk: string;
  status: StatusBarang;
  estimasiNilai: number;
  layakPakai: boolean;
}
