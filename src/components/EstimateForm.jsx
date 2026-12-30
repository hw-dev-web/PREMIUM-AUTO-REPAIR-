import { useMemo, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/siteData';

export default function EstimateForm() {
  const [name, setName] = useState('');
  const [carType, setCarType] = useState('');
  const [service, setService] = useState(SERVICES[2].name);
  const [damagePart, setDamagePart] = useState('');
  const [paymentType, setPaymentType] = useState('Pribadi');
  const [notes, setNotes] = useState('');

  const message = useMemo(() => {
    const lines = [
      `Halo ${BUSINESS_INFO.name}, saya ingin meminta estimasi biaya perbaikan.`,
      '',
      `Nama: ${name.trim() || '[Isi nama Anda]'}`,
      `Tipe mobil: ${carType.trim() || '[Contoh: Honda HR-V 2022]'}`,
      `Layanan utama: ${service}`,
      `Bagian yang rusak: ${damagePart.trim() || '[Contoh: Bumper depan kanan baret]'}`,
      `Jenis pembayaran: ${paymentType}`,
    ];
    if (notes.trim()) {
      lines.push(`Catatan tambahan: ${notes.trim()}`);
    }
    lines.push('', 'Foto kerusakan akan saya kirim setelah pesan ini.');
    return lines.join('\n');
  }, [name, carType, service, damagePart, paymentType, notes]);

  const waHref = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    window.open(waHref, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-7">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="est-name" className="mb-1.5 block text-sm font-medium text-[#141618]">
              Nama Anda
            </label>
            <input
              id="est-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Mis. Budi Santoso"
              required
              className="w-full rounded-md bg-white px-4 py-3 text-[16px] text-[#141618] placeholder:text-[#7E858C] focus:ring-2 focus:ring-[#B84A27] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="est-car" className="mb-1.5 block text-sm font-medium text-[#141618]">
              Tipe &amp; tahun mobil
            </label>
            <input
              id="est-car"
              type="text"
              value={carType}
              onChange={(e) => setCarType(e.target.value)}
              placeholder="Mis. Toyota Innova 2021"
              required
              className="w-full rounded-md bg-white px-4 py-3 text-[16px] text-[#141618] placeholder:text-[#7E858C] focus:ring-2 focus:ring-[#B84A27] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="est-service" className="mb-1.5 block text-sm font-medium text-[#141618]">
              Kebutuhan layanan
            </label>
            <select
              id="est-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-md bg-white px-4 py-3 text-[16px] text-[#141618] focus:ring-2 focus:ring-[#B84A27] focus:outline-none"
            >
              {SERVICES.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="est-payment" className="mb-1.5 block text-sm font-medium text-[#141618]">
              Biaya pribadi / asuransi
            </label>
            <select
              id="est-payment"
              value={paymentType}
              onChange={(e) => setPaymentType(e.target.value)}
              className="w-full rounded-md bg-white px-4 py-3 text-[16px] text-[#141618] focus:ring-2 focus:ring-[#B84A27] focus:outline-none"
            >
              <option value="Pribadi">Pribadi</option>
              <option value="Klaim asuransi">Klaim asuransi</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="est-damage" className="mb-1.5 block text-sm font-medium text-[#141618]">
            Bagian yang rusak
          </label>
          <input
            id="est-damage"
            type="text"
            value={damagePart}
            onChange={(e) => setDamagePart(e.target.value)}
            placeholder="Mis. Bumper depan kanan baret dalam & spakbor penyok"
            required
            className="w-full rounded-md bg-white px-4 py-3 text-[16px] text-[#141618] placeholder:text-[#7E858C] focus:ring-2 focus:ring-[#B84A27] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="est-notes" className="mb-1.5 block text-sm font-medium text-[#141618]">
            Catatan tambahan (opsional)
          </label>
          <textarea
            id="est-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Mis. warna mobil putih mutiara, ingin tahu jadwal terdekat"
            className="w-full rounded-md bg-white px-4 py-3 text-[16px] text-[#141618] placeholder:text-[#7E858C] focus:ring-2 focus:ring-[#B84A27] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-[#1B6B46] px-6 py-3.5 text-[16px] font-semibold text-white transition-colors hover:bg-[#145335] sm:w-auto"
        >
          <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>Kirim ke WhatsApp</span>
        </button>

        <p className="text-sm text-[#555C63]">
          Foto kerusakan cukup dilampirkan langsung di chat WhatsApp setelah halaman terbuka.
        </p>
      </form>

      <aside className="flex flex-col justify-between rounded-lg bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-5">
        <div>
          <h3 className="text-base font-semibold text-[#141618]">Pratinjau pesan WhatsApp</h3>
          <pre className="mt-4 whitespace-pre-wrap font-sans text-[15px] leading-relaxed text-[#2F353A]">
            {message}
          </pre>
        </div>

        <p className="mt-6 text-sm text-[#555C63]">
          Nomor tujuan saat ini memakai nomor contoh sampai pemilik bengkel mengonfirmasi nomor resmi.
        </p>
      </aside>
    </div>
  );
}
