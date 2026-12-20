<?php
$judul = 'PERMATA UNIMED – OSN SMP Tapanuli Utara 2026';
include 'includes/header.php';
?>
<main>
    <!-- 1. BERANDA -->
    <section class="view" id="v-beranda">
      <div class="hero">
        <img class="big" src="logo.webp" alt="Logo PERMATA UNIMED"><br>
        <span class="badge">✅ Kegiatan telah selesai · Arsip dokumentasi</span>
        <h1>Olimpiade Siswa Nasional (OSN) SMP<br>Kabupaten Tapanuli Utara 2026</h1>
        <p>Dokumentasi resmi kompetisi sains tingkat kabupaten untuk pelajar SMP/MTs se-Tapanuli Utara. Terima kasih kepada seluruh peserta, guru, juri, dan panitia.</p>
        <a class="btn" href="#galeri">Lihat Galeri</a> <a class="btn alt" href="#katalog">Bidang Lomba</a>
      </div>
      <div class="grid" style="margin-top:16px">
        <div class="card stat"><b>±1.500</b>Peserta SMP/MTs</div>
        <div class="card stat"><b>4</b>Bidang lomba</div>
        <div class="card stat"><b>Rp50 jt</b>Total hadiah</div>
        <div class="card stat"><b>1</b>Kabupaten: Tapanuli Utara</div>
      </div>
      <h2 style="margin-top:28px">Rekap Pelaksanaan</h2>
      <div class="grid">
        <div class="card"><div class="ico">📝</div><h3>Pendaftaran</h3>Melalui sekolah masing-masing se-Tapanuli Utara.</div>
        <div class="card"><div class="ico">🏫</div><h3>Penyisihan</h3>Ujian tertulis serentak di titik ujian kecamatan.</div>
        <div class="card"><div class="ico">🏆</div><h3>Final</h3>Babak final dan penyerahan hadiah di Tarutung.</div>
      </div>
    </section>
    <!-- 2. TENTANG -->
    <section class="view" id="v-tentang">
      <h2>Tentang Kegiatan</h2>
      <div class="card">
        <p>OSN SMP Tingkat Kabupaten Tapanuli Utara 2026 diselenggarakan oleh Persatuan Mahasiswa Tapanuli Utara Universitas Negeri Medan (PERMATA UNIMED) untuk menumbuhkan budaya berpikir ilmiah dan menemukan bibit unggul pelajar di daerah. Diikuti sekitar 1.500 siswa SMP/MTs.</p>
        <p><i>Catatan: tanggal dan data pada situs ini masih contoh.</i></p>
      </div>
      <div class="grid" style="margin-top:14px">
        <div class="card"><h3>🎯 Tujuan</h3>Mendorong minat sains pelajar dan memberi ruang berprestasi yang merata.</div>
        <div class="card"><h3>👥 Peserta</h3>Siswa kelas VII–IX SMP/MTs di Kabupaten Tapanuli Utara.</div>
        <div class="card"><h3>💰 Hadiah</h3>Total Rp50 juta untuk juara, juara umum sekolah, piala, dan sertifikat.</div>
      </div>
      <h2 style="margin-top:24px">Rincian Total Hadiah Rp50.000.000</h2>
      <div class="card wrap">
        <table>
          <tr><th>Komponen</th><th>Rincian</th><th>Subtotal</th></tr>
          <tr><td>Juara 1–3 per bidang</td><td>Rp3,5 jt / Rp2,5 jt / Rp1,5 jt × 4</td><td>Rp30.000.000</td></tr>
          <tr><td>Juara harapan</td><td>3 orang × Rp500 rb × 4 bidang</td><td>Rp6.000.000</td></tr>
          <tr><td>Juara umum sekolah</td><td>Rp6 jt / Rp4 jt / Rp2 jt</td><td>Rp12.000.000</td></tr>
          <tr><td>Piala &amp; sertifikat</td><td>Seluruh pemenang</td><td>Rp2.000.000</td></tr>
          <tr><th colspan="2">Total</th><th>Rp50.000.000</th></tr>
        </table>
      </div>
    </section>
    <!-- 3. KATALOG -->
    <section class="view" id="v-katalog">
      <h2>Katalog Bidang Lomba</h2>
      <p class="muted">Empat bidang untuk jenjang SMP. Klik kartu untuk melihat detail.</p>
      <div class="grid" id="cat"></div>
    </section>
    <!-- 4. DETAIL -->
    <section class="view" id="v-detail"><div id="det"></div></section>
    <!-- 5. GALERI -->
    <section class="view" id="v-galeri">
      <h2>Galeri Dokumentasi</h2>
      <p class="muted">Klik foto untuk memperbesar. Unggah foto kegiatan asli di bawah ini.</p>
      <div class="card upl">
        <h3>📸 Unggah Foto Dokumentasi</h3>
        <input id="upFile" type="file" accept="image/*" multiple hidden>
        <input id="upCap" placeholder="Keterangan foto (opsional), mis. Final OSN Matematika">
        <button class="btn" id="upBtn" type="button">Pilih Foto</button>
        <button class="btn alt-dark" id="upClear" type="button">Hapus Semua Foto Unggahan</button>
        <small class="muted" id="upInfo">Format gambar (JPG, PNG, WEBP). Foto tersimpan di browser ini.</small>
      </div>
      <div class="gal" id="galUp" style="margin-bottom:10px"></div>
      <div class="gal" id="gal"></div>
    </section>
    <!-- 6. FITUR INTERAKTIF -->
    <section class="view" id="v-interaktif">
      <h2>Fitur Interaktif: Coba Soal Olimpiade</h2>
      <p class="muted">Empat soal contoh, satu dari tiap bidang.</p>
      <div class="card" id="quiz" style="max-width:600px"></div>
    </section>
    <!-- 7. KONTAK & TIM -->
    <section class="view" id="v-kontak">
      <h2>Kontak &amp; Tim</h2>
      <div class="tabs">
        <div class="card">
          <h3>Kritik, Saran &amp; Permintaan Dokumen</h3>
          <input id="fn" placeholder="Nama lengkap">
          <input id="fe" placeholder="Email">
          <textarea id="fm" rows="4" placeholder="Pesan Anda"></textarea>
          <button class="btn" id="send">Kirim</button>
        </div>
        <div class="card">
          <h3>Sekretariat</h3>
          <p>📍 Tarutung, Tapanuli Utara, Sumatera Utara<br>✉️ halo@osn-taput-contoh.id<br>📞 0812-0000-0000<br>🕘 Senin–Jumat, 09.00–16.00 WIB</p>
        </div>
      </div>
      <h2 style="margin-top:24px">Tim Panitia</h2>
      <div class="grid" id="team"></div>
    </section>
  </main>
<?php include 'includes/footer.php'; ?>
