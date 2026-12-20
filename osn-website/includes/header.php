<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <title><?= htmlspecialchars($judul ?? 'PERMATA UNIMED – OSN SMP Tapanuli Utara 2026') ?></title>
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="description" content="Dokumentasi OSN SMP Kabupaten Tapanuli Utara 2026 oleh PERMATA UNIMED.">
  <link rel="icon" href="logo.webp">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <!-- ===== TOPBAR ===== -->
  <div class="topbar">
    <div class="topbar-in">
      <span>📍 Tarutung, Tapanuli Utara</span>
      <span class="hide-sm">✉️ halo@osn-taput-contoh.id</span>
      <span class="hide-sm">📞 0812-0000-0000</span>
      <button id="theme" class="theme" aria-label="Ganti tema">🌙</button>
    </div>
  </div>
  <!-- ===== HEADER ===== -->
  <header>
    <div class="header-in">
      <a class="logo" href="#beranda">
        <img src="logo.webp" alt="Logo PERMATA UNIMED">
        <span>PERMATA <small>UNIMED</small></span>
      </a>
      <button id="menuBtn" class="menu-btn" aria-label="Buka menu">☰</button>
      <nav id="nav"><a href="#beranda">Beranda</a><a href="#tentang">Tentang</a><a href="#katalog">Katalog</a><a href="#detail">Detail</a><a href="#galeri">Galeri</a><a href="#interaktif">Fitur Interaktif</a><a href="#kontak">Kontak &amp; Tim</a></nav>
    </div>
  </header>
  