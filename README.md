# JedaBuang — Fullstack (React + NestJS)

Aplikasi **JedaBuang** membantu pengguna mencatat dan mempertimbangkan kembali barang-barang lama sebelum memutuskan untuk mendonasikan, menyimpan, atau membuangnya.

## Struktur Proyek

- `src/` — Frontend React + Vite
- `backend/` — Backend NestJS (struktur MVC dengan resource `barang`, in-memory CRUD, DTO + `class-validator`, `ValidationPipe` global, serta `NotFoundException` & `ConflictException`)
- `backend/requests.http` — Daftar request untuk pengujian endpoint menggunakan REST Client

## Cara Menjalankan

### 1. Jalankan Backend (NestJS)
```bash
cd backend
npm install
npm run start:dev
```
Backend berjalan di `http://localhost:3000`.

### 2. Jalankan Frontend (React + Vite)
```bash
npm install
npm run dev
```
Frontend berjalan di `http://localhost:5173`.

## Endpoint API (`Barang`)

| Method | Endpoint | Deskripsi |
| --- | --- | --- |
| `GET` | `/barang` | Mengambil semua data barang |
| `GET` | `/barang/:id` | Mengambil satu barang berdasarkan ID |
| `POST` | `/barang` | Menambahkan barang baru (validasi DTO) |
| `PATCH` | `/barang/:id` | Mengubah data/status barang |
| `DELETE` | `/barang/:id` | Menghapus barang |

## Screenshot Pengujian

Simpan screenshot pengujian REST Client dan alur frontend pada folder `docs/screenshots/` dan lampirkan di sini sebelum pengumpulan.
