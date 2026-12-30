// Data bisnis Premium Auto Repair.
// Catatan: data kontak, alamat, jam buka, rekanan asuransi, dan kisaran harga
// berlabel contoh/draf sampai dikonfirmasi langsung oleh pemilik bengkel.

export const BUSINESS_INFO = {
  name: 'Premium Auto Repair',
  shortTagline: 'Bengkel body repair, pengecatan, dan poles mobil dengan estimasi awal lewat WhatsApp.',
  // Nomor WhatsApp placeholder format internasional (wajib diganti pemilik sebelum rilis)
  whatsappNumber: '6281200000000',
  displayPhone: '0812-0000-0000 (contoh — konfirmasi pemilik)',
  address: 'Jl. Contoh Raya No. 88, Kecamatan, Kota (konfirmasi alamat lengkap)',
  openingHours: 'Senin – Sabtu, 08.00 – 17.00 WIB (konfirmasi jam buka)',
  mapsEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=106.80%2C-6.24%2C106.86%2C-6.20&layer=mapnik',
  mapsExternalUrl: 'https://maps.google.com/?q=bengkel+body+repair',
  statusNote:
    'Contoh tampilan draf awal. Alamat, nomor WhatsApp, jam buka, kisaran biaya, dan daftar asuransi rekanan perlu dikonfirmasi pemilik sebelum dipublikasikan.',
};

export const SERVICES = [
  {
    id: 'body-repair',
    name: 'Body Repair & Ketok Panel',
    description:
      'Meluruskan panel pintu, spakbor, kap mesin, dan atap yang penyok akibat benturan ringan maupun sedang agar garis bodi kembali presisi.',
    estimate: 'Mulai dari Rp450.000 / panel (contoh)',
    duration: '1 – 3 hari kerja',
    detail: 'Pengecekan celah panel dan rangka luar sebelum proses dempul tipis.',
  },
  {
    id: 'pengecatan',
    name: 'Pengecatan Panel & Full Body',
    description:
      'Pencampuran warna menyesuaikan kode cat pabrikan untuk penyambungan mulus di satu panel maupun pengecatan ulang seluruh bodi.',
    estimate: 'Mulai dari Rp750.000 / panel (contoh)',
    duration: '2 – 4 hari kerja per panel',
    detail: 'Ruang pengecatan tertutup untuk meminimalkan debu dan hasil kilap merata.',
  },
  {
    id: 'bumper',
    name: 'Perbaikan Bumper & Lecet',
    description:
      'Menangani bumper penyok, sobek ringan, baret parkir, serta dudukan klip yang renggang tanpa langsung mengganti komponen baru bila masih layak.',
    estimate: 'Mulai dari Rp350.000 / sisi (contoh)',
    duration: '1 – 2 hari kerja',
    detail: 'Bongkar pasang rapi agar celah bumper kembali rapat dengan lampu dan spakbor.',
  },
  {
    id: 'poles',
    name: 'Poles & Perawatan Cat',
    description:
      'Menghilangkan baret halus, kusam jamur air, dan swirl mark agar pantulan permukaan cat kembali jernih setelah perbaikan maupun perawatan rutin.',
    estimate: 'Mulai dari Rp550.000 (contoh)',
    duration: '1 hari kerja',
    detail: 'Tahapan kompon dan finishing disesuaikan dengan ketebalan pernis kendaraan.',
  },
];

export const GALLERY_CASES = [
  {
    id: 'finishing-sedan',
    title: 'Simulasi perbandingan kejernihan cat (sedan abu-abu metalik)',
    category: 'Poles & Pengecatan Panel',
    duration: 'Contoh tampilan interaksi',
    summary:
      'Gunakan penggeser untuk melihat contoh perbedaan permukaan kusam (kiri) dan hasil kilap merata (kanan). Ganti kedua gambar ini dengan foto asli sebelum dan sesudah dari bengkel sebelum rilis.',
    beforeImage: '/images/hero-workshop.jpg',
    afterImage: '/images/hero-workshop.jpg',
    simulateBefore: true,
    beforeAlt: 'Simulasi tampilan permukaan cat kusam sebelum tahap poles dan finishing',
    afterAlt: 'Tampilan permukaan cat jernih setelah tahap poles dan finishing di area bengkel',
  },
];

export const WORKFLOW_STEPS = [
  {
    title: 'Kirim foto lewat WhatsApp',
    description:
      'Isi nama, tipe mobil, dan bagian yang rusak pada formulir estimasi. Foto kerusakan dikirim langsung di ruang chat.',
  },
  {
    title: 'Kisaran biaya & jadwal cek',
    description:
      'Admin membalas kisaran awal, perkiraan lama pengerjaan, serta opsi jadwal inspeksi langsung di bengkel.',
  },
  {
    title: 'Pengerjaan terukur',
    description:
      'Perbaikan panel, pencocokan warna, pengecatan di ruang tertutup, hingga tahap poles akhir sebelum diperiksa bersama.',
  },
  {
    title: 'Pemeriksaan & serah terima',
    description:
      'Pemilik memeriksa kesesuaian warna, kerapian celah panel, dan hasil kilap di bawah cahaya terang sebelum mobil dibawa pulang.',
  },
];

export const INSURANCE_PARTNERS = [
  { name: 'Asuransi Rekanan A', status: 'Contoh — konfirmasi status aktif' },
  { name: 'Asuransi Rekanan B', status: 'Contoh — konfirmasi status aktif' },
  { name: 'Asuransi Rekanan C', status: 'Contoh — konfirmasi status aktif' },
  { name: 'Asuransi Rekanan D', status: 'Contoh — konfirmasi status aktif' },
];

export const CLAIM_REQUIREMENTS = [
  'Fotokopi polis asuransi aktif dan STNK kendaraan.',
  'SIM pengemudi yang sah dan KTP pemilik polis.',
  'Surat perintah kerja (SPK) dari pihak asuransi setelah survei disetujui.',
  'Foto kerusakan dari beberapa sudut untuk memudahkan proses awal.',
];

export const TESTIMONIALS = [
  {
    quote:
      'Slot ulasan asli pelanggan — akan diisi setelah mendapat izin publikasi dari pemilik kendaraan dan konfirmasi bengkel.',
    author: 'Nama Pelanggan (Contoh)',
    car: 'Perbaikan bumper & cat panel',
  },
  {
    quote:
      'Ruang testimoni untuk pengalaman klaim asuransi atau pengecatan ulang. Tidak menggunakan ulasan fiktif pada versi rilis.',
    author: 'Nama Pelanggan (Contoh)',
    car: 'Pengecatan ulang bodi',
  },
];
