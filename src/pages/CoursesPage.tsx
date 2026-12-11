import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, BrainCircuit, CheckCircle2, ClipboardCheck, Clock, FlaskConical, Plus, Search } from 'lucide-react';
import { COURSES, DISCIPLINES } from '../data/mathesisData';
import type { CourseDiscipline } from '../types/lms';
import { calculateCourseFullProgress, calculateOverallProgress, filterCourses } from '../utils/lmsLogic';
import { useLms } from '../store/lms';
import { Aurora, CountUp, Kinetic, ProgressRing, SpotlightCard, VelocityMarquee } from '../components/fx';
import { MathesisAmbientBackdrop } from '../components/MathesisAmbientBackdrop';

interface CoursesPageProps {
  initialDiscipline?: CourseDiscipline;
  onSelectCourse: (slug: string) => void;
  onOpenTutor: () => void;
}

const ACCENT: Record<string, string> = {
  IT: '#38BDF8',
  Fisika: '#FFB347',
  Kimia: '#6EE7B7',
  Matematika: '#C4A7FF',
};

export function CoursesPage({ initialDiscipline = 'All', onSelectCourse, onOpenTutor }: CoursesPageProps) {
  const lms = useLms();
  const { state } = lms;
  const [discipline, setDiscipline] = useState<CourseDiscipline>(initialDiscipline);
  const [query, setQuery] = useState('');

  useEffect(() => setDiscipline(initialDiscipline), [initialDiscipline]);

  const filtered = filterCourses(COURSES, discipline, query);
  const overall = calculateOverallProgress(COURSES, state.completed);
  const totalLessons = COURSES.reduce((a, c) => a + c.modules.reduce((b, m) => b + m.lessons.length, 0), 0);

  return (
    <div className="bg-[#F4F1EA] text-[#141414]">
      <section className="grain relative overflow-hidden bg-[#0B0D0E] px-6 pb-16 pt-36 text-[#F4F1EA] md:px-12">
        <MathesisAmbientBackdrop interactive={false} density="compact" />
        <Aurora />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0B0D0E]/45 to-[#0B0D0E]" />

        <div className="relative z-10 mx-auto flex max-w-[1320px] flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#D4FF3F]">Katalog kelas</p>
            <Kinetic immediate as="h1" text="Empat disiplin, satu cara belajar yang *tuntas*." className="mt-4 font-serif text-4xl leading-[1.02] sm:text-6xl lg:text-[4.5rem]" />
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#C7C3B8] sm:text-base">
              {totalLessons} sesi materi, laboratorium interaktif, tes bertahap, proyek akhir, dan sertifikat — di IT, Fisika, Kimia, dan Matematika.
            </p>
          </div>
          <div className="min-w-[280px] rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E9B92]">Progres belajarmu</p>
            <div className="mt-2 flex items-center gap-5">
              <ProgressRing value={overall.percentage} size={76} stroke={7}>
                <span className="font-mono text-xs tabular-nums">{overall.percentage}%</span>
              </ProgressRing>
              <div>
                <p className="font-serif text-3xl tabular-nums"><CountUp to={overall.completedCount} />/{overall.totalCount}</p>
                <p className="text-xs text-[#9E9B92]">materi · {state.enrolled.length} kelas diikuti</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <VelocityMarquee
        items={['Algoritma', 'Mekanika', 'Stoikiometri', 'Kalkulus', 'Basis Data', 'Gelombang', 'Larutan', 'Matriks']}
        base={0.025}
        className="border-y border-black/10 bg-[#D4FF3F] py-3 font-serif text-2xl text-[#0B0D0E] sm:text-3xl"
        itemClassName="px-2"
      />

      <section className="mx-auto max-w-[1320px] px-6 py-12 md:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter bidang">
            {DISCIPLINES.map((d) => (
              <button
                key={d}
                role="tab"
                aria-selected={discipline === d}
                type="button"
                onClick={() => setDiscipline(d)}
                className={`relative cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${discipline === d ? 'text-[#F4F1EA]' : 'border border-black/15 hover:bg-[#EAE6DC]'}`}
              >
                {discipline === d && <motion.span layoutId="disc-pill" className="absolute inset-0 rounded-full bg-[#141414]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span className="relative">{d === 'All' ? 'Semua' : d}</span>
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2.5 focus-within:ring-2 focus-within:ring-[#141414] md:w-72">
            <Search className="h-4 w-4 text-[#6B6963]" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari kelas…" aria-label="Cari kelas" className="w-full bg-transparent text-sm outline-none" />
          </label>
        </div>

        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((course, idx) => {
              const prog = calculateCourseFullProgress(course, state.completed);
              const enrolled = state.enrolled.includes(course.id);
              const lessons = course.modules.flatMap((m) => m.lessons);
              const mins = lessons.reduce((a, l) => a + l.durationMinutes, 0);
              const labs = lessons.filter((l) => l.sandbox).length;
              const accent = ACCENT[course.discipline] ?? '#D4FF3F';
              return (
                <motion.article
                  key={course.id}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                >
                  <SpotlightCard tilt spot={`${accent}33`} className="group h-full overflow-hidden rounded-3xl border border-black/10 bg-[#0B0D0E] text-[#F4F1EA]">
                    <button type="button" onClick={() => onSelectCourse(course.slug)} className="block w-full cursor-pointer text-left" aria-label={`Buka kelas ${course.title}`}>
                      <div className="relative h-56 overflow-hidden">
                        <img src={course.heroImage} alt="" referrerPolicy="no-referrer" loading="lazy" className="h-full w-full object-cover opacity-70 transition-transform duration-[900ms] group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0E] via-[#0B0D0E]/40 to-transparent" />
                        <span className="absolute left-5 top-5 rounded-full px-3 py-1 text-[11px] font-semibold text-[#0B0D0E]" style={{ background: accent }}>{course.discipline}</span>
                        <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-all group-hover:bg-[#D4FF3F] group-hover:text-[#0B0D0E]">
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-12" />
                        </span>
                        <div className="absolute inset-x-5 bottom-4">
                          <h2 className="font-serif text-3xl leading-tight">{course.title}</h2>
                          <p className="mt-1 text-sm text-[#C7C3B8]">{course.subtitle}</p>
                        </div>
                      </div>
                    </button>
                    <div className="p-5">
                      <p className="line-clamp-2 text-sm leading-relaxed text-[#B8B4A8]">{course.overview}</p>
                      <ul className="mt-4 flex flex-wrap gap-2 text-[11px] text-[#C7C3B8]">
                        <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5"><CheckCircle2 className="h-3.5 w-3.5" /> {lessons.length} sesi</li>
                        <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5"><Clock className="h-3.5 w-3.5" /> {Math.round(mins / 60)} jam</li>
                        <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5"><FlaskConical className="h-3.5 w-3.5" /> {labs} lab</li>
                        <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5"><ClipboardCheck className="h-3.5 w-3.5" /> 3 evaluasi</li>
                      </ul>
                      <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                        <div className="flex items-center gap-3">
                          <ProgressRing value={prog.percentage} size={44} stroke={4}>
                            <span className="font-mono text-[10px] tabular-nums">{prog.percentage}</span>
                          </ProgressRing>
                          <span className="text-xs text-[#9E9B92]">{prog.completedCount}/{prog.totalCount} tuntas</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => lms.toggleEnroll(course.id)}
                          aria-pressed={enrolled}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${enrolled ? 'bg-white/10 text-white ring-1 ring-white/25' : 'bg-[#D4FF3F] text-[#0B0D0E]'}`}
                        >
                          {enrolled ? <><CheckCircle2 className="h-3.5 w-3.5" /> Terdaftar</> : <><Plus className="h-3.5 w-3.5" /> Ikuti kelas</>}
                        </button>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-3xl border border-dashed border-black/25 p-14 text-center">
            <p className="font-serif text-2xl">Tidak ada kelas yang cocok.</p>
            <p className="mt-2 text-sm text-[#57544E]">Coba kata kunci lain atau tanyakan ke asisten belajar.</p>
            <button type="button" onClick={onOpenTutor} className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#141414] px-5 py-2.5 text-xs font-semibold text-[#F4F1EA]"><BrainCircuit className="h-4 w-4" /> Tanya Asisten</button>
          </div>
        )}
      </section>
    </div>
  );
}