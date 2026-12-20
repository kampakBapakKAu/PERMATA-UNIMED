var $ = function (id) { return document.getElementById(id); };
function toast(msg) {
  var t = $("toast"); t.textContent = msg; t.style.display = "block";
  setTimeout(function () { t.style.display = "none"; }, 2600);
}
/* ===== HELPER & DATA ===== */
var D = [
  { id: "mat", n: "Matematika", i: "➗", p: 430, t: "Aljabar, geometri, bilangan, dan pemecahan masalah.",
    s: ["Bilangan & aljabar", "Geometri dan pengukuran", "Statistika dasar", "Soal cerita & logika"] },
  { id: "ipa", n: "IPA Terpadu", i: "🔬", p: 420, t: "Fisika, kimia, dan biologi tingkat SMP dalam satu paket soal.",
    s: ["Gerak, energi, dan gaya", "Zat dan perubahannya", "Makhluk hidup & ekosistem", "Bumi dan antariksa"] },
  { id: "ips", n: "IPS Terpadu", i: "🌏", p: 350, t: "Geografi, sejarah, ekonomi, dan sosial budaya Indonesia.",
    s: ["Geografi & peta", "Sejarah Indonesia", "Ekonomi dasar", "Interaksi sosial & budaya"] },
  { id: "inf", n: "Informatika", i: "💻", p: 300, t: "Berpikir komputasional, algoritma, dan literasi digital.",
    s: ["Logika & algoritma", "Sistem bilangan biner", "Data & spreadsheet", "Keamanan digital"] }
];
var cur = D[0];
var G = [
  ["🏆", "Penyerahan hadiah juara", "#c8102e,#4a0711"], ["✏️", "Peserta mengerjakan soal", "#3f3f46,#111113"],
  ["💻", "Ujian Informatika", "#ef4444,#7f1d1d"], ["🔬", "Bidang IPA Terpadu", "#18181b,#52525b"],
  ["🤝", "Foto bersama panitia", "#9ca3af,#3f3f46"], ["🎤", "Pembukaan kegiatan", "#b3122a,#1c1c1f"],
  ["📜", "Pembagian sertifikat", "#be123c,#881337"], ["🏫", "Juara umum sekolah", "#6b7280,#18181b"]
];
var Q = [
  ["Matematika: jika 5x − 4 = 21, berapa nilai x?", ["3", "5", "7", "9"], 1],
  ["IPA: zat hijau daun yang berperan dalam fotosintesis disebut…", ["Klorofil", "Stomata", "Xilem", "Kloroplas"], 0],
  ["IPS: Danau Toba terletak di provinsi…", ["Sumatera Barat", "Aceh", "Sumatera Utara", "Riau"], 2],
  ["Informatika: bilangan biner 1001 sama dengan desimal…", ["7", "8", "9", "11"], 2]
];
var T = [
  ["Dr. Rina Kusuma", "Ketua Panitia"], ["Bima Siregar, M.Pd.", "Ketua Dewan Juri"],
  ["Salsabila Hutabarat", "Koordinator Peserta"], ["Andre Simanjuntak", "Dokumentasi & Media"]
];
function findBidang(id) { return D.filter(function (x) { return x.id == id; })[0]; }
/* ===== KATALOG ===== */
$("cat").innerHTML = D.map(function (x) {
  return '<div class="card item" data-id="' + x.id + '"><div class="ico">' + x.i + '</div>' +
    '<h3>' + x.n + '</h3><p class="muted" style="margin:0 0 8px">' + x.t + '</p>' +
    '<span class="tag">SMP/MTs</span><span class="tag">' + x.p + ' peserta</span></div>';
}).join("");
$("cat").onclick = function (e) {
  var el = e.target.closest(".item");
  if (el) { cur = findBidang(el.getAttribute("data-id")); location.hash = "detail"; }
};
/* ===== DETAIL ===== */
function renderDet() {
  var x = cur;
  var mx = Math.max.apply(null, D.map(function (d) { return d.p; }));
  var win = ["Juara 1", "Juara 2", "Juara 3"].map(function (j) {
    return "<tr><td>" + j + "</td><td>[Nama siswa]</td><td>[Asal sekolah]</td></tr>";
  }).join("");
  var bars = D.map(function (d) {
    return '<div class="pb"><span>' + d.n.split(" ")[0] + '</span><div><i style="width:' +
      (d.p / mx * 100) + '%"></i></div><span style="width:40px;text-align:right">' + d.p + "</span></div>";
  }).join("");
  var others = D.filter(function (y) { return y.id != x.id; }).map(function (y) {
    return '<span class="tag" style="cursor:pointer" data-id="' + y.id + '">' + y.i + " " + y.n + "</span>";
  }).join("");
  $("det").innerHTML = '<a href="#katalog" style="color:var(--accent)">← Kembali ke katalog</a>' +
    '<div class="tabs" style="margin-top:10px"><div class="card"><div class="ico">' + x.i + "</div>" +
    "<h2>Olimpiade " + x.n + " SMP</h2><p>" + x.t + "</p><h3>Materi yang Diujikan</h3><ul>" +
    x.s.map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ul>" +
    '<h3>Hasil Juara</h3><div class="wrap"><table><tr><th>Peringkat</th><th>Nama</th><th>Sekolah</th></tr>' + win + "</table></div>" +
    '<p class="muted" style="font-size:13px">Nama pemenang masih placeholder.</p></div>' +
    '<div class="card"><h3>Ringkasan</h3><p><b>Jenjang:</b> SMP/MTs<br><b>Wilayah:</b> Kab. Tapanuli Utara<br><b>Peserta:</b> ' +
    x.p + ' siswa<br><b>Status:</b> Selesai</p><h3 style="margin-top:16px">Peserta per Bidang</h3>' + bars +
    '<h3 style="margin-top:16px">Bidang Lain</h3>' + others + "</div></div>";
}
$("det").onclick = function (e) {
  var id = e.target.getAttribute("data-id");
  if (id) { cur = findBidang(id); renderDet(); scrollTo(0, 0); }
};
/* ===== GALERI ===== */
$("gal").innerHTML = G.map(function (g, i) {
  return '<button class="tile" data-i="' + i + '" style="background:linear-gradient(135deg,' + g[2] + ')">' +
    g[0] + "<small>" + g[1] + "</small></button>";
}).join("");
$("gal").onclick = function (e) {
  var t = e.target.closest(".tile");
  if (!t) return;
  var g = G[t.getAttribute("data-i")];
  $("lbc").className = ""; $("lbc").style.background = "linear-gradient(135deg," + g[2] + ")";
  $("lbc").innerHTML = g[0] + "<p>" + g[1] + "</p>";
  $("lb").className = "on";
};
$("lb").onclick = function () { $("lb").className = ""; };
/* ===== UPLOAD FOTO GALERI (disimpan di IndexedDB browser) ===== */
var photos = [], db = null;
function openDB(cb) {
  try {
    var r = indexedDB.open("galeri-osn", 1);
    r.onupgradeneeded = function () { r.result.createObjectStore("foto", { keyPath: "id", autoIncrement: true }); };
    r.onsuccess = function () { db = r.result; cb(); };
    r.onerror = function () { cb(); };
  } catch (e) { cb(); }
}
function store(mode) { return db.transaction("foto", mode).objectStore("foto"); }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function renderPhotos() {
  $("galUp").innerHTML = photos.map(function (p, i) {
    return '<div class="ph" data-u="' + i + '"><img src="' + p.url + '" alt="' + esc(p.cap || "Foto dokumentasi") + '">' +
      (p.cap ? '<span class="cap">' + esc(p.cap) + "</span>" : "") +
      '<button class="del" data-del="' + i + '" aria-label="Hapus foto">✕</button></div>';
  }).join("");
  $("upInfo").textContent = photos.length ? photos.length + " foto terunggah." : "Format gambar (JPG, PNG, WEBP). Foto tersimpan di browser ini.";
}
function addPhoto(file, cap) {
  var rec = { name: file.name, cap: cap, blob: file };
  var done = function (id) { rec.id = id; rec.url = URL.createObjectURL(file); photos.push(rec); renderPhotos(); };
  if (db) {
    var q = store("readwrite").add({ name: file.name, cap: cap, blob: file });
    q.onsuccess = function () { done(q.result); };
    q.onerror = function () { done(null); };
  } else done(null);
}
function loadPhotos() {
  if (!db) return;
  var q = store("readonly").getAll();
  q.onsuccess = function () {
    photos = q.result.map(function (r) { r.url = URL.createObjectURL(r.blob); return r; });
    renderPhotos();
  };
}
$("upBtn").onclick = function () { $("upFile").click(); };
$("upFile").onchange = function () {
  var files = [].slice.call(this.files).filter(function (f) { return /^image\//.test(f.type); });
  if (!files.length) { toast("Pilih file gambar (JPG/PNG/WEBP)"); return; }
  var cap = $("upCap").value.trim();
  files.forEach(function (f) { addPhoto(f, cap); });
  toast(files.length + " foto ditambahkan ke galeri");
  this.value = ""; $("upCap").value = "";
};
$("galUp").onclick = function (e) {
  var d = e.target.getAttribute("data-del");
  if (d !== null) {
    e.stopPropagation();
    var p = photos[+d];
    if (db && p.id != null) store("readwrite").delete(p.id);
    URL.revokeObjectURL(p.url); photos.splice(+d, 1); renderPhotos();
    return;
  }
  var t = e.target.closest(".ph");
  if (!t) return;
  var p2 = photos[+t.getAttribute("data-u")];
  $("lbc").style.background = "";
  $("lbc").className = "photo";
  $("lbc").innerHTML = '<img src="' + p2.url + '" alt="">' + (p2.cap ? "<p>" + esc(p2.cap) + "</p>" : "");
  $("lb").className = "on";
};
$("upClear").onclick = function () {
  if (!photos.length) { toast("Belum ada foto unggahan"); return; }
  if (!confirm("Hapus semua foto unggahan?")) return;
  if (db) store("readwrite").clear();
  photos.forEach(function (p) { URL.revokeObjectURL(p.url); });
  photos = []; renderPhotos();
};
openDB(loadPhotos);
/* ===== KUIS ===== */
var qi = 0, pts = 0, locked = false;
function renderQ() {
  var el = $("quiz");
  locked = false;
  if (qi >= Q.length) {
    var m = pts == 4 ? "Luar biasa, siap jadi juara! 🏆" : pts >= 2 ? "Bagus, terus berlatih!" : "Ayo coba lagi, pasti bisa!";
    el.innerHTML = '<div class="ico">🎯</div><h3>Skor kamu: ' + pts + " dari " + Q.length + "</h3><p>" + m +
      '</p><button class="btn" id="rs">Ulangi</button>';
    $("rs").onclick = function () { qi = 0; pts = 0; renderQ(); };
    return;
  }
  el.innerHTML = '<div class="bar"><i style="width:' + (qi / Q.length * 100) + '%"></i></div>' +
    "<small>Soal " + (qi + 1) + " dari " + Q.length + "</small><h3>" + Q[qi][0] + "</h3>" +
    Q[qi][1].map(function (o, i) { return '<button class="opt" data-i="' + i + '">' + o + "</button>"; }).join("") +
    '<div id="fb"></div>';
}
$("quiz").onclick = function (e) {
  var b = e.target.closest(".opt");
  if (!b || locked) return;
  locked = true;
  var i = +b.getAttribute("data-i"), c = Q[qi][2];
  var bs = $("quiz").querySelectorAll(".opt");
  bs[c].classList.add("ok");
  if (i != c) b.classList.add("no"); else pts++;
  $("fb").innerHTML = "<p>" + (i == c ? "✅ Benar!" : "❌ Kurang tepat.") + '</p><button class="btn" id="nx">' +
    (qi < Q.length - 1 ? "Lanjut" : "Lihat skor") + "</button>";
  $("nx").onclick = function () { qi++; renderQ(); };
};
/* ===== KONTAK & TIM ===== */
$("team").innerHTML = T.map(function (t) {
  return '<div class="card team"><div class="av">' + t[0].replace(/[^A-Z]/g, "").slice(0, 2) + "</div><b>" +
    t[0] + '</b><br><span class="muted">' + t[1] + "</span></div>";
}).join("");
$("send").onclick = function () {
  if (!$("fn").value || !$("fe").value || !$("fm").value) { toast("Lengkapi semua kolom dahulu"); return; }
  toast("Terima kasih, " + $("fn").value + "! Pesan Anda kami terima.");
  $("fn").value = $("fe").value = $("fm").value = "";
};
/* ===== HEADER: TEMA & MENU MOBILE ===== */
function setTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  $("theme").textContent = t == "dark" ? "☀️" : "🌙";
  try { localStorage.setItem("theme", t); } catch (e) {}
}
var saved = null; try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
$("theme").onclick = function () {
  setTheme(document.documentElement.getAttribute("data-theme") == "dark" ? "light" : "dark");
};
$("menuBtn").onclick = function () { $("nav").classList.toggle("open"); };
/* ===== FOOTER ===== */
$("year").textContent = new Date().getFullYear();
$("ftBidang").innerHTML = D.map(function (x) {
  return '<li><a href="#detail" data-id="' + x.id + '">' + x.i + " " + x.n + "</a></li>";
}).join("");
$("ftBidang").onclick = function (e) {
  var id = e.target.getAttribute("data-id");
  if (id) cur = findBidang(id);
};
document.querySelectorAll(".social a").forEach(function (a) {
  a.onclick = function () { toast("Akun " + a.getAttribute("data-s") + " akan segera ditautkan"); };
});
$("toTop").onclick = function () { scrollTo({ top: 0, behavior: "smooth" }); };
/* ===== ROUTER (7 TAMPILAN) ===== */
var names = ["beranda", "tentang", "katalog", "detail", "galeri", "interaktif", "kontak"];
function route() {
  var h = location.hash.replace("#", "");
  if (names.indexOf(h) < 0) h = "beranda";
  names.forEach(function (n) { $("v-" + n).className = "view" + (n == h ? " on" : ""); });
  [].forEach.call($("nav").children, function (a) {
    a.className = a.getAttribute("href") == "#" + h ? "on" : "";
  });
  if (h == "detail") renderDet();
  $("nav").classList.remove("open");
  scrollTo(0, 0);
}
addEventListener("hashchange", route);
renderQ();
route();
