import { Menu, X, ArrowUpRight, Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { AppRoute } from '../types/lms';
import { useI18n } from '../i18n';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (path: string) => void;
  onOpenTutor: () => void;
  onOpenPalette: () => void;
}

export function Navbar({ currentRoute, onNavigate, onOpenTutor, onOpenPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const lastScrollYRef = useRef(0);
  const { t } = useI18n();

  useEffect(() => {
    lastScrollYRef.current = window.scrollY || 0;

    const handleScroll = () => {
      const currentY = window.scrollY || 0;
      const delta = currentY - lastScrollYRef.current;

      if (mobileOpen) {
        setHiddenOnScroll(false);
        lastScrollYRef.current = currentY;
        return;
      }

      if (currentY <= 48) {
        setHiddenOnScroll(false);
      } else if (delta > 6) {
        setHiddenOnScroll(true);
      } else if (delta < -6) {
        setHiddenOnScroll(false);
      }

      lastScrollYRef.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileOpen]);

  const navLinks: { label: string; path: string; page: AppRoute['page'] }[] = [
    { label: t('Kelas', 'Kelas'), path: '/courses', page: 'courses' },
    { label: t('Dasbor', 'Dasbor'), path: '/dashboard', page: 'dashboard' },
    { label: t('Tentang', 'About'), path: '/about', page: 'about' },
    { label: t('Ruang Belajar', 'Learning Spaces'), path: '/gallery', page: 'gallery' },
    { label: t('Panduan', 'Guide'), path: '/journal', page: 'journal' },
    { label: t('Rekap Tim', 'Rekap Tim'), path: '/admissions', page: 'admissions' },
  ];

  const handleNavClick = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={`fixed top-4 md:top-5 left-0 right-0 z-40 px-4 md:px-8 pointer-events-none transition-transform duration-300 ease-out ${
        hiddenOnScroll ? '-translate-y-28' : 'translate-y-0'
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-[1320px] pointer-events-auto"
      >
        <div className="flex items-center justify-between gap-6 rounded-full bg-[#363532]/92 backdrop-blur-md border border-white/10 px-5 py-2 md:px-6 md:py-2 shadow-[0_12px_36px_rgba(0,0,0,0.24)]">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/');
            }}
            className="inline-flex items-center gap-2.5 text-[#F4F1EA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-sm"
          >
            <img
              src="/images/Logo.png"
              alt="Logo Mathesis Learning & Bootcamp"
              className="h-7 w-auto select-none object-contain drop-shadow-[0_0_10px_rgba(212,255,63,0.2)] md:h-8"
            />
            <span className="font-serif text-[15px] md:text-base tracking-[0.28em] uppercase">
              
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-[13px] font-normal text-[#F4F1EA]/88"
          >
            {navLinks.map((item) => {
              const isActive =
                currentRoute.page === item.page ||
                (item.page === 'courses' && currentRoute.page === 'course-detail');
              return (
                <a
                  key={item.path}
                  href={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.path);
                  }}
                  className={`transition-colors whitespace-nowrap shrink-0 py-1 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:bg-[#F4F1EA] after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-sm ${
                    isActive
                      ? 'text-white after:w-full'
                      : 'hover:text-white after:w-0 hover:after:w-full'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/courses"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/courses');
              }}
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#F4F1EA] text-[#1C1B18] px-5 py-2.5 text-xs font-medium tracking-wide hover:bg-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{t('Mulai belajar', 'Mulai belajar')}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenPalette}
              title="Cari (Ctrl+K)"
              aria-label="Cari kelas dan materi"
              className="hidden md:inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/20 text-[#F4F1EA] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenTutor}
              title={t('Buka Asisten Belajar', 'Open Study Assistant')}
              aria-label={t('Buka Asisten Belajar', 'Open Study Assistant')}
              className="hidden md:inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F4F1EA] text-[#1C1B18] hover:bg-white transition-colors cursor-pointer shrink-0"
            >
              <span className="flex items-center gap-[3px]" aria-hidden="true">
                <span className="w-[1.5px] h-3 bg-[#1C1B18] rounded-full" />
                <span className="w-[1.5px] h-3 bg-[#1C1B18] rounded-full" />
                <span className="w-[1.5px] h-3 bg-[#1C1B18] rounded-full" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F4F1EA] text-[#1C1B18] hover:bg-white transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="mt-2 rounded-2xl bg-[#2B2A27]/96 backdrop-blur-xl border border-white/12 p-5 md:hidden shadow-2xl"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('/');
                  }}
                  className="text-base text-[#F4F1EA] py-2 border-b border-white/10"
                >
                  {t('Beranda', 'Beranda')}
                </a>
                {navLinks.map((item) => (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.path);
                    }}
                    className="text-base text-[#F4F1EA] py-2 border-b border-white/10"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-2 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => handleNavClick('/courses')}
                    className="w-full rounded-full bg-[#F4F1EA] text-[#1C1B18] py-3 text-sm font-semibold cursor-pointer"
                  >
                    {t('Mulai belajar', 'Mulai belajar')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenTutor();
                    }}
                    className="w-full rounded-full border border-white/20 text-[#F4F1EA] py-3 text-sm font-medium cursor-pointer"
                  >
                    {t('Tanya Asisten Belajar', 'Tanya Asisten Belajar')}
                  </button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}