---
trigger: model_decision
description: "Panduan arahan desain (Direction) dari Taste Skill 2.6 untuk pembukaan halaman publik, riset kompetitor, pemilihan komposisi, dan penataan responsif."
---

# Taste Skill 2.6 — Design Direction

Terapkan aturan ini saat merancang konsep visual, pembukaan halaman (hero), struktur navigasi, atau tata letak baru.

## Pembukaan Halaman Publik (Public Opening)

- **Jelas dalam 3 detik.** Pastikan penawaran utama dan langkah berikutnya langsung dipahami dalam tiga detik pertama.
- **Satu fokus dominan.** Biarkan satu subjek visual atau satu gagasan tipografi mendominasi area pembuka.
- **Kelompokkan teks dengan rapi.** Gunakan bahasa yang lugas dan jelas (*plain language*) serta maksimal **satu paragraf pendek** di area pembuka.
- **Pindahkan detail ke bawah.** Kecuali diminta secara eksplisit di bagian atas, pindahkan daftar harga beserta syarat, caption, pilihan varian, dan kontrol tambahan ke bagian di bawah pembuka.
- **Sediakan teks alternatif.** Pastikan media selalu memiliki `alt` text yang jelas.

## Riset Pembanding (Peers)

- Pelajari tiga situs pembanding (*peers*) melewati bagian pembuka dan cek juga tampilannya di ponsel jika memungkinkan.
- Adaptasi satu pola hubungan visual atau struktural yang kuat, lalu tutup kembali referensinya.
- Cantumkan kredit untuk karya berlisensi.
- Periksa gambar dan font dengan `node "<skill>/scripts/look.mjs" --assets <folder>` bila skrip tersedia.

## Alur Pemilihan Tata Letak (`style.mjs`)

Jika bekerja di folder skill dengan Node 22+:

```sh
node "<skill>/scripts/style.mjs" <kind> "<trade, distinctive facts, desired action>"
```

- Gunakan fakta berbahasa Inggris atau Jerman yang bersifat publik saja; hindari nama pribadi dan sintaks shell.
- Pilih `<kind>`: `site`, `product`, `place`, `portfolio`, `software` (marketing), atau `dashboard` (tool).
- Untuk materi yang tersedia tambahkan `--media photo|work|film|ui|model|data|type` dan `--single` untuk satu subjek.
- Pertahankan sekitar lima opsi yang cocok, buang yang bertentangan, lalu ulangi sekali dengan `--from id,id,... --start --type`. Tambahkan `--story` untuk halaman penuh.
- Untuk contoh yang setara gunakan `--pool N`; untuk foto ulangi `--image file.jpg`. Di Chrome/Edge sesuaikan dengan `--title "Heading"` atau `--words labels.json`. Letakkan `brand` di luar `menu`.
- Bangun hasil layak pertama yang terpilih. Pertahankan contoh, sudut pandang, posisi, tipografi, perlakuan nama, dan aksinya kecuali brief atau ukuran layar melarangnya.
- Untuk alternatif gunakan `--count 3 --sheet` dengan teks. Foto memerlukan `--embed` untuk salinan privat.

## Responsif, Navigasi & Tombol

- Baca panduan yang dirujuk, hapus slot kosong, dan **tata ulang komposisi khusus untuk ponsel** (bukan sekadar mengecilkan desktop).
- Jika tanpa Node, buat sketsa untuk ukuran desktop dan ponsel terlebih dahulu.
- Lipat tautan navigasi yang terlalu padat menggunakan pola menu mobile (`menu.css` dan `menu.js` deferred atau drawer/sheet yang rapi di React).
- Gunakan `.ts-button` bila ditawarkan. Untuk satu kontrol jalankan `node "<skill>/scripts/button.mjs" "Label"` (tambah `--href` untuk tautan).
