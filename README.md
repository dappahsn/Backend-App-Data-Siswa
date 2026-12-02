<div align="center">
  <h1>DataSiswa — Backend API</h1>
  <p><strong>REST API CRUD Data Siswa menggunakan Express.js dan MySQL</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Node.js-ESM-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js ESM" />
    <img src="https://img.shields.io/badge/Express-5.3-000000?style=flat-square&logo=express&logoColor=white" alt="Express 5" />
    <img src="https://img.shields.io/badge/MySQL2-3.26-4479A1?style=flat-square&logo=mysql&logoColor=white" alt="MySQL2" />
    <img src="https://img.shields.io/badge/Dotenv-18.0-ECD53F?style=flat-square&logo=dotenv&logoColor=black" alt="Dotenv" />
  </p>
</div>

---

## Ringkasan

Layanan backend untuk aplikasi **DataSiswa** yang menyediakan endpoint REST API berbasis **Express 5** dan **MySQL (`mysql2/promise`)**. Saat server dijalankan, `initDatabase()` secara otomatis memastikan database dan tabel `data_siswa` sudah tersedia sebelum menerima request.

---

## Struktur Folder

```text
backend/
├── database.sql      # Skema database db_siswa & contoh data awal
├── db.js             # Pool koneksi MySQL & fungsi initDatabase()
├── index.js          # Server Express & endpoint CRUD /api/siswa
├── package.json
├── package-lock.json
├── README.md
├── .env              # Konfigurasi lokal (diabaikan oleh .gitignore)
└── .gitignore
```

---

## Prasyarat & Instalasi

1. Pastikan **Node.js** dan **MySQL Server** sudah terpasang dan berjalan.
2. Instal dependensi:

```bash
npm install
```

3. Buat file `.env` di folder `backend/` lalu sesuaikan dengan kredensial MySQL lokal Anda:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=password_mysql_anda
DB_NAME=db_siswa
```

> **Catatan:** File `.env` sudah didaftarkan di `.gitignore` agar kredensial database lokal tidak ikut ter-push ke GitHub.

4. *(Opsional)* Jika ingin mengisi 3 data contoh awal (`001`–`003`), impor [`database.sql`](database.sql) ke MySQL. Jika tidak diimpor, tabel `data_siswa` tetap dibuat otomatis oleh [`db.js`](db.js) saat server pertama kali dijalankan.

---

## Menjalankan Server

```bash
# Mode development (auto-reload menggunakan nodemon)
npm run dev

# Mode production / standar
npm start
```

Jika koneksi MySQL berhasil, server akan berjalan di `http://localhost:5000` (atau sesuai nilai `PORT` pada `.env`).

---

## Daftar Endpoint API

| Method | Endpoint | Deskripsi | Status & Respons Utama |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Cek status API | `200` — `{"message": "API DataSiswa berjalan"}` |
| `GET` | `/api/siswa` | Ambil semua data siswa (urut numerik `kode_siswa`) | `200` — Array objek siswa |
| `GET` | `/api/siswa/:kode` | Ambil 1 data siswa berdasarkan `kode_siswa` | `200` — Objek siswa / `404` jika tidak ditemukan |
| `POST` | `/api/siswa` | Tambah siswa baru (`kode_siswa` otomatis `001`, `002`, ...) | `201` — Pesan sukses & `kode_siswa` |
| `PUT` | `/api/siswa/:kode` | Ubah data siswa berdasarkan `kode_siswa` | `200` — Pesan sukses / `404` jika tidak ditemukan |
| `DELETE` | `/api/siswa/:kode` | Hapus data siswa berdasarkan `kode_siswa` | `200` — Pesan sukses / `404` jika tidak ditemukan |

### Format Body JSON (`POST` & `PUT`)

```json
{
  "nama_siswa": "Ahmad Fauzan",
  "tgl_siswa": "2006-05-14",
  "jurusan_siswa": "Rekayasa Perangkat Lunak"
}
```

Semua field (`nama_siswa`, `tgl_siswa`, `jurusan_siswa`) wajib diisi; jika ada yang kosong, API mengembalikan status `400`.

---

## Skema Tabel (`data_siswa`)

| Kolom | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `kode_siswa` | `VARCHAR(20)` | `PRIMARY KEY` (dibuat otomatis oleh `POST /api/siswa`) |
| `nama_siswa` | `VARCHAR(100)` | Nama lengkap siswa (`NOT NULL`) |
| `tgl_siswa` | `DATE` | Tanggal siswa (`YYYY-MM-DD`, `NOT NULL`) |
| `jurusan_siswa` | `VARCHAR(100)` | Jurusan / program keahlian (`NOT NULL`) |
