---
trigger: model_decision
description: "Daftar periksa kualitas, inspeksi visual responsif, dan uji interaksi akhir (QA) dari Taste Skill 2.6."
---

# Taste Skill 2.6 — QA & Verification

Terapkan aturan ini sebelum menyelesaikan tugas frontend untuk memastikan tampilan, aksesibilitas, dan alur interaksi berfungsi dengan baik.

## Inspeksi Visual Lokal (`look.mjs`)

Jika skrip Taste Skill tersedia di lingkungan kerja:

```sh
node "<skill>/scripts/look.mjs" index.html --kind <kind>
```

- Gunakan hanya pada HTML lokal tepercaya atau server `loopback` (`localhost`/`127.0.0.1`).
- Tambahkan flag `--full` untuk memeriksa situs secara menyeluruh dari atas sampai bawah.
- Tinjau tangkapan layar di folder `.taste-skill/look/`:
  - **Ukuran seperempat (quarter size):** Kelompokkan ulang teks yang terasa terpencar atau kurang menyatu.
  - **Ukuran penuh (full size):** Periksa tipografi, pemotongan gambar (*crop*), dan ketepatan redaksi kata.
- Bandingkan bagian tampilan yang paling lemah dengan referensi pembanding (*peer*) dan perbaiki hingga setara atau lebih baik.

## Pengujian Interaksi & Aksesibilitas

- Uji **aksi utama** (*main action*) halaman serta kemampuan kembali dengan keyboard (**keyboard return** / `Tab` + `Enter` / `Escape` / fokus).
- Untuk HTML offline tepercaya, gunakan `--task steps.json --motion task` bila tersedia.
- Lewati pengiriman formulir nyata ke server produksi, tautan eksternal, dan unduhan otomatis saat pengujian otomatis.
- Periksa keterbacaan dan tata letak di layar ponsel (mobile-first) maupun desktop.
- Pastikan tidak ada elemen yang meluap secara horizontal (*horizontal overflow*) dan kontras teks memadai.
- **Laporkan hasil dan kekurangan secara jujur:** sampaikan apa saja yang sudah diverifikasi dan data/pengujian apa yang masih menjadi celah atau perlu konfirmasi pemilik bisnis.
