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

  return (
    <>
      {showPreFooter && (
        <section className="relative min-h-[75vh] flex items-center justify-center text-center px-6 py-28 overflow-hidden bg-[#09151C] text-[#F4F1EA]">
          <MathesisAmbientBackdrop interactive={false} density="compact" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-[#0B0C0E]" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <p className="text-xs tracking-[0.22em] text-white/75 uppercase mb-5">
              {t('Mulai Bersama MATHESIS', 'Mulai Bersama MATHESIS')}
            </p>
            <Kinetic as="h2" text="Siapkan standar belajar untuk *tim & diri sendiri.*" className="font-serif text-4xl sm:text-6xl font-normal leading-tight text-balance text-white" />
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

      <footer className="bg-[#0B0C0E] text-[#F4F1EA] pt-20 pb-8 px-6 md:px-12 border-t border-white/10 overflow-hidden">
        <div className="max-w-[1380px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
            <div className="md:col-span-5">
              <div className="inline-flex items-center gap-3 text-white">
                <img
                  src="/images/Logo.png"
                  alt="Logo Mathesis Learning & Bootcamp"
                  className="h-9 w-auto select-none object-contain drop-shadow-[0_0_12px_rgba(212,255,63,0.2)]"
                />
                <span className="font-serif text-lg tracking-[0.26em] uppercase">
                  
                </span>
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

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
              <div>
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

              <div>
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

              <div>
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
            </div>
          </div>

          <div
            aria-label="Mathesis"
            className="border-t border-white/10 pt-8 pb-4 select-none overflow-hidden"
          >
            <div className="flex items-baseline justify-between w-full font-serif text-[14.2vw] sm:text-[13.8vw] leading-[0.82] uppercase text-[#F4F1EA]">
              {'MATHESIS'.split('').map((char, idx) => (
                <span key={idx} aria-hidden="true">
                  {char}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10 text-xs text-[#88857D]">
            <span>{t('© 2026 MATHESIS LMS. Hak cipta dilindungi.', '© 2026 MATHESIS LMS. Hak cipta dilindungi.')}</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 text-[#C7C3B8] hover:text-white transition-colors cursor-pointer"
            >
              <span>{t('Kembali ke atas', 'Kembali ke atas')}</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}