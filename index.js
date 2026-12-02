import cors from 'cors';
import express from 'express';
import { db, initDatabase } from './db.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Cek server berjalan
app.get('/', (req, res) => {
  res.json({ message: 'API DataSiswa berjalan' });
});

// READ: Ambil semua data siswa
app.get('/api/siswa', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT kode_siswa, nama_siswa, tgl_siswa, jurusan_siswa FROM data_siswa ORDER BY CAST(kode_siswa AS UNSIGNED) ASC, kode_siswa ASC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil data siswa', error: err.message });
  }
});

// READ: Ambil satu data siswa berdasarkan kode_siswa
app.get('/api/siswa/:kode', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT kode_siswa, nama_siswa, tgl_siswa, jurusan_siswa FROM data_siswa WHERE kode_siswa = ?',
      [req.params.kode]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Data siswa tidak ditemukan' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil data siswa', error: err.message });
  }
});

// CREATE: Tambah data siswa baru (kode_siswa otomatis 001, 002, 003, ...)
app.post('/api/siswa', async (req, res) => {
  const { nama_siswa, tgl_siswa, jurusan_siswa } = req.body;

  if (!nama_siswa?.trim() || !tgl_siswa?.trim() || !jurusan_siswa?.trim()) {
    return res.status(400).json({ message: 'Semua data siswa wajib diisi' });
  }

  try {
    const [rows] = await db.query(
      "SELECT MAX(CAST(kode_siswa AS UNSIGNED)) AS maxKode FROM data_siswa WHERE kode_siswa REGEXP '^[0-9]+$'"
    );
    const nextNumber = (rows[0].maxKode || 0) + 1;
    const kodeBaru = String(nextNumber).padStart(3, '0');

    await db.query(
      'INSERT INTO data_siswa (kode_siswa, nama_siswa, tgl_siswa, jurusan_siswa) VALUES (?, ?, ?, ?)',
      [kodeBaru, nama_siswa.trim(), tgl_siswa, jurusan_siswa.trim()]
    );

    res.status(201).json({
      message: `Data siswa berhasil ditambahkan (Kode: ${kodeBaru})`,
      kode_siswa: kodeBaru,
    });
  } catch (err) {
    res.status(500).json({ message: 'Gagal menambahkan data siswa', error: err.message });
  }
});

// UPDATE: Ubah data siswa berdasarkan kode_siswa
app.put('/api/siswa/:kode', async (req, res) => {
  const { nama_siswa, tgl_siswa, jurusan_siswa } = req.body;

  if (!nama_siswa?.trim() || !tgl_siswa?.trim() || !jurusan_siswa?.trim()) {
    return res.status(400).json({ message: 'Semua data siswa wajib diisi' });
  }

  try {
    const [result] = await db.query(
      'UPDATE data_siswa SET nama_siswa = ?, tgl_siswa = ?, jurusan_siswa = ? WHERE kode_siswa = ?',
      [nama_siswa.trim(), tgl_siswa, jurusan_siswa.trim(), req.params.kode]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Data siswa tidak ditemukan' });
    }
    res.json({ message: 'Data siswa berhasil diperbarui' });
  } catch (err) {
    res.status(500).json({ message: 'Gagal memperbarui data siswa', error: err.message });
  }
});

// DELETE: Hapus data siswa berdasarkan kode_siswa
app.delete('/api/siswa/:kode', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM data_siswa WHERE kode_siswa = ?', [req.params.kode]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Data siswa tidak ditemukan' });
    }
    res.json({ message: 'Data siswa berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ message: 'Gagal menghapus data siswa', error: err.message });
  }
});

// Jalankan server setelah database siap
initDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server berjalan di http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Gagal koneksi ke MySQL:', err.message);
    process.exit(1);
  });
