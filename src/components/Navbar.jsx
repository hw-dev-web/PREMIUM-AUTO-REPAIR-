import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

const NAV_LINKS = [
  { href: '#layanan', label: 'Layanan' },
  { href: '#galeri', label: 'Hasil Kerja' },
  { href: '#estimasi', label: 'Estimasi' },
  { href: '#asuransi', label: 'Asuransi' },
  { href: '#kontak', label: 'Lokasi' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const waHref = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Halo ${BUSINESS_INFO.name}, saya ingin menanyakan estimasi perbaikan bodi mobil.`
  )}`;

  return (
    <header className="sticky top-0 z-40 bg-[#F7F7F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#beranda"
          className="text-base font-bold tracking-tight text-[#141618] whitespace-nowrap"
        >
          {BUSINESS_INFO.name}
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[16px] font-medium text-[#373D43] transition-colors hover:text-[#141618]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#1B6B46] px-4 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#145335]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#141618] md:hidden"
        >
          {menuOpen ? (
            <X className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi ponsel"
          className="bg-[#FFFFFF] px-5 pb-6 pt-2 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-[16px] font-medium text-[#141618]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1B6B46] px-5 py-3 text-[16px] font-semibold text-white transition-colors hover:bg-[#145335]"
          >
            <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>Chat WhatsApp</span>
          </a>
        </nav>
      )}
    </header>
  );
}
