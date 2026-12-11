import { Kinetic } from './fx';

import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight, Plus, Star } from 'lucide-react';
import {
  FAQ_ITEMS,
  JOURNAL_ARTICLES,
  SCHOLAR_STORIES,
} from '../data/mathesisData';
import { useI18n } from '../i18n';
import type { ScholarStory } from '../types/lms';

interface StoriesFaqJournalProps {
  onOpenTutor: () => void;
  onNavigateJournal: (slug?: string) => void;
}

export function StoriesFaqJournal({
  onOpenTutor,
  onNavigateJournal,
}: StoriesFaqJournalProps) {
  const { t } = useI18n();

  const [openFaqId, setOpenFaqId] = useState<string | null>(
    FAQ_ITEMS[0].id
  );

  return (
    <>
      {/* =====================================================
          SECTION 8 — SCHOLAR STORIES
      ===================================================== */}

      <section
        id="scholar-stories"
        className="bg-[#0F1012] px-6 pt-16 pb-24 text-[#F4F1EA] md:px-12 md:pt-24 md:pb-32"
      >
        <div className="mx-auto max-w-[1320px]">

          {/* HEADING */}

          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#9E9B92]">
                05 — {t('PENGALAMAN PENGGUNA', 'USER EXPERIENCES')}
              </p>

              <Kinetic as="h2" text="Dalam *kata mereka*" className="font-serif text-4xl font-normal sm:text-5xl md:text-6xl" />
            </div>

            <p className="max-w-xs text-sm leading-relaxed text-[#B7B3A8]">
              {t(
                'Koordinator unit, tim teknis, dan peserta mandiri yang menggunakan MATHESIS untuk standarisasi belajar.',
                'Unit coordinators, technical teams, and independent learners using MATHESIS to create a more structured learning experience.'
              )}
            </p>

          </div>

          {/* STACKED STORIES */}

          <div
            className="space-y-8"
            style={{
              paddingBottom: 'calc(5vh + 100px)',
            }}
          >
            {SCHOLAR_STORIES.map((story, idx) => (
              <StackingStoryCard
                key={story.id}
                story={story}
                index={idx}
                total={SCHOLAR_STORIES.length}
              />
            ))}
          </div>

        </div>
      </section>


      {/* =====================================================
          SECTION 9 — FAQ
      ===================================================== */}

      <section className="bg-[#F4F1EA] px-6 py-24 text-[#141414] md:px-12 md:py-36">

        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">

          {/* LEFT CONTENT */}

          <div className="lg:sticky lg:top-28 lg:col-span-5">

            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[#6B6963]">
              06 — {t('PERTANYAAN UMUM', 'FREQUENTLY ASKED QUESTIONS')}
            </p>

            <Kinetic as="h2" text="Pertanyaan *terjawab*" className="font-serif text-4xl leading-[1.1] text-[#141414] sm:text-5xl md:text-[3.5rem]" />

            <div className="mt-10 max-w-sm rounded-xl border border-black/8 bg-white/75 p-7">

              <h3 className="font-serif text-xl text-[#141414]">
                {t('Masih ada pertanyaan?', 'Still have questions?')}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#57544E]">
                {t(
                  'Gunakan Asisten AI untuk membantu mengulas materi, poin kunci SOP, maupun langkah evaluasi.',
                  'Use the AI Assistant to review learning materials, key SOP points, and evaluation steps.'
                )}
              </p>

              <button
                type="button"
                onClick={onOpenTutor}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#141414] px-5 py-2.5 text-xs font-medium text-[#F4F1EA] transition-colors hover:bg-[#2A2A2A]"
              >
                <span>{t('Tanya Asisten AI', 'Ask AI Assistant')}</span>

                <ArrowRight
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
              </button>

            </div>
          </div>

          {/* RIGHT FAQ ACCORDION */}

          <div className="divide-y divide-black/12 border-y border-black/12 lg:col-span-7">

            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;

              return (
                <div key={item.id} className="py-6">

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFaqId(isOpen ? null : item.id)
                    }
                    className="flex w-full cursor-pointer items-center justify-between gap-6 rounded-sm py-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
                  >

                    <span className="font-serif text-xl text-[#141414] md:text-2xl">
                      {item.question}
                    </span>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/15 text-[#141414] transition-colors hover:bg-black/5">

                      <Plus
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-45' : 'rotate-0'
                        }`}
                        aria-hidden="true"
                      />

                    </span>

                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{
                          duration: 0.24,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="overflow-hidden"
                      >

                        <p className="pr-12 pt-4 text-sm leading-relaxed text-[#57544E] md:text-base">
                          {item.answer}
                        </p>

                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              );
            })}

          </div>

        </div>
      </section>


      {/* =====================================================
          SECTION 10 — JOURNAL
      ===================================================== */}

      <section
        id="journal-section"
        className="border-t border-black/8 bg-[#F4F1EA] px-6 pt-20 pb-28 text-[#141414] md:px-12 md:pb-36"
      >

        <div className="mx-auto max-w-[1320px]">

          {/* JOURNAL HEADING */}

          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

            <div>

              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#6B6963]">
                07 — {t('PANDUAN & CATATAN', 'GUIDES & NOTES')}
              </p>

              <Kinetic as="h2" text="Panduan & *catatan belajar*" className="font-serif text-4xl text-[#141414] sm:text-5xl" />

            </div>

            <a
              href="/journal"
              onClick={(e) => {
                e.preventDefault();
                onNavigateJournal();
              }}
              className="inline-flex cursor-pointer items-center gap-2 self-start rounded-full border border-black/20 px-5 py-2.5 text-xs font-medium text-[#141414] transition-colors hover:bg-[#141414] hover:text-[#F4F1EA] sm:self-auto"
            >
              <span>{t('Semua artikel', 'All articles')}</span>

              <ArrowRight
                className="h-3.5 w-3.5"
                aria-hidden="true"
              />
            </a>

          </div>

          {/* ARTICLE GRID */}

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

            {JOURNAL_ARTICLES.map((article) => (
              <a
                key={article.id}
                href={`/journal/${article.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateJournal(article.slug);
                }}
                className="group block cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
              >

                <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#E5E0D5]">

                  <img
                    src={article.image}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-[#6B6963]">
                  <span>{article.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="mt-2 font-serif text-2xl text-[#141414] transition-opacity group-hover:opacity-75">
                  {article.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#57544E]">
                  {article.excerpt}
                </p>

              </a>
            ))}

          </div>

        </div>
      </section>
    </>
  );
}


/* =========================================================
   STACKING STORY CARD
========================================================= */

function StackingStoryCard({
  story,
  index,
  total,
}: {
  story: ScholarStory;
  index: number;
  total: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const isLastCard = index === total - 1;

  // Posisi tangga mengikuti mekanisme sticky asli.
  const stickyTop = 76 + index * 14;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 0.92', 'end 0.25'],
  });

  // Spring tetap dua arah ketika scroll naik dan turun.
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 48,
    damping: 30,
    mass: 1.2,
  });

  // Gerakan masuk tetap seperti kode awal.
  const cardTravelY = useTransform(
    smoothProgress,
    [0, 0.3, 1],
    [24, 0, 0]
  );

  // Transparansi bertahap untuk kartu yang tertumpuk.
  const cardOpacity = useTransform(
    smoothProgress,
    [0, 0.3, 0.85, 1],
    [1, 1, 0.65, 0.45]
  );

  const cardScale = useTransform(
    smoothProgress,
    [0, 0.3, 1],
    [1, 1, 1]
  );

  return (
    <motion.div
      ref={cardRef}
      style={{
        top: `${stickyTop}px`,
        y: cardTravelY,
        scale: cardScale,

        // Card 1 di belakang sampai Card 4 di depan.
        zIndex: index + 1,

        // Kartu terakhir tetap solid.
        opacity: isLastCard ? 1 : cardOpacity,
      }}
      className="sticky overflow-hidden rounded-xl border border-white/12 bg-[#17191C] shadow-[0_-16px_48px_rgba(0,0,0,0.5)] will-change-transform"
    >

      <div className="grid min-h-[415px] grid-cols-1 items-stretch lg:min-h-[489px] lg:grid-cols-12">

        {/* IMAGE */}

        <div className="relative min-h-[185px] lg:col-span-5 lg:min-h-[489px]">

          <img
            src={story.image}
            alt={story.location}
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          <span className="absolute bottom-3 left-3 bg-black/55 px-2.5 py-1 text-xs tracking-wide text-white/95 lg:bottom-4 lg:left-4 lg:px-3 lg:py-1.5">
            {story.location}
          </span>

        </div>


        {/* STORY CONTENT */}

        <div className="flex min-h-[230px] flex-col justify-between p-5 sm:p-7 lg:col-span-7 lg:min-h-[489px] lg:p-8 xl:p-9">

          {/* RATING + NUMBER */}

          <div className="flex shrink-0 items-center justify-between gap-4">

            <div
              className="flex items-center gap-1 text-[#E6E2D8]"
              aria-label={`${story.rating} out of 5 stars`}
            >
              {Array.from({ length: story.rating }).map((_, sIdx) => (
                <Star
                  key={sIdx}
                  className="h-3.5 w-3.5 fill-current"
                  aria-hidden="true"
                />
              ))}
            </div>

            <span className="font-mono text-xs tabular-nums text-[#9E9B92]">
              {String(index + 1).padStart(2, '0')} /{' '}
              {String(total).padStart(2, '0')}
            </span>

          </div>


          {/* QUOTE */}

          <blockquote className="my-3.5 max-w-[680px] font-serif text-lg font-normal leading-[1.38] text-[#F4F1EA] sm:my-5 sm:text-[1.45rem] md:text-[1.55rem] lg:my-6 lg:text-[1.55rem] lg:leading-[1.42]">
            “{story.quote}”
          </blockquote>


          {/* AUTHOR */}

          <div className="flex shrink-0 items-start gap-3 border-t border-white/10 pt-3.5 lg:gap-4 lg:pt-4">

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 font-serif text-sm text-white lg:h-10 lg:w-10 lg:text-base">
              {story.author.charAt(0)}
            </div>

            <div className="min-w-0 flex-1 overflow-visible">

              <div className="break-words text-sm font-medium leading-snug text-white">
                {story.author}
              </div>

              <div className="mt-0.5 break-words text-xs leading-relaxed text-[#9E9B92] lg:mt-1">
                {story.role}
              </div>

            </div>

          </div>

        </div>

      </div>
    </motion.div>
  );
}
