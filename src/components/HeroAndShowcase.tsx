import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CountUp, Magnetic, Typewriter } from './fx';
import { COURSES, HERO_SHOWCASE_CATEGORIES, IMAGES } from '../data/mathesisData';
import { useI18n } from '../i18n';
import type { ShowcaseCategoryItem } from '../types/lms';
import { MathesisAmbientBackdrop } from './MathesisAmbientBackdrop';

import {
  ArrowUpRight,
  Award,
  BookOpen,
  BrainCircuit,
  ClipboardCheck,
  Code2,
  FlaskConical,
  GraduationCap,
  Layers,
  Library,
  Rocket,
  Sparkles,
  Target,
  Trophy,
  Users,
} from 'lucide-react';

interface HeroAndShowcaseProps {
  onNavigate: (path: string) => void;
  onExploreAll: () => void;
}

const HERO_CHARS = 'MATHESIS'.split('');

const BOOTCAMP_ICONS = [
  Code2,
  FlaskConical,
  BrainCircuit,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  Award,
  Rocket,
  Users,
  Layers,
  Target,
  Library,
  Trophy,
  Sparkles,
];

const ALL_LESSONS = COURSES.flatMap((c) => c.modules.flatMap((m) => m.lessons));
const TOTAL_LESSONS = ALL_LESSONS.length;
const TOTAL_QUESTIONS =
  ALL_LESSONS.reduce((a, l) => a + 1 + (l.practice?.length ?? 0), 0) +
  COURSES.reduce((a, c) => a + (c.exams ?? []).reduce((b, e) => b + e.questions.length, 0), 0);

/** true di layar sentuh (tanpa hover) -> kartu aktif lewat tap, pindah halaman lewat tombol */
function useTouchOnly() {
  const [touch, setTouch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(hover: none)');
    const update = () => setTouch(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return touch;
}

const SUBTITLE_WORDS = ['Sistem', 'Pembelajaran', 'Terstruktur', 'untuk', 'Perusahaan', '&', 'Individu.'];

export function HeroAndShowcase({
  onNavigate,
  onExploreAll,
}: HeroAndShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { t } = useI18n();
  const [introSettled, setIntroSettled] = useState(false);
  const isTouch = useTouchOnly();
  const [activeCard, setActiveCard] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroSettled(true), 420);
    return () => window.clearTimeout(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Hero wordmark & subtitle scroll upward, soften & fade cleanly without looping back
  const heroTitleOpacity = useTransform(scrollYProgress, [0, 0.13], [1, 0]);
  const heroTitleY = useTransform(scrollYProgress, [0, 0.14], [0, -155]);
  const heroTitleFilter = useTransform(
    scrollYProgress,
    [0, 0.12],
    ['blur(0px)', 'blur(8px)']
  );

  // Sticky animated STEM & IT canvas scales gently & dims as showcase cards pass
  const bgScale = useTransform(scrollYProgress, [0, 0.45, 1], [1, 1.05, 1.09]);
  const bgDimOpacity = useTransform(scrollYProgress, [0, 0.18, 0.85], [0.06, 0.56, 0.72]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative bg-[#09151C] text-[#F4F1EA]"
    >
      {/* Sticky full-viewport animated STEM & IT canvas backdrop */}
      <div className="sticky top-0 h-screen w-full overflow-hidden pointer-events-none">
        <motion.div
          style={{ scale: bgScale }}
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          <MathesisAmbientBackdrop interactive density="full" />
        </motion.div>

        <motion.div
          style={{ opacity: bgDimOpacity }}
          className="absolute inset-0 bg-[#081217]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#081217]/80" />
      </div>

      {/* Hero Foreground Viewport */}
      <div className="relative z-10 -mt-[100vh] min-h-screen flex flex-col justify-between pt-28 pb-10 px-6 md:px-12">
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <motion.div
            style={{
              opacity: heroTitleOpacity,
              y: heroTitleY,
              filter: heroTitleFilter,
            }}
            className="max-w-5xl mx-auto will-change-transform"
          >
            {/* Character-by-character unblur reveal */}
            <h1
              aria-label="Mathesis"
              className="font-serif text-4xl sm:text-6xl md:text-[6.25rem] font-normal uppercase tracking-[0.22em] text-[#F4F1EA] leading-none flex items-center justify-center"
            >
              {HERO_CHARS.map((char, idx) => (
                <motion.span
                  key={idx}
                  aria-hidden="true"
                  initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.65,
                    delay: 0.08 + idx * 0.045,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </h1>

            {/* Word-by-word sequential subtitle reveal */}
            <p className="mt-5 font-serif text-lg sm:text-xl md:text-[1.45rem] text-[#EAE6DC] tracking-wide text-balance flex flex-wrap items-center justify-center gap-x-[0.32em]">
              {SUBTITLE_WORDS.map((word, idx) => (
                <motion.span
                  key={`${word}-${idx}`}
                  initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                  animate={{
                    opacity: introSettled ? 0.95 : 0,
                    y: introSettled ? 0 : 12,
                    filter: introSettled ? 'blur(0px)' : 'blur(4px)',
                  }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.055,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: introSettled ? 1 : 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-5 font-mono text-xs sm:text-sm tracking-wide text-[#D4FF3F]"
            >
              <Typewriter
                phrases={[
                  'Algoritma & basis data',
                  'Mekanika & gelombang',
                  'Stoikiometri & larutan',
                  'Aljabar & kalkulus',
                ]}
              />
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: introSettled ? 1 : 0, y: introSettled ? 0 : 14 }}
              transition={{ duration: 0.7, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center justify-center gap-4 pointer-events-auto"
            >
              <Magnetic>
                <button
                  type="button"
                  onClick={onExploreAll}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D4FF3F] px-8 py-4 text-sm font-semibold text-[#0B0D0E] shadow-[0_0_44px_-8px_rgba(212,255,63,0.75)] transition-transform active:scale-95"
                >
                  Jelajahi kelas
                </button>
              </Magnetic>
              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={() => onNavigate('/dashboard')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/35 px-8 py-4 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-white/10"
                >
                  Buka dasbor belajar
                </button>
              </Magnetic>
            </motion.div>
          </motion.div>
        </div>

        {/* Partner Academies Marquee fades in smoothly near bottom edge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: introSettled ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          style={{ opacity: heroTitleOpacity }}
          className="relative w-full max-w-6xl mx-auto overflow-hidden pt-6"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#09151C]/90 to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#09151C]/90 to-transparent z-10" />
          <div className="flex w-max animate-marquee items-center opacity-70">
            {[0, 1].map((half) => (
              <div
                key={half}
                aria-hidden={half === 1 ? true : undefined}
                className="flex shrink-0 items-center gap-24 sm:gap-32 md:gap-40 pr-24 sm:pr-32 md:pr-40"
              >
                {BOOTCAMP_ICONS.map((Icon, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-center text-[#F4F1EA]/85"
                  >
                    <Icon className="w-6 h-6" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Section 2: Exact 511×511 Alternating Staggered Square Category Cards (Bootcamp, Learning, Lab, Evaluasi) */}
      <div
        id="courses-showcase"
        className="relative z-10 max-w-[1136px] mx-auto px-6 lg:px-0 pt-20 pb-24"
      >
        <div className="flex flex-col gap-10 md:gap-16">
          {HERO_SHOWCASE_CATEGORIES.map((category, idx) => {
            const isRightAligned = idx % 2 === 0;

            return (
              <div
                key={category.id}
                className={`w-[84%] sm:w-[62%] md:w-[46vw] lg:w-[511px] ${
                  isRightAligned ? 'self-end' : 'self-start'
                }`}
              >
                <ShowcaseCategoryCard
                  category={category}
                  isTouch={isTouch}
                  active={activeCard === category.id}
                  onToggle={() =>
                    setActiveCard((cur) => (cur === category.id ? null : category.id))
                  }
                  onSelect={() => onNavigate(category.targetPath)}
                />
              </div>
            );
          })}

          <div className="w-[84%] sm:w-[62%] md:w-[46vw] lg:w-[511px] self-end">
            <JelajahiAllDashedCard
              isTouch={isTouch}
              active={activeCard === 'all'}
              onToggle={() => setActiveCard((cur) => (cur === 'all' ? null : 'all'))}
              onClick={onExploreAll}
            />
          </div>
        </div>

        {/* Section 3: Compact Staggered Odometer Metrics */}
        <div className="mt-28 md:mt-36 max-w-[1040px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16 items-start">
          <MetricCallout
            target={TOTAL_LESSONS}
            suffix=""
            label={t('Sesi materi terstruktur', 'Sesi materi')}
            offsetClass="md:mt-0"
            delay={0}
          />
          <MetricCallout
            target={COURSES.length}
            suffix=""
            label={t('Kelas: IT, Fisika, Kimia, Matematika', 'Kelas')}
            offsetClass="md:mt-16"
            delay={0.12}
          />
          <MetricCallout
            target={TOTAL_QUESTIONS}
            suffix="+"
            label={t('Butir soal latihan & ujian', 'Butir soal')}
            offsetClass="md:mt-32"
            delay={0.24}
          />
        </div>
      </div>

      {/* Transition Frame: Tall Slanted Architectural Wedge into Ivory Manifesto */}
      <div
        aria-hidden="true"
        className="relative z-10 h-24 sm:h-36 md:h-48 w-full -mb-px pointer-events-none"
      >
        <div
          className="absolute inset-0 bg-[#F4F1EA]"
          style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%, 0 100%)' }}
        />
      </div>
    </section>
  );
}

interface ShowcaseCategoryCardProps {
  category: ShowcaseCategoryItem;
  onSelect: () => void;
  isTouch: boolean;
  active: boolean;
  onToggle: () => void;
}

function ShowcaseCategoryCard({
  category,
  onSelect,
  isTouch,
  active,
  onToggle,
}: ShowcaseCategoryCardProps) {
  const [hoverMouse, setHoverMouse] = useState(false);
  const hovered = isTouch ? active : hoverMouse;

  return (
    <motion.a
      href={category.targetPath}
      onClick={(e) => {
        e.preventDefault();
        if (isTouch) onToggle();
        else onSelect();
      }}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHoverMouse(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setHoverMouse(false)}
      onFocus={() => !isTouch && setHoverMouse(true)}
      onBlur={() => setHoverMouse(false)}
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="group relative block w-full aspect-[4/5] md:aspect-square overflow-hidden text-left bg-[#121D24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
      aria-label={`Jelajahi kategori ${category.title}: ${category.subtitle}`}
    >
      <img
        src={category.heroImage}
        alt={`${category.title} — ${category.tag}`}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      <img
        src={category.heroImage}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        style={{ filter: 'blur(10px)' }}
        className={`absolute inset-0 w-full h-full object-cover scale-105 transition-opacity duration-300 pointer-events-none ${
          hovered ? 'opacity-90' : 'opacity-0'
        }`}
      />

      <div
        className={`absolute inset-0 transition-opacity duration-300 ${
          hovered
            ? 'bg-gradient-to-b from-black/68 via-black/38 to-black/82'
            : 'bg-gradient-to-b from-black/60 via-transparent to-black/80'
        }`}
      />

      <div className="absolute top-4 left-4 md:top-6 md:left-6 text-xs text-white/90 tracking-wide">
        {category.tag}
      </div>

      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none overflow-hidden py-2">
        <motion.div
          initial={false}
          animate={{
            opacity: hovered ? 1 : 0,
            scale: hovered ? 1 : 0.86,
          }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            animate={hovered ? { x: ['0%', '-50%'] } : { x: '0%' }}
            transition={
              hovered
                ? { duration: 12, repeat: Infinity, ease: 'linear' }
                : { duration: 0.25 }
            }
            className="flex w-max gap-3 px-1.5"
          >
            {[...category.previewFrames, ...category.previewFrames].map((frame, i) => (
              <div
                key={`${category.id}-frame-${i}`}
                className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 overflow-hidden shadow-2xl bg-black/40 border border-white/15"
              >
                <img
                  src={frame}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 flex items-end justify-between gap-4">
        <div className={isTouch && active ? 'pr-24' : ''}>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-[2.25rem] text-white font-normal leading-none">
            {category.title}
          </h2>
          <p className="mt-2.5 text-xs text-white/80 leading-relaxed line-clamp-2 max-w-sm">
            {category.subtitle}
          </p>
        </div>
        {category.badgeText && !(isTouch && active) && (
          <span className="font-mono text-[11px] text-white/85 whitespace-nowrap shrink-0 border border-white/25 bg-black/35 px-2.5 py-1">
            {category.badgeText}
          </span>
        )}
      </div>

      {/* Tombol buka halaman: hanya di layar sentuh, muncul saat kartu aktif */}
      {isTouch && (
        <motion.button
          type="button"
          initial={false}
          animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.8 }}
          style={{ pointerEvents: active ? 'auto' : 'none' }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onSelect();
          }}
          className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#D4FF3F] text-[#0B0D0E] px-4 py-2.5 text-xs font-semibold shadow-lg"
        >
          Buka
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </motion.button>
      )}
    </motion.a>
  );
}

function JelajahiAllDashedCard({
  onClick,
  isTouch,
  active,
  onToggle,
}: {
  onClick: () => void;
  isTouch: boolean;
  active: boolean;
  onToggle: () => void;
}) {
  const [hoverMouse, setHoverMouse] = useState(false);
  const hovered = isTouch ? active : hoverMouse;

  const fannedCards = [
    { src: HERO_SHOWCASE_CATEGORIES[0].heroImage, rotate: -20, x: -165, y: 34 },
    { src: HERO_SHOWCASE_CATEGORIES[1].heroImage, rotate: -12, x: -98, y: 18 },
    { src: HERO_SHOWCASE_CATEGORIES[2].heroImage, rotate: -4, x: -33, y: 6 },
    { src: HERO_SHOWCASE_CATEGORIES[3].heroImage, rotate: 4, x: 33, y: 6 },
    { src: IMAGES.courseDesign, rotate: 12, x: 98, y: 18 },
    { src: IMAGES.courseAi, rotate: 20, x: 165, y: 34 },
  ];

  const isShown = active || hovered;

  return (
    <motion.a
      href="/courses"
      onClick={(e) => {
        e.preventDefault();
        if (isTouch) onToggle();
        else onClick();
      }}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHoverMouse(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setHoverMouse(false)}
      onFocus={() => !isTouch && setHoverMouse(true)}
      onBlur={() => setHoverMouse(false)}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full aspect-[4/5] md:aspect-square border border-dashed border-white/40 hover:border-white/85 transition-colors flex items-center justify-center overflow-hidden bg-transparent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <span className="font-sans text-lg md:text-xl text-[#F4F1EA] tracking-wide font-normal">
        jelajahi semua program
      </span>

      {isTouch && (
        <motion.button
          type="button"
          initial={false}
          animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.8 }}
          style={{ pointerEvents: active ? 'auto' : 'none' }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onClick();
          }}
          className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#D4FF3F] text-[#0B0D0E] px-4 py-2.5 text-xs font-semibold shadow-lg"
        >
          Buka
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </motion.button>
      )}

      <div className="absolute -bottom-8 inset-x-0 flex items-end justify-center pointer-events-none origin-bottom scale-[0.78] sm:scale-90 md:scale-100">
        {fannedCards.map((card, i) => (
          <motion.div
            key={i}
            initial={false}
            animate={{
              y: isShown ? card.y : 165,
              x: card.x,
              rotate: card.rotate,
              opacity: isShown ? 1 : 0,
            }}
            transition={{
              duration: 0.4,
              delay: i * 0.025,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="absolute w-20 h-32 sm:w-24 sm:h-32 md:w-28 md:h-28 overflow-hidden shadow-2xl bg-[#10181D] border border-white/15"
          >
            <img
              src={card.src}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
      </div>
    </motion.a>
  );
}

function MetricCallout({
  target,
  suffix,
  label,
  offsetClass,
  delay,
}: {
  target: number;
  suffix: string;
  label: string;
  offsetClass: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`border-t border-white/25 bg-black/30 px-6 pt-6 pb-8 min-h-[190px] flex flex-col justify-between ${offsetClass}`}
    >
      <div className="flex items-baseline font-sans text-5xl md:text-6xl font-normal tracking-tight text-white tabular-nums">
        <CountUp to={target} duration={1.4 + delay} />
        <span>{suffix}</span>
      </div>

      <p className="mt-10 text-sm text-[#E0DCD2]/90 border-t border-white/12 pt-4">
        {label}
      </p>
    </motion.div>
  );
}