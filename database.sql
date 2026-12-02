-- Database dan Tabel untuk Aplikasi CRUD DataSiswa
-- 4 kolom: kode_siswa (PK), nama_siswa, tgl_siswa, jurusan_siswa

CREATE DATABASE IF NOT EXISTS db_siswa
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE db_siswa;

CREATE TABLE IF NOT EXISTS data_siswa (
  kode_siswa VARCHAR(20) NOT NULL PRIMARY KEY,
  nama_siswa VARCHAR(100) NOT NULL,
  tgl_siswa DATE NOT NULL,
  jurusan_siswa VARCHAR(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data contoh awal (opsional)
INSERT IGNORE INTO data_siswa (kode_siswa, nama_siswa, tgl_siswa, jurusan_siswa) VALUES
  ('001', 'Ahmad Fauzan', '2006-05-14', 'Rekayasa Perangkat Lunak'),
  ('002', 'Siti Nurhaliza', '2006-08-21', 'Teknik Komputer dan Jaringan'),
  ('003', 'Budi Santoso', '2005-11-03', 'Multimedia');
