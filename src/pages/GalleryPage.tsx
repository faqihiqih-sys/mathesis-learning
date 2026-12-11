import { Kinetic } from '../components/fx';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COURSES, IMAGES, LEARNING_SPACES } from '../data/mathesisData';
import { LessonSandbox } from '../components/LessonSandbox';
import { useI18n } from '../i18n';

interface GalleryPageProps {
  onNavigate: (path: string) => void;
}

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const { t } = useI18n();
  const [selectedSpaceId, setSelectedSpaceId] = useState<string>(
    LEARNING_SPACES[0].id
  );
  const featuredSpace =
    LEARNING_SPACES.find((s) => s.id === selectedSpaceId) ?? LEARNING_SPACES[0];

  const sandboxes = COURSES.flatMap((course) =>
    course.modules
      .flatMap((m) => m.lessons)
      .filter((l) => Boolean(l.sandbox))
      .map((l) => ({
        courseSlug: course.slug,
        courseTitle: course.title,
        lessonTitle: l.title,
        sandbox: l.sandbox!,
      }))
  );

  return (
    <div className="bg-[#F4F1EA] text-[#141414]">
      <section className="relative bg-[#0B171E] text-[#F4F1EA] pt-36 pb-20 px-6 md:px-12 overflow-hidden">
        <img
          src={IMAGES.learningSpaces}
          alt={t('Ruang belajar dan laboratorium konsep MATHESIS', 'Ruang baca dan paviliun belajar modern')}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B171E]/75 via-[#0B171E]/60 to-[#0B171E]" />

        <div className="relative z-10 max-w-[1320px] mx-auto">
          <p className="text-xs tracking-[0.22em] text-[#C7C3B8] uppercase mb-4">
            {t('04 — Ruang Belajar & Lab Konsep', '04 — Ruang Belajar & Lab Konsep')}
          </p>
          <Kinetic as="h1" text="Ruang fokus untuk *berpikir jernih*" className="font-serif text-4xl sm:text-6xl font-normal leading-tight max-w-3xl text-balance" />
          <p className="mt-4 text-sm sm:text-base text-[#DEDAD0] max-w-2xl leading-relaxed">
            {t(
              'Jelajahi lingkungan belajar dan studio parameter interaktif untuk memahami konsep secara langsung.',
              'Jelajahi ruang belajar dan studio parameter interaktif untuk memahami konsep secara langsung.'
            )}
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-[1320px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch bg-white border border-black/10 overflow-hidden">
            <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto bg-[#141414]">
              <img
                src={featuredSpace.image}
                alt={featuredSpace.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-between">
              <div>
                <div className="text-xs text-[#6B6963]">
                  {featuredSpace.campus} · {featuredSpace.capacity}
                </div>
                <h2 className="mt-2 font-serif text-3xl text-[#141414]">
                  {featuredSpace.title}
                </h2>
                <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#6B6963]">
                  {featuredSpace.discipline}
                </p>
                <p className="mt-5 text-sm sm:text-base text-[#4A4842] leading-relaxed">
                  {featuredSpace.description}
                </p>
              </div>

              <a
                href="/courses"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/courses');
                }}
                className="mt-8 self-start inline-flex items-center gap-2 rounded-full bg-[#141414] text-[#F4F1EA] px-5 py-2.5 text-xs font-semibold hover:bg-[#2A2A2A]"
              >
                <span>{t('Buka modul di jalur ini', 'Buka modul di jalur ini')}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {LEARNING_SPACES.map((space) => {
              const active = space.id === featuredSpace.id;
              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => setSelectedSpaceId(space.id)}
                  className={`text-left border transition-all cursor-pointer overflow-hidden ${
                    active
                      ? 'border-[#141414] ring-1 ring-[#141414]'
                      : 'border-black/10 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="aspect-[4/3] bg-[#141414]">
                    <img
                      src={space.image}
                      alt={space.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3 bg-white">
                    <div className="text-xs font-medium text-[#141414] truncate">
                      {space.title}
                    </div>
                    <div className="text-[11px] text-[#6B6963] truncate">
                      {space.campus}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-12 border-t border-black/10">
        <div className="max-w-[1320px] mx-auto">
          <div className="mb-12">
            <p className="text-xs tracking-[0.2em] uppercase text-[#6B6963] mb-3">
              {t('Studio Simulasi Interaktif', 'Studio Simulasi Interaktif')}
            </p>
            <Kinetic as="h2" text="Uji model & parameter *secara langsung*" className="font-serif text-3xl sm:text-5xl text-[#141414]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sandboxes.map((item) => (
              <div
                key={item.lessonTitle}
                className="bg-white border border-black/10 p-6 md:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#6B6963]">
                      {item.courseTitle}
                    </div>
                    <h3 className="font-serif text-2xl text-[#141414]">
                      {item.lessonTitle}
                    </h3>
                  </div>
                  <a
                    href={`/courses/${item.courseSlug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/courses/${item.courseSlug}`);
                    }}
                    className="text-xs font-medium text-[#141414] underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    {t('Buka materi', 'Open lesson')}
                  </a>
                </div>
                <LessonSandbox config={item.sandbox} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
