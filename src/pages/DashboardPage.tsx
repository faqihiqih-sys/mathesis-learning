import { useMemo } from 'react';
import { motion } from 'motion/react';
import { Award, Bookmark, Flame, GraduationCap, Medal, Play, RotateCcw, Sparkles, Target, Trophy, Zap } from 'lucide-react';
import { COURSES } from '../data/mathesisData';
import { useLms } from '../store/lms';
import { Aurora, CountUp, Kinetic, ProgressRing, Reveal, SpotlightCard } from '../components/fx';
import { bestAttempt, calculateCourseFullProgress, dayKey, findNextItem, isCourseComplete, LEVELS } from '../utils/lmsLogic';

export function DashboardPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const lms = useLms();
  const { state } = lms;

  const quizCorrect = COURSES.flatMap((c) => c.modules.flatMap((m) => m.lessons.flatMap((l) => [l.quiz, ...(l.practice ?? [])]))).filter((q) => state.answers[q.id] === q.correctIndex).length;
  const examsPassed = COURSES.flatMap((c) => c.exams ?? []).filter((e) => state.completed.includes(e.id)).length;
  const lessonsDone = COURSES.flatMap((c) => c.modules.flatMap((m) => m.lessons)).filter((l) => state.completed.includes(l.id)).length;
  const certs = Object.keys(state.certificates).length;
  const projects = Object.values(state.projects).filter((p) => p.submittedAt).length;

  const badges = [
    { id: 'b1', icon: Play, name: 'Langkah Pertama', desc: 'Selesaikan 1 materi', ok: lessonsDone >= 1 },
    { id: 'b2', icon: Flame, name: 'Api Konsisten', desc: 'Streak 3 hari', ok: lms.streak >= 3 },
    { id: 'b3', icon: Target, name: 'Penjawab Tepat', desc: '15 jawaban latihan benar', ok: quizCorrect >= 15 },
    { id: 'b4', icon: Trophy, name: 'Lulus KKM', desc: 'Lulus satu tes/ujian', ok: examsPassed >= 1 },
    { id: 'b5', icon: Medal, name: 'Kolektor Kelas', desc: 'Ikuti 3 kelas', ok: state.enrolled.length >= 3 },
    { id: 'b6', icon: Zap, name: 'Pembuat Proyek', desc: 'Proyek akhir diterima', ok: projects >= 1 },
    { id: 'b7', icon: GraduationCap, name: 'Lulusan', desc: 'Terbitkan sertifikat', ok: certs >= 1 },
    { id: 'b8', icon: Sparkles, name: 'Ahli Sejati', desc: 'Capai 800 XP', ok: lms.xp >= 800 },
  ];

  // heatmap 16 minggu
  const heat = useMemo(() => {
    const set = new Set(state.activityDays);
    const days: { key: string; on: boolean }[] = [];
    const end = new Date();
    for (let i = 16 * 7 - 1; i >= 0; i--) {
      const d = new Date(end);
      d.setDate(end.getDate() - i);
      const key = dayKey(d);
      days.push({ key, on: set.has(key) });
    }
    return days;
  }, [state.activityDays]);

  const enrolled = COURSES.filter((c) => state.enrolled.includes(c.id));
  const lastCourse = COURSES.find((c) => c.id === Object.keys(state.lastItem).slice(-1)[0]) ?? enrolled[0] ?? COURSES[0];
  const lastNext = findNextItem(lastCourse, state.completed, state.demoUnlock);

  const marked = COURSES.flatMap((c) => c.modules.flatMap((m) => m.lessons.filter((l) => state.bookmarks.includes(l.id)).map((l) => ({ c, l }))));
  const exams = COURSES.flatMap((c) => (c.exams ?? []).map((e) => ({ c, e, best: bestAttempt(state.examAttempts[e.id]) }))).filter((x) => x.best);

  return (
    <div className="bg-[#F4F1EA] text-[#141414]">
      <section className="grain relative overflow-hidden bg-[#0B0D0E] px-6 pb-20 pt-32 text-[#F4F1EA] md:px-12">
        <Aurora />
        <div className="bg-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-[1320px]">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#D4FF3F]">Dasbor belajar</p>
          <Kinetic immediate as="h1" text={state.profileName ? `Halo, *${state.profileName.split(' ')[0]}*` : 'Ruang belajarmu, *hari ini*'} className="mt-4 font-serif text-5xl leading-none sm:text-7xl" />
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            <SpotlightCard className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 md:col-span-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#9E9B92]">Level {lms.level.level}</p>
                  <p className="font-serif text-3xl">{lms.level.name}</p>
                </div>
                <div className="text-right">
                  <p className="font-serif text-4xl tabular-nums text-[#D4FF3F]"><CountUp to={lms.xp} /></p>
                  <p className="text-[10px] uppercase tracking-widest text-[#9E9B92]">total XP</p>
                </div>
              </div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div initial={{ width: 0 }} animate={{ width: `${lms.level.pct}%` }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} className="h-full bg-gradient-to-r from-[#D4FF3F] to-[#38BDF8]" />
              </div>
              <p className="mt-2 text-xs text-[#9E9B92]">{lms.level.nextAt ? `${lms.level.nextAt - lms.xp} XP lagi menuju ${lms.level.nextName}` : 'Level tertinggi tercapai'}</p>
            </SpotlightCard>
            <SpotlightCard className="rounded-3xl border border-white/10 bg-white/[0.06] p-6">
              <Flame className="h-6 w-6 text-[#FFB347]" />
              <p className="mt-3 font-serif text-5xl tabular-nums"><CountUp to={lms.streak} /></p>
              <p className="text-xs text-[#9E9B92]">hari berturut-turut</p>
            </SpotlightCard>
            <SpotlightCard className="rounded-3xl border border-white/10 bg-white/[0.06] p-6">
              <Target className="h-6 w-6 text-[#38BDF8]" />
              <p className="mt-3 font-serif text-5xl tabular-nums"><CountUp to={lessonsDone} /></p>
              <p className="text-xs text-[#9E9B92]">materi selesai · {examsPassed} ujian lulus</p>
            </SpotlightCard>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-6 py-14 md:px-12">
        {/* Lanjutkan */}
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-[#D4FF3F] p-6 text-[#0B0D0E] sm:p-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] opacity-70">Lanjutkan belajar</p>
              <p className="mt-1 font-serif text-2xl sm:text-3xl">{lastCourse.title}</p>
              <p className="text-sm opacity-80">{lastNext ? lastNext.title.replace(/^Sesi \d+:\s*/, '') : 'Semua item terbuka sudah tuntas 🎉'}</p>
            </div>
            <button type="button" onClick={() => onNavigate(`/courses/${lastCourse.slug}/learn${lastNext ? `/${lastNext.id}` : ''}`)} className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0B0D0E] px-7 py-3.5 text-sm font-semibold text-[#F4F1EA] transition-transform hover:scale-[1.04]">
              <Play className="h-4 w-4" /> Buka kelas
            </button>
          </div>
        </Reveal>

        {/* Kelas saya */}
        <h2 className="mt-14 font-serif text-3xl sm:text-4xl">Kelas saya</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {(enrolled.length ? enrolled : COURSES.slice(0, 1)).map((c, i) => {
            const p = calculateCourseFullProgress(c, state.completed);
            const nxt = findNextItem(c, state.completed, state.demoUnlock);
            return (
              <Reveal key={c.id} delay={i * 0.06}>
                <SpotlightCard tilt className="flex h-full gap-5 rounded-3xl border border-black/10 bg-white p-6" spot="rgba(11,13,14,0.06)">
                  <ProgressRing value={p.percentage} size={92} stroke={8} trackClass="stroke-black/10" barClass="stroke-[#141414]">
                    <span className="font-mono text-sm tabular-nums">{p.percentage}%</span>
                  </ProgressRing>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-widest text-[#6B6963]">{c.discipline}</p>
                    <h3 className="font-serif text-xl leading-tight">{c.title}</h3>
                    <p className="mt-1 truncate text-xs text-[#6B6963]">{isCourseComplete(c, state.completed) ? 'Kelas tuntas — ambil sertifikatmu' : nxt ? `Berikutnya: ${nxt.title.replace(/^Sesi \d+:\s*/, '')}` : 'Tidak ada item terbuka'}</p>
                    <div className="mt-3 flex gap-2">
                      <button type="button" onClick={() => onNavigate(`/courses/${c.slug}/learn${nxt ? `/${nxt.id}` : ''}`)} className="cursor-pointer rounded-full bg-[#141414] px-4 py-2 text-xs font-semibold text-[#F4F1EA]">Lanjutkan</button>
                      <button type="button" onClick={() => onNavigate(`/courses/${c.slug}`)} className="cursor-pointer rounded-full border border-black/20 px-4 py-2 text-xs font-semibold hover:bg-[#EAE6DC]">Ringkasan</button>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="font-serif text-3xl">Aktivitas 16 minggu</h2>
            <div className="mt-5 overflow-x-auto rounded-3xl border border-black/10 bg-white p-5 thin-scroll">
              <div className="grid w-max grid-flow-col grid-rows-7 gap-1" role="img" aria-label={`${state.activityDays.length} hari aktif`}>
                {heat.map((d, i) => (
                  <motion.span key={d.key} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.004 }} title={d.key} className={`h-4 w-4 rounded-[4px] ${d.on ? 'bg-[#141414]' : 'bg-black/[0.07]'}`} />
                ))}
              </div>
              <p className="mt-3 text-xs text-[#6B6963]">{state.activityDays.length} hari aktif total · aktivitas tercatat saat kamu menyelesaikan materi, latihan, atau ujian.</p>
            </div>

            <h2 className="mt-12 font-serif text-3xl">Penghargaan</h2>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {badges.map((b, i) => (
                <motion.li key={b.id} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} className={`rounded-2xl border p-4 text-center ${b.ok ? 'border-[#141414] bg-[#141414] text-[#F4F1EA]' : 'border-black/10 bg-white opacity-60'}`}>
                  <b.icon className={`mx-auto h-7 w-7 ${b.ok ? 'text-[#D4FF3F]' : 'text-[#6B6963]'}`} />
                  <p className="mt-2 text-sm font-semibold">{b.name}</p>
                  <p className={`mt-0.5 text-[11px] ${b.ok ? 'text-[#C7C3B8]' : 'text-[#6B6963]'}`}>{b.desc}</p>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="space-y-10">
            <div>
              <h2 className="flex items-center gap-2 font-serif text-3xl"><Award className="h-6 w-6" /> Nilai ujian</h2>
              <ul className="mt-5 divide-y divide-black/10 rounded-3xl border border-black/10 bg-white">
                {exams.length === 0 && <li className="p-6 text-center text-sm text-[#6B6963]">Belum ada ujian dikerjakan.</li>}
                {exams.map(({ c, e, best }) => (
                  <li key={e.id} className="flex items-center justify-between gap-3 px-5 py-3.5 text-sm">
                    <span className="min-w-0"><span className="block truncate font-medium">{e.title.replace(/^[^—]*—\s*/, '')}</span><span className="text-xs text-[#6B6963]">{c.discipline}</span></span>
                    <span className={`font-mono tabular-nums ${best!.passed ? 'text-emerald-700' : 'text-red-600'}`}>{best!.score}%</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="flex items-center gap-2 font-serif text-3xl"><Bookmark className="h-6 w-6" /> Materi ditandai</h2>
              <ul className="mt-5 space-y-2">
                {marked.length === 0 && <li className="rounded-2xl border border-dashed border-black/20 p-6 text-center text-sm text-[#6B6963]">Tandai materi di kelas untuk menyimpannya di sini.</li>}
                {marked.map(({ c, l }) => (
                  <li key={l.id}>
                    <button type="button" onClick={() => onNavigate(`/courses/${c.slug}/learn/${l.id}`)} className="flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-black/10 bg-white p-4 text-left text-sm hover:bg-[#EAE6DC]">
                      <Bookmark className="h-4 w-4 fill-current text-amber-600" />
                      <span className="min-w-0"><span className="block truncate font-medium">{l.title.replace(/^Sesi \d+:\s*/, '')}</span><span className="text-xs text-[#6B6963]">{c.title}</span></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/10 bg-white p-5 text-xs text-[#6B6963]">
          <span>Level berikutnya: {LEVELS.map((l) => l.name).join(' → ')}. Semua data tersimpan di browser ini.</span>
          <button type="button" onClick={() => { if (window.confirm('Hapus seluruh progres belajar di perangkat ini?')) lms.resetAll(); }} className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-red-700 hover:underline">
            <RotateCcw className="h-3.5 w-3.5" /> Reset progres
          </button>
        </div>
      </section>
    </div>
  );
}
