---
trigger: glob
globs: "*.html, *.jsx, *.tsx, *.vue, *.svelte, *.astro"
description: "Aturan pembangunan struktur halaman, jumlah bagian (minimal 8 section), ritme konten, dan interaksi UI menurut Taste Skill 2.6."
---

# Taste Skill 2.6 — Layout, Sections & Interaction

Terapkan aturan ini saat membangun komponen halaman, landing page, portofolio, maupun dashboard.

## Kuota & Struktur Bagian (Full Websites / Landing Pages)

- Buat **minimal 8 bagian (section) yang berbeda**, termasuk area pembuka (*opening/hero*), kecuali pengguna meminta lebih sedikit.
- Hitung setiap alat (*tool*) atau galeri sebagai satu bagian.
- **Jangan menghitung** navigasi, pemisah/jeda (*breaks*), catatan, kredit, dialog/modal, dan footer ke dalam jumlah 8 bagian tersebut.
- Adaptasi struktur `sequence.txt`, `body.html`, dan `body.css` bila tersedia.
- Setiap bagian harus **menjawab satu pertanyaan baru dengan bukti** yang relevan.
- Jelaskan penawaran inti segera pada guliran pertama (*first scroll*).
- **Ubah skala visual di pertengahan halaman** (*change scale midway*) agar ritme membaca tidak monoton.

## Pola Khusus per Jenis Produk

- **Software marketing:** Tampilkan satu hasil utama (*outcome*). Letakkan demo langsung, label, dan grafik secara bersamaan di bawahnya. Untuk seni abstrak gunakan `--light RRGGBB,RRGGBB` dengan teks pas tanpa media.
- **Portfolio:** Tampilkan peran, karya, kredit, dan kontak. Sediakan penjelajahan visual atau berdasarkan nama. Ubah jarak pandang (*distance*) pada proyek kedua.
- **Dashboard:** Mulai langsung di dalam tugas utama. Pasangkan jawaban dengan bukti, dan perubahan dengan efeknya. Kelompokkan label, nilai, dan satuan pada ukuran baca nyaman. Jelaskan blok yang ada. Rekonsiliasi total setelah penyaringan (lihat `rates.mjs --help` bila tersedia). Tidak ada kuota minimum section.

## Aturan Interaksi & Gerak (Motion)

- Mulai dari **contoh yang sudah berfungsi** (*working example*), bukan layar kosong.
- Letakkan kontrol tepat di dekat hasil yang dipengaruhinya.
- Untuk pilihan visual, tampilkan **pratinjau perbedaan nyata** pada setiap tombol berlabel.
- Pertahankan/pulihkan pilihan pengguna, fokus keyboard, dan posisi layar dengan baik.
- Bawa satu subjek/elemen benang merah antarbagian bila relevan.
- Animasikan objek yang memang berubah akibat interaksi. Periksa kondisi setengah transisi dan arah sebaliknya (*reverse*).
- Pertahankan guliran asli (*native scroll*), navigasi keyboard, dan sentuhan (*touch*).
- Hormati `prefers-reduced-motion` dengan langsung menampilkan hasil akhir tanpa animasi panjang.
