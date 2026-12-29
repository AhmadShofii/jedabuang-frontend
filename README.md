
# JedaBuang

> Barang lama, kesempatan baru.

## Deskripsi Project

JedaBuang adalah aplikasi web yang membantu pengguna mengelola
barang yang sudah tidak digunakan serta mempertimbangkan apakah
barang tersebut akan disimpan, didonasikan, atau dibuang.

Project ini dikembangkan secara bertahap dalam mata kuliah
Pemrograman Web. Pada Pekan 10, aplikasi dikembangkan dengan
mengintegrasikan REST API menggunakan NestJS dengan database
PostgreSQL melalui Prisma ORM.

Dengan implementasi ini, data barang tidak lagi disimpan
menggunakan array sementara, melainkan disimpan secara permanen
di dalam database PostgreSQL.

## Implementasi Pekan 10

- Implementasi database PostgreSQL.
- Pembuatan model database menggunakan Prisma Schema.
- Implementasi migration database.
- Pembuatan PrismaService dan PrismaModule.
- Integrasi REST API dengan Prisma ORM.
- Implementasi operasi CRUD menggunakan database.
- Mempertahankan controller dari Pekan 9.
- Pengujian persistensi data setelah restart server.
- Penambahan endpoint statistik menggunakan count dan where.
- Pengujian tampilan desktop dan mobile.

## Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| React.js | Frontend aplikasi |
| Vite | Frontend development server |
| Tailwind CSS | Styling dan responsive design |
| TypeScript | Bahasa pemrograman |
| NestJS | Backend REST API |
| PostgreSQL | Database |
| Prisma ORM 6.19.3 | Pengelolaan database |
| pgAdmin | Pengelolaan PostgreSQL |
| Git dan GitHub | Version control |

## Fitur Aplikasi

- Menambahkan barang baru.
- Menampilkan daftar barang.
- Menampilkan detail barang berdasarkan ID melalui REST API.
- Mengubah data dan status barang.
- Menghapus barang.
- Menampilkan jumlah barang berdasarkan status.
- Menyimpan data secara permanen.
- Registrasi dan login dengan password bcrypt serta JWT.
- Memproteksi CRUD barang dan statistik menggunakan Bearer token.
- Mengirim security headers melalui Helmet.
- Mengubah deskripsi bebas menjadi draf barang dengan Groq AI.
- Meminta pengguna memeriksa dan mengonfirmasi draf AI sebelum disimpan.
- Tampilan responsif pada desktop dan mobile.

## Arsitektur Sistem

```text
Frontend React + Vite
        |
        | HTTP Request / JSON Response
        |
Backend NestJS REST API
        |
        | PrismaService
        |
     Prisma ORM
        |
        | Database Query
        |
     PostgreSQL
```

## Struktur Database

Database yang digunakan adalah `jedabuang_db` dengan
model utama bernama `Barang`.

| Field | Tipe Data | Keterangan |
|---|---|---|
| id | String | Primary key UUID |
| nama | String | Nama barang |
| namaKunci | String | Nama unik untuk mencegah duplikasi |
| kategori | Enum | Kategori barang |
| alasan | String | Alasan barang dipertimbangkan |
| tanggalMasuk | String | Tanggal barang ditambahkan |
| status | Enum | Status barang |
| estimasiNilai | Float | Estimasi nilai barang |
| layakPakai | Boolean | Kondisi kelayakan barang |
| createdAt | DateTime | Waktu pembuatan data |
| updatedAt | DateTime | Waktu pembaruan data |

### Kategori Barang

- Elektronik
- Pakaian
- Buku
- Perabot
- Lainnya

### Status Barang

- Dipertimbangkan
- Didonasikan
- Dibuang
- Disimpan

## REST API Endpoints

| Method | Endpoint | Deskripsi |
|---|---|---|
| GET | `/barang` | Menampilkan seluruh barang |
| GET | `/barang/:id` | Menampilkan detail barang |
| POST | `/barang` | Menambahkan barang baru |
| PATCH | `/barang/:id` | Mengubah data barang |
| DELETE | `/barang/:id` | Menghapus barang |
| GET | `/statistik/barang` | Menampilkan statistik barang |
| POST | `/auth/register` | Membuat akun baru (password di-hash bcrypt) |
| POST | `/auth/login` | Login dan memperoleh access token JWT |
| POST | `/ai/draft-barang` | Membuat draf nama, kategori, dan alasan dari deskripsi |

Seluruh endpoint `/barang` dan `/statistik/barang` bersifat privat dan
membutuhkan header `Authorization: Bearer <token>`. Endpoint AI juga privat.
Endpoint autentikasi tetap publik.

## Struktur Folder

```text
jedabuang-frontend/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── barang/
│   │   │   ├── dto/
│   │   │   ├── entities/
│   │   │   ├── barang.controller.ts
│   │   │   ├── barang-statistik.controller.ts
│   │   │   ├── barang.module.ts
│   │   │   └── barang.service.ts
│   │   ├── prisma/
│   │   │   ├── prisma.module.ts
│   │   │   └── prisma.service.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── package.json
├── docs/
│   └── screenshots/
│       └── pekan 10/
├── public/
├── src/
├── package.json
└── README.md
```

## Cara Menjalankan Project

### 1. Persiapan

Pastikan perangkat sudah memiliki:

- Node.js
- npm
- PostgreSQL
- Git

### 2. Instalasi Frontend

Jalankan perintah berikut pada folder utama project.

```bash
npm install
npm run dev
```

Frontend dapat diakses melalui:

http://localhost:5173

### 3. Instalasi Backend

Buka terminal baru, kemudian jalankan:

```bash
cd backend
npm install
```

### 4. Konfigurasi Database

Buat database PostgreSQL dengan nama:

```text
jedabuang_db
```

Buat file `.env` pada folder backend dengan konfigurasi berikut:

```env
DATABASE_URL="postgresql://postgres:PASSWORD@localhost:5432/jedabuang_db?schema=public"
PORT=3000
JWT_SECRET="ganti-dengan-secret-acak-minimal-32-karakter"
GROQ_API_KEY="isi-dengan-api-key-dari-console.groq.com"
```

Atur `JWT_SECRET` dengan nilai acak minimal 32 karakter dan ganti PASSWORD
dengan password PostgreSQL masing-masing. Isi `GROQ_API_KEY` dengan key akun
Groq masing-masing. Jangan commit file `.env` atau menaruh API key di frontend.

### 5. Migration Prisma

Jalankan perintah berikut pada folder backend:

```bash
npx prisma migrate dev
npx prisma generate
```

### 6. Menjalankan Backend

```bash
npm run start:dev
```

Backend dapat diakses melalui:

http://localhost:3000

### 7. Auth dan keamanan Pekan 11

Password disimpan sebagai hash bcrypt, token JWT diverifikasi oleh guard
pada endpoint privat, dan Helmet memasang security header. ORM Prisma
menggunakan query berparameter untuk mengurangi risiko SQL Injection;
render teks React melakukan escaping standar untuk mengurangi risiko XSS.
Penjelasan dan daftar screenshot yang masih perlu diambil tersedia di
[docs/pekan-11.md](docs/pekan-11.md).

### 8. Pengujian API

Registrasi dan login dilakukan melalui halaman frontend atau endpoint
`POST /auth/register` dan `POST /auth/login`. Untuk menguji endpoint privat
langsung, kirim header `Authorization: Bearer <accessToken>`.

Data barang (butuh token):

http://localhost:3000/barang

Statistik barang (butuh token):

http://localhost:3000/statistik/barang

Draf barang AI (butuh token):

```http
POST http://localhost:3000/ai/draft-barang
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "description": "Kipas meja lama masih berfungsi tetapi jarang dipakai."
}
```

Hasil AI hanya mengisi draf form. Data baru disimpan setelah pengguna
memeriksa atau mengeditnya lalu menekan tombol **Tambah Barang**. Rancangan
trust boundary, mitigasi risiko LLM, dan daftar screenshot Pekan 13 ada di
[docs/pekan-13-rancangan.md](docs/pekan-13-rancangan.md).

---

## Dokumentasi Pekan 10

### 01. Pembuatan Database PostgreSQL

Pembuatan database jedabuang_db menggunakan PostgreSQL
melalui pgAdmin sebagai tempat penyimpanan data aplikasi.

![Database PostgreSQL](docs/screenshots/pekan%2010/01-database.png)

### 02. Pembuatan Schema Prisma

Pembuatan model Barang pada schema.prisma yang berisi
struktur field, tipe data, kategori, dan status barang.

![Schema Prisma](docs/screenshots/pekan%2010/02-schema-prisma.png)

### 03. Migration Prisma

Proses migration untuk menerapkan struktur Prisma Schema
ke dalam database PostgreSQL.

![Migration Prisma](docs/screenshots/pekan%2010/03-migration.png)

### 04. Implementasi PrismaService

PrismaService dibuat sebagai provider untuk menghubungkan
NestJS dengan database PostgreSQL melalui Prisma Client.

![PrismaService](docs/screenshots/pekan%2010/04-Screenshot%20PrismaService.png)

### 05. Backend Running

Backend NestJS berhasil dijalankan tanpa error kompilasi
dan berhasil terhubung dengan database PostgreSQL.

![Backend Running](docs/screenshots/pekan%2010/05-Screenshot%20Backend%20Running.png)

### 06. Pengujian CREATE Barang

Pengujian penambahan barang baru melalui aplikasi.
Data barang disimpan ke dalam PostgreSQL menggunakan
Prisma Client.

![CREATE Barang](docs/screenshots/pekan%2010/06-CREATE%20Barang.png)

### 07. Pengujian READ Barang

Pengujian endpoint GET untuk menampilkan seluruh data
barang yang tersimpan dalam database PostgreSQL.

![READ Barang](docs/screenshots/pekan%2010/07-READ%20Barang.png)

### 08. Pengujian UPDATE Barang

Pengujian perubahan data atau status barang melalui
aplikasi menggunakan endpoint PATCH.

![UPDATE Barang](docs/screenshots/pekan%2010/08-UPDATE%20Barang.png)

### 09. Pengujian DELETE Barang

Pengujian penghapusan barang melalui aplikasi menggunakan
endpoint DELETE. Data barang yang dihapus tidak lagi
tersimpan dalam database.

![DELETE Barang](docs/screenshots/pekan%2010/09-DELETE%20Barang.png)

### 10. Pengujian Persistensi Database

Pengujian dilakukan dengan menghentikan dan menjalankan
kembali backend. Data barang tetap tersedia setelah
server di-restart karena tersimpan dalam PostgreSQL.

![Persistensi Database](docs/screenshots/pekan%2010/10-Persistensi%20Database.png)

### 11. Endpoint Statistik (Fitur Tambahan)

Endpoint statistik dibuat menggunakan query count dan
where pada Prisma ORM untuk menghitung jumlah barang
berdasarkan status dan kelayakan barang.

Endpoint:

GET /statistik/barang

![Endpoint Statistik](docs/screenshots/pekan%2010/11-Endpoint%20Statistik.png)

---

## Tampilan Aplikasi

### 12. Tampilan Desktop

Tampilan aplikasi JedaBuang pada perangkat desktop
yang mencakup halaman utama, statistik, form tambah
barang, dan daftar barang.

![Tampilan Desktop](docs/screenshots/pekan%2010/12-Tampilan%20Desktop.png)

### 13. Tampilan Mobile

Tampilan responsif aplikasi JedaBuang pada perangkat
mobile.

![Tampilan Mobile](docs/screenshots/pekan%2010/13-Tampilan%20Mobile.png)

---

## Hasil Pengujian

| No | Pengujian | Hasil |
|---|---|---|
| 1 | Koneksi PostgreSQL | Berhasil |
| 2 | Migration Prisma | Berhasil |
| 3 | Integrasi PrismaService | Berhasil |
| 4 | Menjalankan backend NestJS | Berhasil |
| 5 | CREATE barang | Berhasil |
| 6 | READ barang | Berhasil |
| 7 | UPDATE barang | Berhasil |
| 8 | DELETE barang | Berhasil |
| 9 | Persistensi setelah restart | Berhasil |
| 10 | Endpoint statistik | Berhasil |
| 11 | Tampilan desktop | Berhasil |
| 12 | Tampilan mobile | Berhasil |

## Kesimpulan

Pada Pekan 10, aplikasi JedaBuang berhasil dikembangkan
dengan mengintegrasikan REST API NestJS dan database
PostgreSQL menggunakan Prisma ORM.

Penyimpanan data yang sebelumnya menggunakan array
telah digantikan dengan penyimpanan database permanen
tanpa mengubah controller CRUD sebelumnya.

Operasi CREATE, READ, UPDATE, dan DELETE dapat dilakukan
melalui aplikasi. Data tetap tersimpan meskipun backend
dihentikan dan dijalankan kembali.

Selain itu, endpoint statistik ditambahkan sebagai fitur
tambahan menggunakan query count dan where pada Prisma ORM.

## Identitas Mahasiswa

- Nama: [Ahmad Shofi]
- NIM: [1031224400024]
- Mata Kuliah: Pemrograman Web
- Tugas: Pekan 10 - Implementasi REST API, PostgreSQL dan Prisma ORM

---

**JedaBuang — Barang lama, kesempatan baru.**
