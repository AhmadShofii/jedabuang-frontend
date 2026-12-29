# Pekan 11 - JWT Auth dan Keamanan Dasar

## Repository

https://github.com/AhmadShofii/jedabuang-frontend

Pastikan repository dapat diakses dosen (public atau dosen diundang sebagai collaborator).

## Implementasi dan mitigasi

Pendaftaran dan login tersedia pada `POST /auth/register` dan `POST /auth/login`. Password pendaftar di-hash memakai bcrypt dengan cost 12 dan hanya nilai hash yang disimpan pada kolom `User.passwordHash`; password asli tidak dikembalikan oleh API. Login membandingkan password menggunakan bcrypt dan menerbitkan JWT berlaku satu jam. Secret JWT dibaca dari `JWT_SECRET`, yang harus berisi nilai acak minimal 32 karakter.

Endpoint CRUD `/barang` dan statistik `/statistik/barang` memakai `JwtAuthGuard`. Guard menerima token dari `Authorization: Bearer <token>` dan mengembalikan 401 jika token tidak ada, tidak valid, atau kedaluwarsa. Frontend menambahkan header itu pada setiap request privat. Token hanya disimpan di memori aplikasi dan hilang saat halaman dimuat ulang.

Helmet dipasang sebagai middleware untuk mengirim security header HTTP. Query database menggunakan Prisma Client dengan parameter, bukan merangkai SQL dari input pengguna, sehingga mengurangi risiko SQL Injection. React juga melakukan escaping saat menampilkan teks barang; aplikasi tidak menggunakan `dangerouslySetInnerHTML`.

## Screenshot yang perlu dilampirkan

Simpan screenshot hasil pengujian di dokumen pengumpulan:

1. Response `POST /auth/login` yang menampilkan `accessToken`.
2. Browser DevTools Network untuk request `GET /barang`, terlihat `Authorization: Bearer ...`.
3. Request privat tanpa header Authorization yang menghasilkan status `401`.
4. Isi tabel `User` di PostgreSQL, terlihat `passwordHash` berupa hash bcrypt (jangan tampilkan atau bagikan password asli).
5. Browser DevTools Network response header dari backend, misalnya `x-content-type-options`, `x-frame-options`, atau `content-security-policy` yang dipasang Helmet.

Untuk screenshot 2 dan 3, gunakan Network DevTools dan nonaktifkan/cabut header Authorization atau jalankan request tanpa token. Untuk screenshot hash, gunakan data akun uji lokal, bukan password pribadi.

## Menjalankan autentikasi

Salin `backend/.env.example` menjadi `backend/.env`, sesuaikan `DATABASE_URL`, lalu ganti `JWT_SECRET` dengan secret acak minimal 32 karakter. Jalankan migrasi Prisma dari folder `backend` dengan `npx prisma migrate dev`, kemudian jalankan backend dan frontend sesuai petunjuk di README utama. Buat akun dari halaman login atau request register; setelah login, semua operasi CRUD perlu token.
