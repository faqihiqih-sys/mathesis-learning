import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Kinetic } from './fx';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { useI18n } from '../i18n';
import { MathesisAmbientBackdrop } from './MathesisAmbientBackdrop';

interface PreFooterAndFooterProps {
  showPreFooter?: boolean;
  onNavigate: (path: string) => void;
}

export function PreFooterAndFooter({
  showPreFooter = true,
  onNavigate,
}: PreFooterAndFooterProps) {
  const { t } = useI18n();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const bottomBarRef = useRef<HTMLDivElement | null>(null);
  const [inFooterArea, setInFooterArea] = useState(false);
  const [atVeryBottom, setAtVeryBottom] = useState(false);
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });

  useEffect(() => {
    const footerEl = footerRef.current;
    if (!footerEl) return;

    const footerObserver = new IntersectionObserver(
      ([entry]) => {
        setInFooterArea(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    footerObserver.observe(footerEl);

    const checkScrollBottom = () => {
      const scrollPos = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      setAtVeryBottom(docHeight - scrollPos < 84);
    };

    checkScrollBottom();
    window.addEventListener('scroll', checkScrollBottom, { passive: true });
    window.addEventListener('resize', checkScrollBottom);

    return () => {
      footerObserver.disconnect();
      window.removeEventListener('scroll', checkScrollBottom);
      window.removeEventListener('resize', checkScrollBottom);
    };
  }, []);

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlow({ x, y, active: true });
  };

  const handlePointerLeave = () => {
    setGlow((prev) => ({ ...prev, active: false }));
  };

  const showDock = inFooterArea && !atVeryBottom;

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative isolate"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: glow.active ? 1 : 0,
          background: `radial-gradient(480px circle at ${glow.x}% ${glow.y}%, rgba(212, 255, 63, 0.09), rgba(56, 189, 248, 0.05) 40%, transparent 72%)`,
        }}
      />

      {showPreFooter && (
        <section className="relative z-10 min-h-[75vh] flex items-center justify-center text-center px-6 py-28 overflow-hidden bg-[#09151C]/90 text-[#F4F1EA]">
          <MathesisAmbientBackdrop interactive={false} density="compact" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-[#0B0C0E]" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <p className="text-xs tracking-[0.22em] text-white/75 uppercase mb-5">
              {t('Mulai Bersama MATHESIS', 'Mulai Bersama MATHESIS')}
            </p>
            <Kinetic
              as="h2"
              text="Siapkan standar belajar untuk *tim & diri sendiri.*"
              className="font-serif text-4xl sm:text-6xl font-normal leading-tight text-balance text-white"
            />
            <p className="mt-5 text-sm sm:text-base text-[#DEDAD0] max-w-lg mx-auto leading-relaxed">
              {t(
                'Kelola modul SOP, pantau progres peserta, dan verifikasi kelulusan KKM dalam satu sistem pembelajaran terstruktur.',
                'Kelola modul SOP, pantau progres peserta, dan verifikasi standar kelulusan dalam satu platform belajar terstruktur.'
              )}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="/courses"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/courses');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#F4F1EA] text-[#111315] px-6 py-3 text-sm font-medium hover:bg-white transition-colors cursor-pointer"
              >
                <span>{t('Buka modul belajar', 'Buka modul belajar')}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/admissions"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/admissions');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-3 text-sm font-medium hover:bg-white/20 transition-colors cursor-pointer"
              >
                <span>{t('Lihat rekap tim', 'Lihat rekap tim')}</span>
              </a>
            </div>
          </div>
        </section>
      )}

      <footer
        ref={footerRef}
        className="relative z-10 bg-[#0B0C0E]/95 text-[#F4F1EA] pt-20 pb-0 px-6 md:px-12 border-t border-white/10"
      >
        <div className="relative z-10 max-w-[1380px] mx-auto flex flex-col">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-5 sm:pb-12">
            <div className="md:col-span-4">
              <div className="inline-flex items-center gap-3 text-white">
                <img
                  src="/images/Logo.png"
                  alt="Logo Mathesis Learning & Bootcamp"
                  className="h-9 w-auto select-none object-contain drop-shadow-[0_0_12px_rgba(212,255,63,0.2)]"
                />
                <span className="font-serif text-lg tracking-[0.26em] uppercase"></span>
              </div>
              <p className="mt-4 text-sm text-[#9E9B92] max-w-xs leading-relaxed">
                {t(
                  'Platform pembelajaran terstruktur untuk onboarding tim, penguasaan SOP, evaluasi KKM, dan belajar mandiri.',
                  'Sistem pembelajaran terstruktur untuk onboarding tim, penguasaan SOP, evaluasi pemahaman, dan belajar mandiri.'
                )}
              </p>

              <a
                href="/admissions"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/admissions');
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-medium text-white hover:bg-white hover:text-[#111315] transition-colors cursor-pointer"
              >
                <span>Jadwalkan konsultasi belajar</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)_minmax(0,0.9fr)] gap-x-6 gap-y-6 sm:gap-x-8 text-sm">
              <div className="min-w-0">
                <h3 className="font-sans text-xs tracking-[0.18em] text-[#7E7B73] uppercase mb-4">
                  {t('Navigasi', 'Explore')}
                </h3>
                <ul className="space-y-2.5 text-[#D6D2C7]">
                  <li>
                    <a
                      href="/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/');
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {t('Beranda', 'Beranda')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/courses"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/courses');
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {t('Modul Belajar', 'Modul')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/about"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/about');
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {t('Tentang', 'Tentang')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/gallery"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/gallery');
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {t('Ruang Belajar', 'Ruang Belajar')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/journal"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/journal');
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {t('Panduan', 'Panduan')}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="min-w-0">
                <h3 className="font-sans text-xs tracking-[0.18em] text-[#7E7B73] uppercase mb-4">
                  Kelas
                </h3>
                <ul className="space-y-2.5 text-[#D6D2C7]">
                  <li>
                    <a
                      href="/courses/it-arsitektur-sistem"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/courses/it-arsitektur-sistem');
                      }}
                      className="hover:text-white transition-colors"
                    >
                      IT & Rekayasa Sistem
                    </a>
                  </li>
                  <li>
                    <a
                      href="/courses/fisika-mekanika-gelombang"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/courses/fisika-mekanika-gelombang');
                      }}
                      className="hover:text-white transition-colors"
                    >
                      Fisika Terapan
                    </a>
                  </li>
                  <li>
                    <a
                      href="/courses/kimia-stoikiometri-kesetimbangan"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/courses/kimia-stoikiometri-kesetimbangan');
                      }}
                      className="hover:text-white transition-colors"
                    >
                      Kimia Dasar
                    </a>
                  </li>
                  <li>
                    <a
                      href="/courses/matematika-aljabar-kalkulus"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/courses/matematika-aljabar-kalkulus');
                      }}
                      className="hover:text-white transition-colors"
                    >
                      Matematika Terapan
                    </a>
                  </li>
                </ul>
              </div>

              <div className="min-w-0 col-span-2 grid grid-cols-2 gap-x-6 items-center sm:col-span-1 sm:flex sm:flex-col sm:justify-between sm:items-stretch">
                <div className="min-w-0">
                  <h3 className="font-sans text-xs tracking-[0.18em] text-[#7E7B73] uppercase mb-4">
                    Dukungan
                  </h3>
                  <ul className="space-y-2.5 text-[#D6D2C7]">
                    <li>
                      <a
                        href="/admissions"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('/admissions');
                        }}
                        className="hover:text-white transition-colors"
                      >
                        {t('Rekap & Penilaian', 'Academic Advising')}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/about"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('/about');
                        }}
                        className="hover:text-white transition-colors"
                      >
                        {t('Mentor & Instruktur', 'Mentor & Pengampu')}
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="pb-1 flex items-center gap-3 text-[#D6D2C7]">
                  <a
                    href="https://www.linkedin.com/in/achmad-faqihuddin-117336386"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="hover:text-[#D4FF3F] transition-colors"
                  >
                    <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                    </svg>
                  </a>
                  <a
                    href="https://github.com/faqihiqih-sys"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="hover:text-[#D4FF3F] transition-colors"
                  >
                    <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2A10 10 0 0 0 2 12C2 16.42 4.87 20.17 8.84 21.5C9.34 21.58 9.52 21.27 9.52 21C9.52 20.77 9.51 19.98 9.51 19.15C6.73 19.65 6.14 18.18 6.14 18.18C5.68 17.02 5.03 16.71 5.03 16.71C4.12 16.09 5.1 16.1 5.1 16.1C6.1 16.17 6.63 17.13 6.63 17.13C7.52 18.65 8.97 18.21 9.54 17.96C9.63 17.31 9.89 16.87 10.17 16.62C7.95 16.37 5.62 15.51 5.62 11.68C5.62 10.59 6.01 9.7 6.64 9C6.54 8.75 6.2 7.73 6.74 6.36C6.74 6.36 7.58 6.09 9.5 7.39C10.3 7.17 11.15 7.06 12 7.06C12.85 7.06 13.7 7.17 14.5 7.39C16.42 6.09 17.26 6.36 17.26 6.36C17.8 7.73 17.46 8.75 17.36 9C17.99 9.7 18.38 10.59 18.38 11.68C18.38 15.52 16.04 16.37 13.82 16.62C14.18 16.93 14.5 17.55 14.5 18.49C14.5 19.83 14.49 20.91 14.49 21.24C14.49 21.51 14.67 21.82 15.18 21.72C19.14 20.4 22 16.65 22 12A10 10 0 0 0 12 2Z" />
                    </svg>
                  </a>
                  <a
                    href="mailto:faqihiqih@gmail.com"
                    aria-label="Email"
                    className="hover:text-[#D4FF3F] transition-colors"
                  >
                    <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20 4H4A2 2 0 0 0 2 6V18A2 2 0 0 0 4 20H20A2 2 0 0 0 22 18V6A2 2 0 0 0 20 4M20 8L12 13L4 8V6L12 11L20 6V8Z" />
                    </svg>
                  </a>
                  <a
                    href="https://wa.me/6285930411943"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="hover:text-[#D4FF3F] transition-colors"
                  >
                    <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7.03 8.48 7.03 9.71C7.03 10.94 7.92 12.13 8.05 12.3C8.17 12.46 9.81 15.05 12.38 16.05C14.51 16.88 14.94 16.72 15.4 16.68C15.86 16.63 16.89 16.07 17.1 15.48C17.31 14.89 17.31 14.38 17.25 14.28C17.18 14.17 17.01 14.11 16.76 13.98C16.51 13.86 15.28 13.25 15.05 13.17C14.82 13.08 14.65 13.04 14.48 13.29C14.31 13.54 13.83 14.11 13.68 14.28C13.54 14.44 13.39 14.46 13.14 14.34C12.89 14.21 12.08 13.95 11.12 13.09C10.37 12.42 9.87 11.6 9.73 11.35C9.58 11.1 9.71 10.96 9.84 10.84C9.95 10.73 10.1 10.54 10.22 10.4C10.35 10.25 10.39 10.15 10.47 9.98C10.56 9.81 10.51 9.67 10.45 9.54C10.39 9.42 9.89 8.19 9.68 7.69C9.48 7.21 9.27 7.27 9.12 7.26C8.97 7.25 8.69 7.33 8.53 7.33Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div aria-label="Mathesis" className="pt-2 sm:pt-6 pb-4 select-none">
            <div className="flex items-baseline justify-between w-full font-serif text-[14.2vw] sm:text-[13.8vw] leading-[0.82] uppercase text-[#F4F1EA]">
              {'MATHESIS'.split('').map((char, idx) => (
                <span key={idx} aria-hidden="true">
                  {char}
                </span>
              ))}
            </div>
          </div>

          <div
            ref={bottomBarRef}
            className="flex flex-1 items-center justify-between gap-2 sm:gap-4 border-t border-white/10 py-3 text-[10px] sm:text-xs text-slate-300"
          >
            <span>{t('Made by FQH Studio', 'Made by FQH Studio')}</span>

            <span className="text-center">
              {t('© 2026 • All rights reserved', '© 2026 • All rights reserved')}
            </span>

            <span className="text-right text-slate-400">
              {t('Learning & bootcamp', 'Learning & bootcamp')}
            </span>
          </div>
        </div>
      </footer>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={t('Kembali ke atas', 'Kembali ke atas')}
        className={`fixed right-4 bottom-5 sm:right-6 sm:bottom-6 z-30 inline-flex items-center gap-1.5 rounded-full bg-[#111518]/85 backdrop-blur-sm border border-white/15 px-3.5 py-2 text-[11px] sm:text-xs font-medium text-[#F4F1EA] shadow-lg transition-all duration-200 cursor-pointer hover:border-[#D4FF3F]/60 hover:text-[#D4FF3F] ${
          showDock
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{t('Kembali ke atas', 'Kembali ke atas')}</span>
      </button>
    </div>
  );
}