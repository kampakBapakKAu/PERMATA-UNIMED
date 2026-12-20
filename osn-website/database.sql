-- ============================================================
-- Database: db_osn_permata
-- Situs   : PERMATA UNIMED - OSN SMP Tapanuli Utara 2026
-- Cara pakai (XAMPP): buka phpMyAdmin > Import > pilih file ini > Go
-- ============================================================

CREATE DATABASE IF NOT EXISTS db_osn_permata
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE db_osn_permata;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS pesan_kontak, tim_panitia, kuis_soal, galeri, hasil_juara,
                     materi, rincian_hadiah, bidang_lomba, pengaturan_situs;
SET FOREIGN_KEY_CHECKS = 1;

-- ---------- 1. PENGATURAN SITUS ----------
CREATE TABLE pengaturan_situs (
  kunci VARCHAR(50) PRIMARY KEY,
  nilai VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

INSERT INTO pengaturan_situs (kunci, nilai) VALUES
('nama_organisasi', 'PERMATA UNIMED'),
('nama_lengkap',    'Persatuan Mahasiswa Tapanuli Utara Universitas Negeri Medan'),
('judul_kegiatan',  'Olimpiade Siswa Nasional (OSN) SMP Kabupaten Tapanuli Utara 2026'),
('lokasi',          'Tarutung, Tapanuli Utara, Sumatera Utara'),
('email',           'halo@osn-taput-contoh.id'),
('telepon',         '0812-0000-0000'),
('jam_layanan',     'Senin–Jumat, 09.00–16.00 WIB'),
('total_peserta',   '1500'),
('total_hadiah',    '50000000'),
('status_kegiatan', 'Selesai');

-- ---------- 2. BIDANG LOMBA ----------
CREATE TABLE bidang_lomba (
  id        VARCHAR(10) PRIMARY KEY,
  nama      VARCHAR(60) NOT NULL,
  ikon      VARCHAR(10) NOT NULL,
  peserta   INT UNSIGNED NOT NULL DEFAULT 0,
  deskripsi TEXT NOT NULL
) ENGINE=InnoDB;

INSERT INTO bidang_lomba (id, nama, ikon, peserta, deskripsi) VALUES
('mat', 'Matematika',  '➗', 430, 'Aljabar, geometri, bilangan, dan pemecahan masalah.'),
('ipa', 'IPA Terpadu', '🔬', 420, 'Fisika, kimia, dan biologi tingkat SMP dalam satu paket soal.'),
('ips', 'IPS Terpadu', '🌏', 350, 'Geografi, sejarah, ekonomi, dan sosial budaya Indonesia.'),
('inf', 'Informatika', '💻', 300, 'Berpikir komputasional, algoritma, dan literasi digital.');

-- ---------- 3. MATERI YANG DIUJIKAN ----------
CREATE TABLE materi (
  id        INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  bidang_id VARCHAR(10) NOT NULL,
  nama      VARCHAR(100) NOT NULL,
  CONSTRAINT fk_materi_bidang FOREIGN KEY (bidang_id)
    REFERENCES bidang_lomba(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

INSERT INTO materi (bidang_id, nama) VALUES
('mat', 'Bilangan & aljabar'),
('mat', 'Geometri dan pengukuran'),
('mat', 'Statistika dasar'),
('mat', 'Soal cerita & logika'),
('ipa', 'Gerak, energi, dan gaya'),
('ipa', 'Zat dan perubahannya'),
('ipa', 'Makhluk hidup & ekosistem'),
('ipa', 'Bumi dan antariksa'),
('ips', 'Geografi & peta'),
('ips', 'Sejarah Indonesia'),
('ips', 'Ekonomi dasar'),
('ips', 'Interaksi sosial & budaya'),
('inf', 'Logika & algoritma'),
('inf', 'Sistem bilangan biner'),
('inf', 'Data & spreadsheet'),
('inf', 'Keamanan digital');

-- ---------- 4. HASIL JUARA (nama masih placeholder, isi lewat phpMyAdmin) ----------
CREATE TABLE hasil_juara (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  bidang_id    VARCHAR(10) NOT NULL,
  peringkat    TINYINT UNSIGNED NOT NULL,
  nama_siswa   VARCHAR(100) NOT NULL DEFAULT '[Nama siswa]',
  asal_sekolah VARCHAR(120) NOT NULL DEFAULT '[Asal sekolah]',
  UNIQUE KEY uq_bidang_peringkat (bidang_id, peringkat),
  CONSTRAINT fk_juara_bidang FOREIGN KEY (bidang_id)
    REFERENCES bidang_lomba(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

INSERT INTO hasil_juara (bidang_id, peringkat) VALUES
('mat',1),('mat',2),('mat',3),
('ipa',1),('ipa',2),('ipa',3),
('ips',1),('ips',2),('ips',3),
('inf',1),('inf',2),('inf',3);

-- ---------- 5. RINCIAN HADIAH ----------
CREATE TABLE rincian_hadiah (
  id       INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  komponen VARCHAR(80) NOT NULL,
  rincian  VARCHAR(150) NOT NULL,
  subtotal BIGINT UNSIGNED NOT NULL
) ENGINE=InnoDB;

INSERT INTO rincian_hadiah (komponen, rincian, subtotal) VALUES
('Juara 1–3 per bidang',  'Rp3,5 jt / Rp2,5 jt / Rp1,5 jt × 4', 30000000),
('Juara harapan',         '3 orang × Rp500 rb × 4 bidang',       6000000),
('Juara umum sekolah',    'Rp6 jt / Rp4 jt / Rp2 jt',           12000000),
('Piala & sertifikat',    'Seluruh pemenang',                    2000000);

-- ---------- 6. GALERI DOKUMENTASI ----------
-- file_foto diisi nama file di folder foto/ (mis. foto/final-osn.jpg); NULL = masih placeholder emoji
CREATE TABLE galeri (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  judul      VARCHAR(100) NOT NULL,
  ikon       VARCHAR(10) NOT NULL DEFAULT '📷',
  warna      VARCHAR(40) NOT NULL DEFAULT '#c8102e,#4a0711',
  file_foto  VARCHAR(255) NULL,
  keterangan VARCHAR(255) NULL,
  dibuat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

INSERT INTO galeri (judul, ikon, warna) VALUES
('Penyerahan hadiah juara',  '🏆', '#c8102e,#4a0711'),
('Peserta mengerjakan soal', '✏️', '#3f3f46,#111113'),
('Ujian Informatika',        '💻', '#ef4444,#7f1d1d'),
('Bidang IPA Terpadu',       '🔬', '#18181b,#52525b'),
('Foto bersama panitia',     '🤝', '#9ca3af,#3f3f46'),
('Pembukaan kegiatan',       '🎤', '#b3122a,#1c1c1f'),
('Pembagian sertifikat',     '📜', '#be123c,#881337'),
('Juara umum sekolah',       '🏫', '#6b7280,#18181b');

-- ---------- 7. SOAL KUIS (fitur interaktif) ----------
CREATE TABLE kuis_soal (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  pertanyaan VARCHAR(255) NOT NULL,
  opsi_a     VARCHAR(100) NOT NULL,
  opsi_b     VARCHAR(100) NOT NULL,
  opsi_c     VARCHAR(100) NOT NULL,
  opsi_d     VARCHAR(100) NOT NULL,
  jawaban    ENUM('A','B','C','D') NOT NULL
) ENGINE=InnoDB;

INSERT INTO kuis_soal (pertanyaan, opsi_a, opsi_b, opsi_c, opsi_d, jawaban) VALUES
('Matematika: jika 5x − 4 = 21, berapa nilai x?', '3', '5', '7', '9', 'B'),
('IPA: zat hijau daun yang berperan dalam fotosintesis disebut…', 'Klorofil', 'Stomata', 'Xilem', 'Kloroplas', 'A'),
('IPS: Danau Toba terletak di provinsi…', 'Sumatera Barat', 'Aceh', 'Sumatera Utara', 'Riau', 'C'),
('Informatika: bilangan biner 1001 sama dengan desimal…', '7', '8', '9', '11', 'C');

-- ---------- 8. TIM PANITIA ----------
CREATE TABLE tim_panitia (
  id      INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nama    VARCHAR(100) NOT NULL,
  jabatan VARCHAR(80) NOT NULL
) ENGINE=InnoDB;

INSERT INTO tim_panitia (nama, jabatan) VALUES
('Dr. Rina Kusuma',     'Ketua Panitia'),
('Bima Siregar, M.Pd.', 'Ketua Dewan Juri'),
('Salsabila Hutabarat', 'Koordinator Peserta'),
('Andre Simanjuntak',   'Dokumentasi & Media');

-- ---------- 9. PESAN KONTAK (diisi dari formulir Kritik & Saran) ----------
CREATE TABLE pesan_kontak (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nama        VARCHAR(100) NOT NULL,
  email       VARCHAR(120) NOT NULL,
  pesan       TEXT NOT NULL,
  dibuat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
