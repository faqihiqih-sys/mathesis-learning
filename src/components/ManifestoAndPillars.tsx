import { Kinetic } from './fx';

import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { DISCIPLINE_PILLARS } from '../data/mathesisData';
import type { CourseDiscipline } from '../types/lms';
import { useI18n } from '../i18n';

interface ManifestoAndPillarsProps {
  onSelectDiscipline: (discipline: CourseDiscipline) => void;
  onOpenTutor?: () => void;
  onNavigateAbout: () => void;
  onNavigate?: (path: string) => void;
}

/* =========================================================
   MANIFESTO CONTENT
========================================================= */

const MANIFESTO_TOKENS: { text: string; accent?: boolean }[] = [
  { text: 'Mathesis' },
  { text: 'dibangun' },
  { text: 'atas' },
  { text: 'keyakinan' },
  { text: 'bahwa' },
  { text: 'setiap' },
  { text: 'proses' },
  { text: 'belajar' },
  { text: 'membutuhkan' },
  { text: 'arah,', accent: true },
  { text: 'ketelitian,', accent: true },
  { text: 'dan' },
  { text: 'pemahaman' },
  { text: 'yang' },
  { text: 'mendalam.', accent: true },

  { text: 'Sebagai' },
  { text: 'platform' },
  { text: 'Learning' },
  { text: 'Management' },
  { text: 'System' },
  { text: '(LMS),' },
  { text: 'Mathesis' },
  { text: 'menghadirkan' },
  { text: 'ruang' },
  { text: 'belajar' },
  { text: 'terstruktur' },
  { text: 'untuk' },
  { text: 'mendalami' },
  { text: 'teknologi' },
  { text: 'informasi,' },
  { text: 'fisika,' },
  { text: 'kimia,' },
  { text: 'dan' },
  { text: 'matematika' },
  { text: 'melalui' },
  { text: 'materi,' },
  { text: 'latihan,' },
  { text: 'serta' },
  { text: 'evaluasi' },
  { text: 'yang' },
  { text: 'terintegrasi.', accent: true },

  { text: 'Kami' },
  { text: 'percaya' },
  { text: 'bahwa' },
  { text: 'pembelajaran' },
  { text: 'yang' },
  { text: 'baik' },
  { text: 'bukan' },
  { text: 'sekadar' },
  { text: 'mencapai' },
  { text: 'hasil,' },
  { text: 'tetapi' },
  { text: 'juga' },
  { text: 'membangun' },
  { text: 'pemahaman' },
  { text: 'yang' },
  { text: 'bertahan.', accent: true },
];

/* =========================================================
   MANIFESTO WORD ANIMATION
========================================================= */

function ManifestoWord({
  text,
  accent,
  index,
  total,
  progress,
}: {
  text: string;
  accent?: boolean;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.88;
  const end = start + 0.025;

  const opacity = useTransform(
    progress,
    [start, end],
    [0.16, 1],
    { clamp: true }
  );

  return (
    <motion.span
      style={{ opacity }}
      className={`inline ${
        accent
          ? 'italic text-[#8C6D46]'
          : 'text-[#1C1B18]'
      }`}
    >
      {text}{' '}
    </motion.span>
  );
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export function ManifestoAndPillars({
  onSelectDiscipline,
  onNavigateAbout,
  onNavigate,
}: ManifestoAndPillarsProps) {
  const { t } = useI18n();
  const reduceMotion = useReducedMotion();

  const handleOpenStudySpace = () => {
    if (onNavigate) {
      onNavigate('/gallery');
      return;
    }
    window.history.pushState({}, '', '/gallery');
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* =======================================================
     GLOBAL PAGE SCROLL
  ======================================================= */

  const { scrollY } = useScroll();
  const manifestoRef = useRef<HTMLElement>(null);

  const [manifestoRange, setManifestoRange] = useState({
    start: 0,
    end: 1,
  });

  useEffect(() => {
    const section = manifestoRef.current;
    if (!section) return;

    const updateManifestoRange = () => {
      const rect = section.getBoundingClientRect();
      const absoluteTop = rect.top + window.scrollY;
      const sectionHeight = section.offsetHeight;
      const viewportHeight = window.innerHeight;

      const stickyDistance = Math.max(
        1,
        sectionHeight - viewportHeight
      );

      setManifestoRange({
        start: absoluteTop,
        end: absoluteTop + stickyDistance,
      });
    };

    updateManifestoRange();
    window.addEventListener('resize', updateManifestoRange);

    const resizeObserver = new ResizeObserver(updateManifestoRange);
    resizeObserver.observe(section);
    resizeObserver.observe(document.documentElement);

    window.addEventListener('load', updateManifestoRange);

    return () => {
      window.removeEventListener('resize', updateManifestoRange);
      window.removeEventListener('load', updateManifestoRange);
      resizeObserver.disconnect();
    };
  }, []);

  const manifestoProgress = useTransform(
    scrollY,
    [manifestoRange.start, manifestoRange.end],
    [0, 1],
    { clamp: true }
  );

  /* =======================================================
     DISCIPLINE HORIZONTAL SCROLL (SMOOTH SPRING TRACK)
  ======================================================= */

  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const trackViewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxScrollX, setMaxScrollX] = useState(0);

  useEffect(() => {
    const updateTrackBounds = () => {
      const viewportEl = trackViewportRef.current;
      const trackEl = trackRef.current;
      if (!viewportEl || !trackEl) return;

      const styles = window.getComputedStyle(viewportEl);
      const padLeft = parseFloat(styles.paddingLeft) || 0;
      const padRight = parseFloat(styles.paddingRight) || 0;
      const innerWidth = viewportEl.clientWidth - padLeft - padRight;

      const distance = Math.max(0, trackEl.scrollWidth - innerWidth);
      setMaxScrollX(distance);
    };

    updateTrackBounds();

    const resizeObserver = new ResizeObserver(updateTrackBounds);
    if (trackViewportRef.current) {
      resizeObserver.observe(trackViewportRef.current);
    }
    if (trackRef.current) {
      resizeObserver.observe(trackRef.current);
    }

    window.addEventListener('resize', updateTrackBounds);
    return () => {
      window.removeEventListener('resize', updateTrackBounds);
      resizeObserver.disconnect();
    };
  }, []);

  const { scrollYProgress: trackProgress } = useScroll({
    target: trackWrapperRef,
    offset: ['start start', 'end end'],
  });

  const rawTrackX = useTransform(
    trackProgress,
    [0.03, 0.93],
    [0, -maxScrollX],
    { clamp: true }
  );

  const smoothTrackX = useSpring(rawTrackX, {
    stiffness: 95,
    damping: 26,
    mass: 0.5,
    restDelta: 0.5,
  });

  const trackX = reduceMotion ? rawTrackX : smoothTrackX;

  return (
    <>
      {/* ===================================================
          SECTION 4 — ABOUT MATHESIS LMS
      =================================================== */}

      <section
        id="about-mathesis"
        ref={manifestoRef}
        className="relative h-[220vh] bg-[#F4F1EA] text-[#1C1B18]"
      >
        <div className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden px-6 pt-[92px] pb-7 md:px-10">
          {/* SECTION TITLE */}
          <div className="mx-auto flex w-full max-w-[1240px] items-center gap-3">
            <span className="text-[11px] font-medium tracking-[0.18em] text-[#8C6D46]">
              01
            </span>
            <span className="h-px w-7 bg-[#8C6D46]/55" />
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#7A756B]">
              {t('TENTANG MATHESIS LMS', 'ABOUT MATHESIS LMS')}
            </span>
          </div>

          {/* MANIFESTO TEXT */}
          <div className="my-auto mx-auto w-full max-w-[1240px]">
            <p className="font-serif text-[clamp(1.45rem,3.15vw,2.85rem)] font-normal leading-[1.2] tracking-[-0.015em] text-balance">
              {MANIFESTO_TOKENS.map((token, idx) => (
                <ManifestoWord
                  key={`${token.text}-${idx}`}
                  text={token.text}
                  accent={token.accent}
                  index={idx}
                  total={MANIFESTO_TOKENS.length}
                  progress={manifestoProgress}
                />
              ))}
            </p>
          </div>

          {/* BOTTOM ACTION */}
          <div className="mx-auto flex w-full max-w-[1240px] flex-wrap items-center gap-6 pt-4">
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigateAbout();
              }}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#1C1B18] px-6 py-3 text-xs font-medium text-[#F4F1EA] transition-colors hover:bg-[#2E2D29] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1B18] sm:text-sm"
            >
              <span>{t('Metodologi kami', 'Our methodology')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <span className="text-xs tracking-wide text-[#7A756B]">
              {t(
                'Terstruktur · Terukur · Berkelanjutan',
                'Structured · Measurable · Sustainable'
              )}
            </span>
          </div>
        </div>
      </section>

      {/* ===================================================
          SECTION 5 — DISCIPLINE HORIZONTAL SCROLL
      =================================================== */}

      <section
        ref={trackWrapperRef}
        className="relative h-[320vh] md:h-[260vh] bg-[#0F1012] text-[#F4F1EA]"
      >
        <div
          ref={trackViewportRef}
          className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden px-6 pt-20 pb-6 md:px-10"
        >
          {/* SECTION HEADING */}
          <div className="mx-auto w-full max-w-[1360px]">
            <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <Kinetic
                as="h2"
                text="Satu platform, *setiap alur belajar*"
                className="font-serif text-3xl font-normal leading-tight text-balance sm:text-5xl md:text-[3.25rem]"
              />

              <p className="max-w-xs text-xs leading-relaxed text-[#C7C3B8] sm:text-sm">
                {t(
                  'Dari penyusunan SOP tim hingga verifikasi kelulusan KKM. Gulir ke bawah untuk menelusuri.',
                  'Mulai dari penyelarasan SOP tim hingga verifikasi pemahaman. Gulir ke bawah untuk menjelajah.'
                )}
              </p>
            </div>
          </div>

          {/* HORIZONTAL CARDS */}
          <motion.div
            ref={trackRef}
            style={{ x: trackX }}
            className="flex w-max gap-5 sm:gap-6 pl-0 will-change-transform md:pl-[max(0px,calc((100vw-1360px)/2))] md:pr-[max(0px,calc((100vw-1360px)/2))]"
          >
            {DISCIPLINE_PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className="group relative h-[320px] w-[82vw] flex-none overflow-hidden rounded-md bg-[#17191C] sm:h-[310px] sm:w-[400px] lg:h-[330px] lg:w-[440px]"
              >
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/92" />

                {/* NUMBER */}
                <div className="absolute left-6 top-5 font-serif text-4xl font-normal tabular-nums text-white/95 md:left-7 md:top-6 md:text-5xl">
                  {pillar.index}
                </div>

                {/* CARD CONTENT */}
                <div className="absolute bottom-5 left-6 right-6 flex flex-col justify-between gap-3.5 md:bottom-6 md:left-7 md:right-7 md:flex-row md:items-end md:gap-4">
                  <div>
                    <h3 className="font-serif text-[1.375rem] font-normal leading-snug text-white sm:text-2xl md:text-3xl">
                      {pillar.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 max-w-lg text-xs leading-relaxed text-white/85 sm:text-sm">
                      {pillar.description}
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/80">
                      {pillar.tags.map((tag, i) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-2"
                        >
                          {i > 0 && <span aria-hidden="true">·</span>}
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectDiscipline(pillar.targetDiscipline)
                    }
                    className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start whitespace-nowrap border-b border-white/45 pb-1 text-xs font-medium text-white transition-colors hover:border-white md:self-auto"
                  >
                    <span>{pillar.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}

            {/* FINAL CARD */}
            <div className="flex h-[320px] w-[82vw] flex-none flex-col justify-between rounded-md border border-white/12 bg-[#141518] p-6 sm:h-[310px] sm:w-[330px] lg:h-[330px]">
              <div>
                <h3 className="font-serif text-2xl leading-snug text-[#F4F1EA] md:text-3xl">
                  {t('Setiap divisi,', 'Every team,')}{' '}
                  <em className="italic">
                    {t(
                      'satu standar kompetensi.',
                      'one standard of mastery.'
                    )}
                  </em>
                </h3>

                <p className="mt-4 text-xs leading-relaxed text-[#B7B3A8] sm:text-sm">
                  {t(
                    'Jelajahi lingkungan studi, laboratorium praktik, dan ruang simulasi interaktif untuk setiap disiplin ilmu.',
                    'Explore study environments, practical labs, and interactive simulation spaces across every discipline.'
                  )}
                </p>
              </div>

              <a
                href="/gallery"
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenStudySpace();
                }}
                className="inline-flex cursor-pointer items-center gap-2 self-start whitespace-nowrap rounded-full bg-[#F4F1EA] px-5 py-2.5 text-xs font-semibold text-[#111315] transition-colors hover:bg-white"
              >
                <span>
                  {t('Buka ruang belajar', 'Open study space')}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}