import { Kinetic } from '../components/fx';
import { ArrowRight } from 'lucide-react';
import { COURSES, IMAGES } from '../data/mathesisData';
import { useI18n } from '../i18n';

interface AboutPageProps {
  onNavigate: (path: string) => void;
  onOpenTutor: () => void;
}

export function AboutPage({ onNavigate, onOpenTutor }: AboutPageProps) {
  const { t } = useI18n();

  const methodology = [
    {
      num: '01',
      title: t('Fondasi Konsep & Aturan Utama', 'Primary Axioms First'),
      body: t(
        'Setiap jalur dimulai dari definisi yang jelas dan alur kerja terstruktur—bukan sekadar hafalan terpisah tanpa konteks.',
        'Setiap jalur dimulai dari definisi yang jelas dan alur kerja terstruktur—bukan sekadar hafalan terpisah tanpa konteks.'
      ),
    },
    {
      num: '02',
      title: t('Simulasi & Latihan Terarah', 'Interactive Intuition'),
      body: t(
        'Peserta dapat menguji parameter, alur logika, dan evaluasi langsung berdampingan dengan materi utama.',
        'Peserta menguji parameter, rasio proporsi, dan laju optimasi pada simulasi interaktif langsung berdampingan dengan materi.'
      ),
    },
    {
      num: '03',
      title: t('Review & Standar Ketuntasan', 'Small Cohort Critique'),
      body: t(
        'Setiap langkah materi dirancang agar mudah ditinjau ulang, dicatat, dan diverifikasi pemahamannya secara konsisten.',
        'Sesi diskusi dan review dirancang terfokus agar setiap catatan, latihan, dan evaluasi dapat dipantau dengan rapi.'
      ),
    },
  ];

  return (
    <div className="bg-[#F4F1EA] text-[#141414]">
      <section className="relative bg-[#0B171E] text-[#F4F1EA] pt-36 pb-24 px-6 md:px-12 overflow-hidden">
        <img
          src={IMAGES.learningSpaces}
          alt={t('Ruang belajar dan pusat referensi MATHESIS LMS', 'Ruang baca modern dengan pencahayaan alami')}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B171E]/80 via-[#0B171E]/65 to-[#0B171E]" />

        <div className="relative z-10 max-w-[1260px] mx-auto">
          <p className="text-xs tracking-[0.22em] text-[#C7C3B8] uppercase mb-4">
            {t('01 — Tentang MATHESIS LMS', '01 — Tentang MATHESIS LMS')}
          </p>
          <Kinetic as="h1" text="Sistem belajar terstruktur untuk *pemahaman mendalam* dan rapi." className="font-serif text-4xl sm:text-6xl md:text-[4.25rem] font-normal leading-[1.08] max-w-4xl text-balance" />
          <p className="mt-6 text-base sm:text-lg text-[#DEDAD0] max-w-2xl leading-relaxed">
            {t(
              'Dirancang agar pembelajaran mandiri maupun pelatihan tim berlangsung fokus, runtut, dan terukur tanpa gangguan yang tidak perlu.',
              'Founded on the conviction that serious mastery requires silence, geometric clarity, and deliberate mentorship—without gamified distractions.'
            )}
          </p>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="aspect-[4/5] overflow-hidden bg-[#E5E0D5]">
              <img
                src={IMAGES.courseLogic}
                alt={t('Meja baca dan referensi modul MATHESIS', 'Lamp-lit oak university reading room with students studying')}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.2em] uppercase text-[#6B6963] mb-4">
              {t('Arsitektur Pembelajaran', 'Pedagogical Architecture')}
            </p>
            <Kinetic as="h2" text="Tiga standar utama di setiap modul" className="font-serif text-3xl sm:text-5xl leading-tight text-[#141414]" />

            <div className="mt-12 divide-y divide-black/12 border-t border-b border-black/12">
              {methodology.map((item) => (
                <div
                  key={item.num}
                  className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
                >
                  <span className="sm:col-span-2 font-mono text-xs text-[#6B6963] tabular-nums">
                    {item.num}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-serif text-2xl text-[#141414]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#57544E] leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/courses"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/courses');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#141414] text-[#F4F1EA] px-6 py-3 text-xs font-semibold hover:bg-[#2A2A2A] transition-colors"
              >
                <span>{t('Lihat daftar modul', 'Browse curriculum')}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpenTutor}
                className="inline-flex items-center gap-2 rounded-full border border-black/20 px-6 py-3 text-xs font-semibold text-[#141414] hover:bg-[#EAE6DC] transition-colors cursor-pointer"
              >
                <span>{t('Tanya Asisten Belajar', 'Consult Deep Reasoning Tutor')}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0F1012] text-[#F4F1EA] py-24 px-6 md:px-12">
        <div className="max-w-[1320px] mx-auto">
          <p className="text-xs tracking-[0.2em] text-[#9E9B92] uppercase mb-3">
            {t('02 — Jalur & Pengampu', '02 — Faculty Fellows')}
          </p>
          <Kinetic as="h2" text="Pengampu tiap *jalur modul*" className="font-serif text-4xl sm:text-5xl font-normal mb-14" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {COURSES.map((course) => (
              <div
                key={course.id}
                className="border border-white/12 bg-[#16181B] flex flex-col justify-between overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={course.heroImage}
                    alt={course.faculty}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-[#9E9B92]">
                      {course.discipline}
                    </div>
                    <h3 className="mt-1 font-serif text-2xl text-white">
                      {course.instructor.name}
                    </h3>
                    <p className="text-xs text-[#C7C3B8] mt-1">
                      {course.instructor.role}
                    </p>
                    <p className="mt-4 text-sm text-[#B7B3A8] leading-relaxed">
                      {course.instructor.bio}
                    </p>
                  </div>
                  <a
                    href={`/courses/${course.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/courses/${course.slug}`);
                    }}
                    className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-white border-b border-white/35 pb-1 self-start hover:border-white"
                  >
                    <span>
                      {t('Buka modul ', 'View ')}{course.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
