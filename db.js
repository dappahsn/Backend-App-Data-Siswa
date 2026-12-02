import 'dotenv/config';
import mysql from 'mysql2/promise';

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'db_siswa',
  dateStrings: true,
  allowPublicKeyRetrieval: true,
};

export const db = mysql.createPool(dbConfig);

// Membuat database dan tabel data_siswa otomatis jika belum ada
export async function initDatabase() {
  const conn = await mysql.createConnection({
    host: dbConfig.host,
    port: dbConfig.port,
    user: dbConfig.user,
    password: dbConfig.password,
    allowPublicKeyRetrieval: true,
  });

  await conn.query(`CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\``);
  await conn.query(`USE \`${dbConfig.database}\``);
  await conn.query(`
    CREATE TABLE IF NOT EXISTS data_siswa (
      kode_siswa VARCHAR(20) NOT NULL PRIMARY KEY,
      nama_siswa VARCHAR(100) NOT NULL,
      tgl_siswa DATE NOT NULL,
      jurusan_siswa VARCHAR(100) NOT NULL
    )
  `);
  await conn.end();
}
