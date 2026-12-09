-- CreateEnum
CREATE TYPE "KategoriBarang" AS ENUM ('Elektronik', 'Pakaian', 'Buku', 'Perabot', 'Lainnya');

-- CreateEnum
CREATE TYPE "StatusBarang" AS ENUM ('Dipertimbangkan', 'Didonasikan', 'Dibuang', 'Disimpan');

-- CreateTable
CREATE TABLE "Barang" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "namaKunci" TEXT NOT NULL,
    "kategori" "KategoriBarang" NOT NULL,
    "alasan" TEXT NOT NULL,
    "tanggalMasuk" TEXT NOT NULL,
    "status" "StatusBarang" NOT NULL DEFAULT 'Dipertimbangkan',
    "estimasiNilai" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "layakPakai" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Barang_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Barang_namaKunci_key" ON "Barang"("namaKunci");
