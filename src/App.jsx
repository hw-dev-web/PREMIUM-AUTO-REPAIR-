import { Clock, MapPin, MessageCircle, Phone, ShieldCheck, Wrench } from 'lucide-react';
import Navbar from './components/Navbar';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import EstimateForm from './components/EstimateForm';
import {
  BUSINESS_INFO,
  CLAIM_REQUIREMENTS,
  GALLERY_CASES,
  INSURANCE_PARTNERS,
  SERVICES,
  TESTIMONIALS,
  WORKFLOW_STEPS,
} from './data/siteData';

export default function App() {
  const directWaHref = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Halo ${BUSINESS_INFO.name}, saya ingin berkonsultasi mengenai perbaikan bodi mobil.`
  )}`;

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#141618]">
      <Navbar />

      <main>
        {/* 1. Pembukaan halaman publik (Opening / Hero) */}
        <section id="beranda" className="bg-[#F7F7F5] pb-16 pt-8 sm:pb-24 sm:pt-12">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-[#141618] sm:text-5xl lg:text-6xl">
                Perbaikan bodi dan cat mobil yang rapi, jelas sejak estimasi awal.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#464D54]">
                Kirim foto lecet, penyok, atau kebutuhan cat ulang lewat WhatsApp untuk mendapat kisaran biaya dan jadwal pengecekan sebelum datang ke bengkel.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#estimasi"
                  className="inline-flex items-center justify-center rounded-md bg-[#B84A27] px-6 py-3.5 text-[16px] font-semibold text-white transition-colors hover:bg-[#94391C]"
                >
                  Minta estimasi biaya
                </a>
                <a
                  href={directWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#FFFFFF] px-6 py-3.5 text-[16px] font-semibold text-[#141618] transition-colors hover:bg-[#EAEAE6]"
                >
                  <MessageCircle className="h-5 w-5 text-[#1B6B46]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Hubungi WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="mt-10 overflow-hidden rounded-lg bg-[#E6E6E2] sm:mt-14">
              <img
                src="/images/hero-workshop.jpg"
                alt="Area pengerjaan Premium Auto Repair dengan teknisi memeriksa pantulan cat sedan abu-abu metalik"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* 2. Penjelasan penawaran inti pada guliran pertama */}
        <section id="standar" className="bg-[#FFFFFF] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#141618] sm:text-4xl">
                  Tahu ruang lingkup pengerjaan sebelum mobil masuk bengkel.
                </h2>
              </div>
              <div className="space-y-6 text-lg leading-relaxed text-[#464D54] lg:col-span-7">
                <p>
                  Banyak pemilik mobil ragu memperbaiki bodi karena tidak tahu kisaran biaya, lama pengerjaan, maupun kecocokan warna cat. Di {BUSINESS_INFO.name}, informasi awal dirangkum lebih dulu lewat pesan WhatsApp agar Anda bisa merencanakan waktu dengan tenang.
                </p>
                <div className="grid gap-6 pt-2 sm:grid-cols-2">
                  <div>
                    <h3 className="text-base font-semibold text-[#141618]">Pencocokan warna teliti</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-[#555C63]">
                      Komposisi cat disesuaikan dengan kode warna pabrikan dan kondisi pernis panel sekitarnya.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#141618]">Komunikasi langsung</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-[#555C63]">
                      Estimasi awal, kebutuhan klaim asuransi, dan jadwal inspeksi ditangani dalam satu percakapan.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Layanan utama (tanpa deretan 3 kartu klise) */}
        <section id="layanan" className="bg-[#F7F7F5] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-[#141618] sm:text-4xl">
                Layanan bengkel
              </h2>
              <p className="mt-3 text-lg text-[#464D54]">
                Fokus pada perbaikan bodi luar, pengecatan ulang, dan perawatan permukaan cat. Kisaran biaya bersifat contoh sampai dikonfirmasi pemilik.
              </p>
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="divide-y divide-[#DFDFDA] lg:col-span-7">
                {SERVICES.map((item) => (
                  <article key={item.id} className="py-7 first:pt-0 last:pb-0">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                      <h3 className="text-xl font-semibold text-[#141618]">{item.name}</h3>
                      <span className="text-sm font-medium text-[#B84A27]">{item.duration}</span>
                    </div>
                    <p className="mt-2.5 text-[16px] leading-relaxed text-[#464D54]">
                      {item.description}
                    </p>
                    <p className="mt-2 text-sm text-[#555C63]">
                      {item.detail} — <strong className="font-medium text-[#141618]">{item.estimate}</strong>
                    </p>
                  </article>
                ))}
              </div>

              <div className="space-y-5 lg:col-span-5">
                <figure className="overflow-hidden rounded-lg bg-[#E6E6E2]">
                  <img
                    src="/images/hero-workshop.jpg"
                    alt="Teknisi memeriksa kesesuaian kilap cat dan celah panel spakbor depan"
                    className="aspect-[4/3] w-full object-cover object-[68%_45%]"
                    loading="lazy"
                  />
                  <figcaption className="bg-[#FFFFFF] px-4 py-3 text-sm text-[#555C63]">
                    Pemeriksaan kilap dan kerapian sambungan panel di bawah pencahayaan merata.
                  </figcaption>
                </figure>
                <div className="rounded-lg bg-[#FFFFFF] p-6">
                  <h3 className="text-base font-semibold text-[#141618]">
                    Persiapan sebelum datang ke bengkel
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-[#464D54]">
                    <li>Foto bagian rusak dari jarak dekat dan satu sudut agak jauh.</li>
                    <li>Sebutkan tipe mobil, tahun, dan warna cat sesuai STNK.</li>
                    <li>Sampaikan apakah pengerjaan pribadi atau melalui klaim asuransi.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Galeri sebelum & sesudah interaktif */}
        <section id="galeri" className="bg-[#FFFFFF] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold tracking-tight text-[#141618] sm:text-4xl">
                  Hasil sebelum dan sesudah
                </h2>
                <p className="mt-3 text-lg text-[#464D54]">
                  Contoh ilustrasi perbandingan perbaikan bumper. Foto asli hasil kerja bengkel dapat langsung menggantikan file gambar ini sebelum rilis.
                </p>
              </div>
            </div>

            <div className="mt-10">
              {GALLERY_CASES.map((item) => (
                <div key={item.id} className="space-y-6">
                  <BeforeAfterSlider item={item} />
                  <div className="grid gap-4 pt-2 sm:grid-cols-3">
                    <div>
                      <p className="text-sm text-[#555C63]">Unit contoh</p>
                      <p className="mt-1 text-base font-semibold text-[#141618]">{item.title}</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#555C63]">Jenis pengerjaan</p>
                      <p className="mt-1 text-base font-semibold text-[#141618]">
                        {item.category} ({item.duration})
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-[#555C63]">Ringkasan</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#464D54]">{item.summary}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Perubahan skala visual di pertengahan halaman — Alur pengerjaan */}
        <section id="proses" className="bg-[#16181A] py-20 text-white sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Alur pengerjaan dari tanya harga hingga serah terima
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[#C7CCD1]">
                Empat tahap sederhana agar pemilik mobil tidak perlu bolak-balik hanya untuk menanyakan gambaran biaya awal.
              </p>
            </div>

            <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((step) => (
                <div key={step.title} className="space-y-3">
                  <Wrench className="h-5 w-5 text-[#E07A54]" strokeWidth={1.75} aria-hidden="true" />
                  <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                  <p className="text-[15px] leading-relaxed text-[#B6BCC2]">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Formulir minta estimasi biaya lewat WhatsApp */}
        <section id="estimasi" className="bg-[#F7F7F5] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-[#141618] sm:text-4xl">
                Minta estimasi lewat WhatsApp
              </h2>
              <p className="mt-3 text-lg text-[#464D54]">
                Lengkapi informasi singkat di bawah ini supaya admin bisa langsung memberi kisaran biaya yang relevan.
              </p>
            </div>

            <div className="mt-10">
              <EstimateForm />
            </div>
          </div>
        </section>

        {/* 7. Info asuransi & alur klaim */}
        <section id="asuransi" className="bg-[#FFFFFF] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="text-3xl font-bold tracking-tight text-[#141618] sm:text-4xl">
                  Informasi klaim asuransi
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-[#464D54]">
                  Daftar rekanan di samping masih berupa contoh. Pastikan status kerja sama aktif dikonfirmasi langsung kepada admin sebelum mengajukan klaim.
                </p>
              </div>

              <div className="space-y-10 lg:col-span-7">
                <div>
                  <h3 className="text-base font-semibold text-[#141618]">
                    Daftar asuransi rekanan (contoh draf)
                  </h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {INSURANCE_PARTNERS.map((partner) => (
                      <li
                        key={partner.name}
                        className="flex items-start gap-3 rounded-md bg-[#F7F7F5] p-4"
                      >
                        <ShieldCheck
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#555C63]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-medium text-[#141618]">{partner.name}</p>
                          <p className="text-sm text-[#555C63]">{partner.status}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-[#141618]">Dokumen yang umumnya disiapkan</h3>
                  <ul className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-[#464D54]">
                    {CLAIM_REQUIREMENTS.map((req) => (
                      <li key={req}>{req}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Ruang testimoni pelanggan asli */}
        <section id="testimoni" className="bg-[#F7F7F5] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-[#141618] sm:text-4xl">
                Ulasan pelanggan
              </h2>
              <p className="mt-3 text-[16px] text-[#464D54]">
                Bagian ini disiapkan khusus untuk ulasan asli pelanggan yang telah memberi izin publikasi.
              </p>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {TESTIMONIALS.map((item, idx) => (
                <blockquote key={idx} className="rounded-lg bg-[#FFFFFF] p-7 sm:p-8">
                  <p className="text-[16px] leading-relaxed text-[#2F353A]">{item.quote}</p>
                  <footer className="mt-5">
                    <p className="font-semibold text-[#141618]">{item.author}</p>
                    <p className="text-sm text-[#555C63]">{item.car}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Lokasi, jam buka & kontak */}
        <section id="kontak" className="bg-[#FFFFFF] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="space-y-6 lg:col-span-5">
                <h2 className="text-3xl font-bold tracking-tight text-[#141618] sm:text-4xl">
                  Lokasi dan jam operasional
                </h2>
                <div className="space-y-5 text-[16px] text-[#2F353A]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#555C63]" strokeWidth={1.75} aria-hidden="true" />
                    <p>{BUSINESS_INFO.address}</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-1 h-5 w-5 shrink-0 text-[#555C63]" strokeWidth={1.75} aria-hidden="true" />
                    <p>{BUSINESS_INFO.openingHours}</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-1 h-5 w-5 shrink-0 text-[#555C63]" strokeWidth={1.75} aria-hidden="true" />
                    <p>{BUSINESS_INFO.displayPhone}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={directWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-[#1B6B46] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#145335]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>Chat WhatsApp</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.mapsExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-md bg-[#F7F7F5] px-5 py-3 text-[15px] font-semibold text-[#141618] transition-colors hover:bg-[#E7E7E2]"
                  >
                    Buka peta
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-lg bg-[#E6E6E2] lg:col-span-7">
                <iframe
                  title={`Peta lokasi ${BUSINESS_INFO.name} (contoh)`}
                  src={BUSINESS_INFO.mapsEmbedUrl}
                  className="h-80 w-full border-0 sm:h-96"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#16181A] py-12 text-[#B6BCC2]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <div className="max-w-xl space-y-2">
            <p className="text-base font-semibold text-white">{BUSINESS_INFO.name}</p>
            <p className="text-sm leading-relaxed">{BUSINESS_INFO.statusNote}</p>
          </div>
          <p className="text-sm text-[#8F969E]">
            Fitur cek status pengerjaan memakai nomor servis direncanakan pada tahap 2.
          </p>
        </div>
      </footer>
    </div>
  );
}
