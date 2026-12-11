import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BrainCircuit,
  Check,
  ChevronRight,
  Clock,
  Heart,
  Lightbulb,
  MessageSquare,
  Reply,
  Send,
  Target,
  Trash2,
} from 'lucide-react';
import type { Course, CurriculumItem, Lesson } from '../types/lms';
import { useLms } from '../store/lms';
import { Kinetic, Scramble, SpotlightCard } from '../components/fx';
import { LessonSandbox } from '../components/LessonSandbox';
import { CodeBlock, QuizBlock, timeAgo } from './shared';

interface LessonViewProps {
  course: Course;
  lesson: Lesson;
  moduleTitle: string;
  position: { index: number; total: number };
  prev: CurriculumItem | null;
  next: CurriculumItem | null;
  nextLocked: string | null;
  focus: boolean;
  onGo: (item: CurriculumItem) => void;
  onToast: (text: string, tone?: 'good' | 'info') => void;
  onOpenTutor: () => void;
}

const TOC = [
  { id: 'tujuan', label: 'Tujuan belajar' },
  { id: 'materi', label: 'Uraian materi' },
  { id: 'contoh', label: 'Contoh soal' },
  { id: 'kode', label: 'Kode' },
  { id: 'lab', label: 'Laboratorium' },
  { id: 'latihan', label: 'Latihan' },
  { id: 'istilah', label: 'Kartu istilah' },
  { id: 'catatan', label: 'Catatan' },
  { id: 'diskusi', label: 'Diskusi' },
];

export function LessonView({
  course,
  lesson,
  moduleTitle,
  position,
  prev,
  next,
  nextLocked,
  focus,
  onGo,
  onToast,
  onOpenTutor,
}: LessonViewProps) {
  const lms = useLms();
  const { state } = lms;
  const done = state.completed.includes(lesson.id);
  const bookmarked = state.bookmarks.includes(lesson.id);
  const articleRef = useRef<HTMLElement>(null);
  const [activeToc, setActiveToc] = useState('tujuan');

  const { scrollYProgress } = useScroll({ target: articleRef, offset: ['start 80px', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  const questions = useMemo(() => [lesson.quiz, ...(lesson.practice ?? [])], [lesson]);
  const correctCount = questions.filter((q) => state.answers[q.id] === q.correctIndex).length;
  const answeredAll = questions.every((q) => state.answers[q.id] !== undefined);

  const sections = useMemo(
    () =>
      TOC.filter((s) => {
        if (s.id === 'contoh') return !!lesson.workedExample;
        if (s.id === 'kode') return !!lesson.code;
        if (s.id === 'lab') return !!lesson.sandbox;
        if (s.id === 'istilah') return !!lesson.keyTerms?.length;
        if (s.id === 'tujuan') return !!lesson.objectives?.length;
        return true;
      }),
    [lesson]
  );

  // Penanda bagian aktif pada daftar isi
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(`sec-${s.id}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActiveToc(vis[0].target.id.replace('sec-', ''));
      },
      { rootMargin: '-20% 0px -65% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections, lesson.id]);

  const complete = () => {
    if (!done) {
      lms.markComplete(lesson.id);
      onToast('Materi selesai · +20 XP', 'good');
    } else {
      lms.toggleComplete(lesson.id);
      onToast('Tanda selesai dibatalkan', 'info');
    }
  };

  const scrollTo = (id: string) =>
    document.getElementById(`sec-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="relative">
      {/* progres membaca */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed left-0 right-0 top-[52px] z-30 h-[3px] origin-left bg-[#0B0D0E]"
      />

      <div className={`mx-auto grid gap-10 ${focus ? 'max-w-3xl' : 'max-w-[1100px] xl:grid-cols-[minmax(0,1fr)_200px]'}`}>
        <article ref={articleRef} className="min-w-0">
          {/* Header */}
          <header className="pb-8">
            <nav aria-label="Jejak" className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B6963]">
              <span>{course.title}</span>
              <ChevronRight className="h-3 w-3" />
              <span>{moduleTitle}</span>
            </nav>
            <Kinetic
              key={lesson.id}
              as="h1"
              immediate
              text={lesson.title.replace(/^Sesi \d+:\s*/, '')}
              className="mt-3 font-serif text-3xl leading-[1.08] text-[#141414] sm:text-5xl"
            />
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-3 py-1.5 font-mono text-[#F4F1EA]">
                Sesi {position.index + 1}/{position.total}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAE6DC] px-3 py-1.5 text-[#3C3A35]">
                <Clock className="h-3.5 w-3.5" /> {lesson.durationMinutes} menit
              </span>
              {lesson.sandbox && (
                <span className="rounded-full bg-[#D4FF3F] px-3 py-1.5 font-medium text-[#0B0D0E]">Ada simulasi</span>
              )}
              {lesson.code && (
                <span className="rounded-full bg-[#0B0D0E] px-3 py-1.5 font-mono text-[#D4FF3F]">Kode</span>
              )}
              <button
                type="button"
                onClick={() => {
                  lms.toggleBookmark(lesson.id);
                  onToast(bookmarked ? 'Penanda dihapus' : 'Materi ditandai', 'info');
                }}
                aria-pressed={bookmarked}
                className="ml-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/15 px-3 py-1.5 text-[#141414] transition-colors hover:bg-[#EAE6DC]"
              >
                {bookmarked ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                {bookmarked ? 'Ditandai' : 'Tandai'}
              </button>
            </div>
            <p className="mt-6 text-lg leading-relaxed text-[#2E2D2A]">{lesson.summary}</p>
          </header>

          {/* Rumus inti */}
          <div className="relative overflow-hidden rounded-2xl bg-[#0B0D0E] p-6 text-[#F4F1EA] sm:p-8">
            <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#D4FF3F]/20 blur-3xl" aria-hidden="true" />
            <p className="relative text-[10px] uppercase tracking-[0.22em] text-[#D4FF3F]">Rumus / aturan inti</p>
            <p className="relative mt-3 overflow-x-auto font-mono text-lg leading-relaxed sm:text-2xl thin-scroll">
              <Scramble key={lesson.id} text={lesson.keyEquation} duration={1100} />
            </p>
          </div>

          {/* Tujuan */}
          {lesson.objectives && lesson.objectives.length > 0 && (
            <section id="sec-tujuan" className="mt-10 scroll-mt-24">
              <h2 className="flex items-center gap-2 font-serif text-2xl text-[#141414]">
                <Target className="h-5 w-5" /> Tujuan belajar
              </h2>
              <ul className="mt-4 grid gap-2.5">
                {lesson.objectives.map((o, i) => (
                  <motion.li
                    key={o}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-3 rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-[#2E2D2A]"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#141414] font-mono text-[10px] text-[#D4FF3F]">
                      {i + 1}
                    </span>
                    {o}
                  </motion.li>
                ))}
              </ul>
            </section>
          )}

          {/* Tanya asisten */}
          <div className="my-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-black/25 bg-[#EAE6DC]/60 p-4">
            <div className="flex items-center gap-3 text-sm text-[#141414]">
              <BrainCircuit className="h-5 w-5" />
              Bingung dengan materi ini? Minta penjelasan langkah demi langkah.
            </div>
            <button
              type="button"
              onClick={onOpenTutor}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#141414] px-4 py-2 text-xs font-semibold text-[#F4F1EA] transition-transform hover:scale-[1.03]"
            >
              Tanya Asisten <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Uraian */}
          <section id="sec-materi" className="scroll-mt-24">
            <h2 className="font-serif text-2xl text-[#141414]">Uraian materi</h2>
            <div className="mt-5 space-y-9">
              {lesson.readingSections.map((sec, i) => (
                <motion.div
                  key={sec.heading}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-8% 0px' }}
                  transition={{ duration: 0.6 }}
                  className="grid grid-cols-[auto_1fr] gap-x-5"
                >
                  <span className="font-serif text-5xl leading-none text-[#141414]/15 tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-[#141414] sm:text-2xl">{sec.heading}</h3>
                    <p className="mt-2 text-base leading-[1.8] text-[#3F3D38]">{sec.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {lesson.workedExample && <WorkedExample ex={lesson.workedExample} />}

          {lesson.code && (
            <section id="sec-kode" className="mt-10 scroll-mt-24">
              <h2 className="font-serif text-2xl text-[#141414]">Kode contoh</h2>
              <CodeBlock sample={lesson.code} />
            </section>
          )}

          {lesson.sandbox && (
            <section id="sec-lab" className="mt-10 scroll-mt-24">
              <h2 className="font-serif text-2xl text-[#141414]">Laboratorium interaktif</h2>
              <p className="mt-1 text-sm text-[#57544E]">Geser slider dan amati perubahannya secara langsung.</p>
              <LessonSandbox key={lesson.id} config={lesson.sandbox} />
            </section>
          )}

          {/* Latihan */}
          <section id="sec-latihan" className="mt-10 scroll-mt-24">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-serif text-2xl text-[#141414]">Latihan pemahaman</h2>
              <div className="flex items-center gap-2 text-xs">
                {questions.map((q) => {
                  const a = state.answers[q.id];
                  return (
                    <span
                      key={q.id}
                      className={`h-2.5 w-8 rounded-full transition-colors ${
                        a === undefined ? 'bg-black/15' : a === q.correctIndex ? 'bg-emerald-500' : 'bg-red-500'
                      }`}
                    />
                  );
                })}
                <span className="ml-1 font-mono tabular-nums text-[#6B6963]">
                  {correctCount}/{questions.length} benar
                </span>
              </div>
            </div>
            <div className="mt-4 space-y-4">
              {questions.map((q, i) => (
                <QuizBlock key={q.id} question={q} index={i} total={questions.length} />
              ))}
            </div>
            <AnimatePresence>
              {answeredAll && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 flex items-center gap-3 rounded-xl bg-[#141414] px-4 py-3 text-sm text-[#F4F1EA]"
                >
                  <Lightbulb className="h-4 w-4 text-[#D4FF3F]" />
                  {correctCount === questions.length
                    ? 'Sempurna! Semua latihan benar. Saatnya menandai materi selesai.'
                    : 'Tinjau lagi pembahasan yang keliru, lalu coba ulang soalnya.'}
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {lesson.keyTerms && lesson.keyTerms.length > 0 && (
            <section id="sec-istilah" className="mt-10 scroll-mt-24">
              <h2 className="font-serif text-2xl text-[#141414]">Kartu istilah</h2>
              <p className="mt-1 text-sm text-[#57544E]">Klik kartu untuk melihat definisinya.</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {lesson.keyTerms.map((k) => (
                  <FlipCard key={k.term} term={k.term} definition={k.definition} />
                ))}
              </div>
            </section>
          )}

          {/* Catatan */}
          <section id="sec-catatan" className="mt-10 scroll-mt-24">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl text-[#141414]">Catatan pribadi</h2>
              <span className="text-[11px] text-[#6B6963]">Tersimpan otomatis di perangkat ini</span>
            </div>
            <textarea
              rows={5}
              value={state.notes[lesson.id] ?? ''}
              onChange={(e) => lms.setNote(lesson.id, e.target.value)}
              placeholder="Tulis ringkasan, rumus, atau pertanyaan untuk dirimu sendiri…"
              className="mt-3 w-full resize-y rounded-2xl border border-black/15 bg-white p-4 text-sm text-[#141414] outline-none transition-shadow focus:ring-2 focus:ring-[#141414]"
            />
          </section>

          <Discussion lessonId={lesson.id} />

          {/* Aksi selesai */}
          <SpotlightCard className="mt-12 rounded-2xl bg-[#0B0D0E] p-6 text-[#F4F1EA] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4FF3F]">{done ? 'Materi tuntas' : 'Sudah paham?'}</p>
                <p className="mt-1 font-serif text-2xl">
                  {done ? 'Kerja bagus — lanjutkan ke sesi berikutnya.' : 'Tandai selesai untuk mengumpulkan XP.'}
                </p>
              </div>
              <button
                type="button"
                onClick={complete}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.04] active:scale-95 ${
                  done ? 'bg-white/10 text-white ring-1 ring-white/30' : 'bg-[#D4FF3F] text-[#0B0D0E]'
                }`}
              >
                <Check className="h-4 w-4" />
                {done ? 'Selesai ✓ (batalkan)' : 'Tandai selesai'}
              </button>
            </div>
          </SpotlightCard>

          {/* Navigasi */}
          <div className="mt-8 flex flex-wrap items-stretch justify-between gap-4 border-t border-black/10 pt-6">
            {prev ? (
              <button
                type="button"
                onClick={() => onGo(prev)}
                className="group flex max-w-[48%] cursor-pointer items-center gap-3 rounded-xl border border-black/15 px-4 py-3 text-left transition-colors hover:bg-[#EAE6DC]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-1" />
                <span className="min-w-0">
                  <span className="block text-[10px] uppercase tracking-wider text-[#6B6963]">Sebelumnya · ←</span>
                  <span className="block truncate text-sm">{prev.title}</span>
                </span>
              </button>
            ) : (
              <span />
            )}
            {next && (
              <button
                type="button"
                onClick={() => onGo(next)}
                disabled={!!nextLocked}
                title={nextLocked ?? undefined}
                className="group flex max-w-[48%] cursor-pointer items-center gap-3 rounded-xl bg-[#141414] px-4 py-3 text-left text-[#F4F1EA] transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span className="min-w-0">
                  <span className="block text-[10px] uppercase tracking-wider text-[#D4FF3F]">
                    {nextLocked ? 'Terkunci' : 'Berikutnya · →'}
                  </span>
                  <span className="block truncate text-sm">{next.title}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </button>
            )}
          </div>
        </article>

        {/* Daftar isi sticky */}
        {!focus && (
          <aside className="hidden xl:block">
            <nav aria-label="Daftar isi" className="sticky top-24 border-l border-black/10 pl-4 text-xs">
              <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#6B6963]">Pada halaman ini</p>
              <ul className="space-y-2">
                {sections.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => scrollTo(s.id)}
                      className={`cursor-pointer text-left transition-all ${
                        activeToc === s.id ? 'translate-x-1 font-semibold text-[#141414]' : 'text-[#6B6963] hover:text-[#141414]'
                      }`}
                    >
                      {activeToc === s.id && <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#141414]" />}
                      {s.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        )}
      </div>
    </div>
  );
}

/* ───────────── Contoh soal bertahap ───────────── */

function WorkedExample({ ex }: { ex: NonNullable<Lesson['workedExample']> }) {
  const [shown, setShown] = useState(0);
  useEffect(() => setShown(0), [ex]);
  const all = shown >= ex.steps.length;
  return (
    <section id="sec-contoh" className="mt-10 scroll-mt-24">
      <h2 className="font-serif text-2xl text-[#141414]">Contoh soal</h2>
      <div className="mt-4 overflow-hidden rounded-2xl border border-black/10 bg-white">
        <div className="border-b border-black/10 bg-[#EAE6DC] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#3C3A35]">
          {ex.title}
        </div>
        <div className="p-5">
          <p className="text-base leading-relaxed text-[#2E2D2A]">{ex.problem}</p>
          <ol className="mt-5 space-y-3">
            <AnimatePresence initial={false}>
              {ex.steps.slice(0, shown).map((s, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -16, height: 0 }}
                  animate={{ opacity: 1, x: 0, height: 'auto' }}
                  className="flex gap-3 text-sm leading-relaxed text-[#3F3D38]"
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#141414] font-mono text-[11px] text-[#D4FF3F]">
                    {i + 1}
                  </span>
                  <span>{s}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ol>
          {all && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-5 rounded-xl bg-[#0B0D0E] px-4 py-3 text-sm text-[#F4F1EA]"
            >
              <span className="mr-2 font-mono text-[10px] uppercase tracking-wider text-[#D4FF3F]">Jawaban</span>
              {ex.answer}
            </motion.div>
          )}
          <div className="mt-5 flex gap-2">
            {!all && (
              <button
                type="button"
                onClick={() => setShown((n) => n + 1)}
                className="cursor-pointer rounded-full bg-[#141414] px-4 py-2 text-xs font-semibold text-[#F4F1EA] hover:bg-[#2A2A2A]"
              >
                {shown === 0 ? 'Tampilkan langkah pertama' : `Langkah berikutnya (${shown}/${ex.steps.length})`}
              </button>
            )}
            {shown > 0 && (
              <button
                type="button"
                onClick={() => setShown(0)}
                className="cursor-pointer rounded-full border border-black/20 px-4 py-2 text-xs font-semibold hover:bg-[#EAE6DC]"
              >
                Sembunyikan
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Kartu istilah dengan efek balik ───────────── */

function FlipCard({ term, definition }: { term: string; definition: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      className="group relative h-36 w-full cursor-pointer [perspective:900px] text-left"
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative h-full w-full"
      >
        <div
          style={{ backfaceVisibility: 'hidden' }}
          className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-5"
        >
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#6B6963]">Istilah</span>
          <span className="font-serif text-2xl text-[#141414]">{term}</span>
          <span className="text-[11px] text-[#6B6963]">ketuk untuk membalik →</span>
        </div>
        <div
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          className="absolute inset-0 flex items-center rounded-2xl bg-[#0B0D0E] p-5 text-sm leading-relaxed text-[#F4F1EA]"
        >
          {definition}
        </div>
      </motion.div>
    </button>
  );
}

/* ───────────── Diskusi sesi ───────────── */

function Discussion({ lessonId }: { lessonId: string }) {
  const lms = useLms();
  const posts = lms.state.discussions[lessonId] ?? [];
  const [text, setText] = useState('');
  const [replyFor, setReplyFor] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  return (
    <section id="sec-diskusi" className="mt-10 scroll-mt-24">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-serif text-2xl text-[#141414]">
          <MessageSquare className="h-5 w-5" /> Diskusi sesi
        </h2>
        <span className="text-[11px] text-[#6B6963]">{posts.length} utas · disimpan di perangkat ini</span>
      </div>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (text.trim().length < 3) return;
          lms.addPost(lessonId, text.trim());
          setText('');
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tulis pertanyaan atau pemahamanmu…"
          aria-label="Tulis diskusi"
          className="min-w-0 flex-1 rounded-full border border-black/15 bg-white px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#141414]"
        />
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#141414] px-5 text-xs font-semibold text-[#F4F1EA] disabled:opacity-40"
          disabled={text.trim().length < 3}
        >
          <Send className="h-3.5 w-3.5" /> Kirim
        </button>
      </form>

      <ul className="mt-4 space-y-3">
        {posts.length === 0 && (
          <li className="rounded-xl border border-dashed border-black/20 px-4 py-6 text-center text-sm text-[#6B6963]">
            Belum ada diskusi. Jadilah yang pertama bertanya atau berbagi cara berpikirmu.
          </li>
        )}
        <AnimatePresence initial={false}>
          {posts.map((p) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 30 }}
              className="rounded-2xl border border-black/10 bg-white p-4"
            >
              <div className="flex items-center gap-2 text-xs text-[#6B6963]">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#141414] text-[10px] font-semibold text-[#D4FF3F]">
                  {p.author.slice(0, 1).toUpperCase()}
                </span>
                <strong className="text-[#141414]">{p.author}</strong>
                <span>· {timeAgo(p.at)}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#2E2D2A]">{p.text}</p>
              <div className="mt-3 flex items-center gap-4 text-xs text-[#6B6963]">
                <button
                  type="button"
                  onClick={() => lms.likePost(lessonId, p.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 ${p.likedByMe ? 'text-red-600' : 'hover:text-[#141414]'}`}
                >
                  <Heart className={`h-3.5 w-3.5 ${p.likedByMe ? 'fill-current' : ''}`} /> {p.likes}
                </button>
                <button
                  type="button"
                  onClick={() => setReplyFor(replyFor === p.id ? null : p.id)}
                  className="inline-flex cursor-pointer items-center gap-1.5 hover:text-[#141414]"
                >
                  <Reply className="h-3.5 w-3.5" /> Balas
                </button>
                {p.isMe && (
                  <button
                    type="button"
                    onClick={() => lms.deletePost(lessonId, p.id)}
                    className="ml-auto inline-flex cursor-pointer items-center gap-1.5 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Hapus
                  </button>
                )}
              </div>
              {(p.replies ?? []).map((r) => (
                <div key={r.id} className="mt-3 border-l-2 border-black/10 pl-3 text-sm text-[#3F3D38]">
                  <span className="text-xs font-semibold text-[#141414]">{r.author}</span>
                  <span className="text-xs text-[#6B6963]"> · {timeAgo(r.at)}</span>
                  <p className="mt-0.5">{r.text}</p>
                </div>
              ))}
              {replyFor === p.id && (
                <form
                  className="mt-3 flex gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (replyText.trim().length < 2) return;
                    lms.replyPost(lessonId, p.id, replyText.trim());
                    setReplyText('');
                    setReplyFor(null);
                  }}
                >
                  <input
                    autoFocus
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    aria-label="Tulis balasan"
                    placeholder="Tulis balasan…"
                    className="min-w-0 flex-1 rounded-full border border-black/15 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#141414]"
                  />
                  <button type="submit" className="cursor-pointer rounded-full bg-[#141414] px-4 text-xs font-semibold text-[#F4F1EA]">
                    Balas
                  </button>
                </form>
              )}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}
