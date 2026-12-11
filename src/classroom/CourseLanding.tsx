import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock,
  Code2,
  FlaskConical,
  Library,
  Rocket,
  Target,
  Users,
} from 'lucide-react';
import type { Course } from '../types/lms';
import { useLms } from '../store/lms';
import { buildCurriculum, calculateCourseFullProgress, findNextItem, sectionProgress } from '../utils/lmsLogic';
import { Aurora, CountUp, Kinetic, Magnetic, ProgressRing, Reveal, SpotlightCard, Typewriter } from '../components/fx';

const TABS = [
  { id: 'ringkasan', label: 'Ringkasan' },
  { id: 'silabus', label: 'Silabus' },
  { id: 'proyek', label: 'Proyek & Sertifikat' },
  { id: 'pengajar', label: 'Pengajar' },
] as const;

export function CourseLanding({ course, onNavigate }: { course: Course; onNavigate: (p: string) => void }) {
  const lms = useLms();
  const { state } = lms;
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('ringkasan');
  const [openSec, setOpenSec] = useState<string | null>(null);
  const sections = useMemo(() => buildCurriculum(course), [course]);
  const prog = calculateCourseFullProgress(course, state.completed);
  const enrolled = state.enrolled.includes(course.id);
  const next = findNextItem(course, state.completed, state.demoUnlock);

  const lessons = course.modules.flatMap((m) => m.lessons);
  const minutes = lessons.reduce((a, l) => a + l.durationMinutes, 0);
  const questions = (course.exams ?? []).reduce((a, e) => a + e.questions.length, 0) + lessons.reduce((a, l) => a + 1 + (l.practice?.length ?? 0), 0);
  const labs = lessons.filter((l) => l.sandbox).length;
  const codes = lessons.filter((l) => l.code).length;
  const started = prog.completedCount > 0;

  const start = () => {
    lms.enroll(course.id);
    onNavigate(`/courses/${course.slug}/learn${next ? `/${next.id}` : ''}`);
  };

  return (
    <div className="bg-[#F4F1EA] text-[#141414]">
      <section className="grain relative overflow-hidden bg-[#0B0D0E] px-6 pb-16 pt-32 text-[#F4F1EA] md:px-12">
        <img src={course.heroImage} alt="" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <Aurora />
        <div className="bg-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0D0E]/50 via-[#0B0D0E]/70 to-[#0B0D0E]" />

        <div className="relative z-10 mx-auto max-w-[1320px]">
          <a
            href="/courses"
            onClick={(e) => { e.preventDefault(); onNavigate('/courses'); }}
            className="mb-8 inline-flex items-center gap-2 text-xs text-[#C7C3B8] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Semua kelas
          </a>

          <div className="grid items-end gap-10 lg:grid-cols-[1fr_380px]">
            <div>
              <p className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#D4FF3F]">
                <span>{course.discipline}</span>
                <span className="h-px w-8 bg-[#D4FF3F]/60" />
                <span className="text-[#C7C3B8]">{course.level}</span>
              </p>
              <Kinetic immediate as="h1" by="char" stagger={0.02} text={course.title} className="mt-5 font-serif text-5xl leading-[0.98] sm:text-7xl lg:text-[5.5rem]" />
              <p className="mt-5 font-serif text-xl text-[#EAE6DC] sm:text-2xl">
                <Typewriter phrases={[course.subtitle, ...course.outcomes.slice(0, 2)]} />
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#C7C3B8] sm:text-base">{course.overview}</p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Magnetic>
                  <button type="button" onClick={start} className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D4FF3F] px-8 py-4 text-sm font-semibold text-[#0B0D0E] shadow-[0_0_40px_-8px_rgba(212,255,63,0.7)] transition-transform active:scale-95">
                    {started ? 'Lanjutkan belajar' : 'Mulai belajar'} <ArrowRight className="h-4 w-4" />
                  </button>
                </Magnetic>
                {enrolled && (
                  <button type="button" onClick={() => lms.toggleEnroll(course.id)} className="cursor-pointer text-xs text-[#C7C3B8] underline-offset-4 hover:text-white hover:underline">
                    Keluar dari kelas
                  </button>
                )}
              </div>
            </div>

            <SpotlightCard tilt className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-md">
              <div className="flex items-center gap-4">
                <ProgressRing value={prog.percentage} size={84} stroke={7}>
                  <span className="font-mono text-sm tabular-nums">{prog.percentage}%</span>
                </ProgressRing>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#9E9B92]">Progres kamu</p>
                  <p className="font-serif text-2xl tabular-nums">{prog.completedCount}/{prog.totalCount}</p>
                  <p className="text-xs text-[#9E9B92]">item tuntas</p>
                </div>
              </div>
              <dl className="mt-6 grid grid-cols-2 gap-3 text-center">
                {[
                  { k: 'Sesi materi', v: lessons.length, i: BookOpen },
                  { k: 'Jam belajar', v: Math.round(minutes / 60), i: Clock },
                  { k: 'Laboratorium', v: labs, i: FlaskConical },
                  { k: 'Butir soal', v: questions, i: ClipboardCheck },
                ].map((s) => (
                  <div key={s.k} className="rounded-2xl bg-black/30 py-3">
                    <s.i className="mx-auto h-4 w-4 text-[#D4FF3F]" />
                    <dd className="mt-1 font-serif text-2xl"><CountUp to={s.v} /></dd>
                    <dt className="text-[10px] uppercase tracking-wider text-[#9E9B92]">{s.k}</dt>
                  </div>
                ))}
              </dl>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Tab */}
      <div className="sticky top-0 z-30 border-b border-black/10 bg-[#F4F1EA]/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1320px] gap-1 overflow-x-auto px-6 md:px-12" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`relative cursor-pointer whitespace-nowrap px-4 py-4 text-sm transition-colors ${tab === t.id ? 'font-semibold text-[#141414]' : 'text-[#6B6963] hover:text-[#141414]'}`}
            >
              {t.label}
              {tab === t.id && <motion.span layoutId="landing-tab" className="absolute inset-x-3 bottom-0 h-[3px] rounded-full bg-[#141414]" />}
            </button>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-[1320px] px-6 py-14 md:px-12">
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            {tab === 'ringkasan' && (
              <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
                <div>
                  <Kinetic text="Apa yang akan kamu *kuasai*" className="font-serif text-3xl sm:text-5xl" />
                  <ul className="mt-8 space-y-4">
                    {course.outcomes.map((o, i) => (
                      <Reveal key={o} delay={i * 0.08}>
                        <li className="flex gap-4 rounded-2xl border border-black/10 bg-white p-5">
                          <Target className="mt-0.5 h-5 w-5 shrink-0" />
                          <span className="leading-relaxed text-[#2E2D2A]">{o}</span>
                        </li>
                      </Reveal>
                    ))}
                  </ul>
                  <div className="mt-10 grid gap-3 sm:grid-cols-2">
                    {[
                      { i: FlaskConical, t: `${labs} laboratorium interaktif`, d: 'Geser parameter, lihat hasilnya langsung.' },
                      ...(codes ? [{ i: Code2, t: `${codes} contoh kode`, d: 'Kode ringkas yang bisa disalin.' }] : []),
                      { i: ClipboardCheck, t: 'Tes 1, Tes 2 & Ujian Akhir', d: 'Ber-timer, navigator soal, pembahasan.' },
                      { i: Library, t: `${course.glossary?.length ?? 0} kartu istilah`, d: 'Flashcard untuk mengulang cepat.' },
                    ].map((f) => (
                      <SpotlightCard key={f.t} className="rounded-2xl border border-black/10 bg-white p-5" spot="rgba(11,13,14,0.07)">
                        <f.i className="h-5 w-5" />
                        <p className="mt-3 font-semibold">{f.t}</p>
                        <p className="mt-1 text-sm text-[#57544E]">{f.d}</p>
                      </SpotlightCard>
                    ))}
                  </div>
                </div>
                <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
                  <div className="rounded-3xl bg-[#0B0D0E] p-6 text-[#F4F1EA]">
                    <p className="text-[10px] uppercase tracking-widest text-[#D4FF3F]">Prasyarat</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#C7C3B8]">{course.prerequisites}</p>
                    <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 text-sm">
                      <div><div className="text-[#9E9B92] text-xs">Durasi</div>{course.durationWeeks} minggu</div>
                      <div><div className="text-[#9E9B92] text-xs">Ruang</div>{course.location}</div>
                      <div className="col-span-2 flex items-center gap-2 text-[#C7C3B8]"><Users className="h-4 w-4" /> Kohort {course.cohortSize} peserta</div>
                    </div>
                  </div>
                </aside>
              </div>
            )}

            {tab === 'silabus' && (
              <div className="mx-auto max-w-3xl">
                <Kinetic text="Silabus *lengkap*" className="font-serif text-3xl sm:text-5xl" />
                <p className="mt-3 text-[#57544E]">{sections.length} bagian — materi, evaluasi bertahap, lalu proyek akhir.</p>
                <ul className="mt-8 space-y-3">
                  {sections.map((sec, i) => {
                    const sp = sectionProgress(sec, state.completed);
                    const open = openSec === sec.id || (openSec === null && i === 0);
                    return (
                      <li key={sec.id} className="overflow-hidden rounded-2xl border border-black/10 bg-white">
                        <button type="button" onClick={() => setOpenSec(open ? '' : sec.id)} aria-expanded={open} className="flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left">
                          <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-xs ${sec.kind === 'module' ? 'bg-[#141414] text-[#D4FF3F]' : 'bg-[#D4FF3F] text-[#0B0D0E]'}`}>
                            {sec.kind === 'module' ? String(i + 1).padStart(2, '0') : sec.kind === 'exam' ? <ClipboardCheck className="h-4 w-4" /> : <Rocket className="h-4 w-4" />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-serif text-lg">{sec.title.replace(/^\d+\.\s*/, '')}</span>
                            <span className="text-xs text-[#6B6963]">{sec.items.length} item · {sp.done} tuntas</span>
                          </span>
                          <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
                        </button>
                        <AnimatePresence initial={false}>
                          {open && (
                            <motion.ul initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden border-t border-black/10">
                              {sec.items.map((it) => (
                                <li key={it.id}>
                                  <button type="button" onClick={() => { lms.enroll(course.id); onNavigate(`/courses/${course.slug}/learn/${it.id}`); }} className="flex w-full cursor-pointer items-center gap-3 px-5 py-3 text-left text-sm hover:bg-[#F4F1EA]">
                                    {state.completed.includes(it.id) ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <span className="h-4 w-4 rounded-full border border-black/25" />}
                                    <span className="flex-1">{it.title.replace(/^Sesi \d+:\s*/, '')}</span>
                                    <span className="text-xs text-[#6B6963]">{it.meta}</span>
                                  </button>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {tab === 'proyek' && course.project && (
              <div className="grid gap-10 lg:grid-cols-2">
                <div>
                  <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#6B6963]"><Rocket className="h-4 w-4" /> Proyek akhir</p>
                  <Kinetic text={course.project.title} className="mt-3 font-serif text-3xl sm:text-4xl" />
                  <p className="mt-4 leading-relaxed text-[#3F3D38]">{course.project.brief}</p>
                  <ul className="mt-6 space-y-2 text-sm">
                    {course.project.deliverables.map((d) => (
                      <li key={d} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />{d}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4">
                  <div className="rounded-3xl border border-black/10 bg-white p-6">
                    <h3 className="font-serif text-xl">Rubrik penilaian</h3>
                    <ul className="mt-4 space-y-3">
                      {course.project.rubric.map((r) => (
                        <li key={r.id}>
                          <div className="flex justify-between text-sm"><span>{r.criterion}</span><span className="font-mono text-xs">{r.points}</span></div>
                          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-black/10"><div className="h-full bg-[#141414]" style={{ width: `${r.points}%` }} /></div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex items-center gap-4 rounded-3xl bg-[#0B0D0E] p-6 text-[#F4F1EA]">
                    <Award className="h-10 w-10 text-[#D4FF3F]" />
                    <p className="text-sm leading-relaxed text-[#C7C3B8]">Selesaikan semua materi, tes, ujian akhir, dan proyek untuk menerbitkan <strong className="text-white">sertifikat penyelesaian</strong> berisi namamu.</p>
                  </div>
                </div>
              </div>
            )}

            {tab === 'pengajar' && (
              <div className="mx-auto max-w-2xl rounded-3xl border border-black/10 bg-white p-8">
                <div className="flex items-center gap-5">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#141414] font-serif text-3xl text-[#D4FF3F]">{course.instructor.name.slice(0, 1)}</div>
                  <div>
                    <h3 className="font-serif text-3xl">{course.instructor.name}</h3>
                    <p className="text-sm text-[#6B6963]">{course.instructor.role}</p>
                  </div>
                </div>
                <p className="mt-6 leading-relaxed text-[#3F3D38]">{course.instructor.bio}</p>
                <p className="mt-4 text-sm text-[#6B6963]">{course.faculty} · {course.location}</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
