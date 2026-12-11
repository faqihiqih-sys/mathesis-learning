import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  BookOpen,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Command,
  Flame,
  Focus,
  Library,
  Lock,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Rocket,
  Search,
  Sparkles,
  Unlock,
  X,
  ArrowLeft,
  BrainCircuit,
} from 'lucide-react';
import type { Course, CurriculumItem } from '../types/lms';
import { useLms } from '../store/lms';
import {
  buildCurriculum,
  calculateCourseFullProgress,
  findNextItem,
  flattenCurriculum,
  getLockReason,
  isCourseComplete,
  sectionProgress,
} from '../utils/lmsLogic';
import { ProgressRing } from '../components/fx';
import { LessonView } from './LessonView';
import { ExamRunner } from './ExamRunner';
import { CertificateView, GlossaryView, ProjectView } from './ProjectAndCertificate';
import { ToastStack, useKey, useToasts } from './shared';

interface ClassroomProps {
  course: Course;
  itemId?: string;
  onNavigate: (path: string) => void;
  onOpenTutor: (ctx: { courseTitle: string; lessonTitle: string; lessonSummary: string }) => void;
  onOpenPalette: () => void;
}

const CERT_ID = 'certificate';

export function Classroom({ course, itemId, onNavigate, onOpenTutor, onOpenPalette }: ClassroomProps) {
  const lms = useLms();
  const { state } = lms;
  const { toasts, push } = useToasts();
  const sections = useMemo(() => buildCurriculum(course), [course]);
  const flat = useMemo(() => flattenCurriculum(sections), [sections]);
  const prog = calculateCourseFullProgress(course, state.completed);

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [focus, setFocus] = useState(false);
  const [filter, setFilter] = useState<'all' | 'todo' | 'marked'>('all');
  const [query, setQuery] = useState('');
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [menuOpen, setMenuOpen] = useState(false);

  // item aktif: dari URL → terakhir dibuka → item berikutnya → item pertama
  const resolved = useMemo<CurriculumItem | 'certificate' | null>(() => {
    if (itemId === CERT_ID) return 'certificate';
    const fromUrl = flat.find((i) => i.id === itemId);
    if (fromUrl) return fromUrl;
    const last = flat.find((i) => i.id === state.lastItem[course.id]);
    return findNextItem(course, state.completed, state.demoUnlock) ?? last ?? flat[0] ?? null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemId, flat, course.id]);

  const activeItem = resolved && resolved !== 'certificate' ? resolved : null;

  // Sinkronkan URL & simpan posisi terakhir
  useEffect(() => {
    lms.enroll(course.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.id]);

  useEffect(() => {
    if (activeItem) {
      lms.setLastItem(course.id, activeItem.id);
      if (itemId !== activeItem.id) {
        window.history.replaceState({}, '', `/courses/${course.slug}/learn/${activeItem.id}`);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeItem?.id]);

  useEffect(() => {
    document.title = `${activeItem?.title ?? 'Sertifikat'} · ${course.title} — Mathesis`;
    return () => {
      document.title = 'MATHESIS — Sistem Pembelajaran Terstruktur untuk Perusahaan & Individu';
    };
  }, [activeItem?.title, course.title]);

  const go = (item: CurriculumItem | 'certificate') => {
    const id = item === 'certificate' ? CERT_ID : item.id;
    setMobileOpen(false);
    onNavigate(`/courses/${course.slug}/learn/${id}`);
  };

  const lockOf = (item: CurriculumItem) => getLockReason(course, item, state.completed, state.demoUnlock);

  const seq = flat.filter((i) => i.kind !== 'glossary');
  const seqIdx = activeItem ? seq.findIndex((i) => i.id === activeItem.id) : -1;
  const prevItem = seqIdx > 0 ? seq[seqIdx - 1] : null;
  const nextItem = seqIdx >= 0 && seqIdx < seq.length - 1 ? seq[seqIdx + 1] : null;

  useKey(
    (e) => {
      if (e.key === 'ArrowRight' && nextItem && !lockOf(nextItem)) go(nextItem);
      else if (e.key === 'ArrowLeft' && prevItem) go(prevItem);
      else if (e.key === '[') setSidebarOpen((s) => !s);
      else if (e.key.toLowerCase() === 'f') setFocus((f) => !f);
    },
    [nextItem?.id, prevItem?.id, state.completed, state.demoUnlock]
  );

  const lessons = course.modules.flatMap((m) => m.lessons);
  const lessonModuleTitle = (id: string) => course.modules.find((m) => m.lessons.some((l) => l.id === id))?.title ?? '';

  const matches = (i: CurriculumItem) => {
    if (query && !i.title.toLowerCase().includes(query.toLowerCase())) return false;
    if (filter === 'todo') return !state.completed.includes(i.id) && i.kind !== 'glossary';
    if (filter === 'marked') return state.bookmarks.includes(i.id);
    return true;
  };

  const courseDone = isCourseComplete(course, state.completed);
  const sidebarVisible = sidebarOpen && !focus;

  const SidebarBody = (
    <div className="flex h-full flex-col">
      <div className="space-y-3 border-b border-white/10 p-4">
        <div className="flex items-center gap-3">
          <ProgressRing value={prog.percentage} size={52} stroke={5}>
            <span className="font-mono text-[11px] tabular-nums">{prog.percentage}%</span>
          </ProgressRing>
          <div className="min-w-0">
            <p className="truncate font-serif text-base leading-tight">{course.title}</p>
            <p className="text-[11px] text-[#9E9B92]">{prog.completedCount}/{prog.totalCount} item tuntas</p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-white/[0.07] px-3 py-2">
          <Search className="h-3.5 w-3.5 text-[#9E9B92]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari materi…"
            aria-label="Cari materi dalam kelas"
            className="w-full bg-transparent text-xs text-[#F4F1EA] outline-none placeholder:text-[#6F6D66]"
          />
        </div>
        <div className="flex gap-1.5 text-[11px]">
          {([['all', 'Semua'], ['todo', 'Belum'], ['marked', 'Ditandai']] as const).map(([k, l]) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              className={`cursor-pointer rounded-full px-3 py-1 transition-colors ${filter === k ? 'bg-[#D4FF3F] font-semibold text-[#0B0D0E]' : 'bg-white/[0.07] text-[#C7C3B8] hover:bg-white/15'}`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <nav aria-label="Silabus kelas" className="thin-scroll flex-1 overflow-y-auto p-3">
        {sections.map((sec) => {
          const sp = sectionProgress(sec, state.completed);
          const items = sec.items.filter(matches);
          if (items.length === 0 && (query || filter !== 'all')) return null;
          const open = !collapsed[sec.id];
          return (
            <div key={sec.id} className="mb-2">
              <button
                type="button"
                onClick={() => setCollapsed((c) => ({ ...c, [sec.id]: open }))}
                aria-expanded={open}
                className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-left hover:bg-white/5"
              >
                <ChevronDown className={`h-3.5 w-3.5 shrink-0 text-[#9E9B92] transition-transform ${open ? '' : '-rotate-90'}`} />
                <span className="flex-1 truncate text-xs font-semibold uppercase tracking-wide text-[#E6E3DA]">{sec.title}</span>
                <span className="font-mono text-[10px] tabular-nums text-[#9E9B92]">{sp.done}/{sp.total}</span>
              </button>
              <div className="mx-2 mb-1 h-0.5 overflow-hidden rounded bg-white/10">
                <div className="h-full bg-[#D4FF3F] transition-all duration-700" style={{ width: `${sp.percentage}%` }} />
              </div>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    {items.map((it) => {
                      const active = activeItem?.id === it.id;
                      const isDone = state.completed.includes(it.id);
                      const lock = lockOf(it);
                      const marked = state.bookmarks.includes(it.id);
                      const Icon = it.kind === 'exam' ? ClipboardCheck : it.kind === 'project' ? Rocket : it.kind === 'glossary' ? Library : BookOpen;
                      return (
                        <li key={it.id}>
                          <button
                            type="button"
                            onClick={() => go(it)}
                            aria-current={active ? 'page' : undefined}
                            className={`group relative flex w-full cursor-pointer items-start gap-2.5 rounded-lg px-2.5 py-2.5 text-left text-[13px] transition-colors ${
                              active ? 'bg-[#F4F1EA] text-[#0B0D0E]' : 'text-[#C7C3B8] hover:bg-white/[0.07]'
                            }`}
                          >
                            <span className="mt-0.5 shrink-0">
                              {isDone ? (
                                <CheckCircle2 className={`h-4 w-4 ${active ? 'text-emerald-600' : 'text-[#D4FF3F]'}`} />
                              ) : lock ? (
                                <Lock className="h-4 w-4 opacity-60" />
                              ) : (
                                <Icon className="h-4 w-4 opacity-70" />
                              )}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block leading-snug">{it.title.replace(/^Sesi \d+:\s*/, '')}</span>
                              <span className={`mt-0.5 block text-[11px] ${active ? 'text-[#57544E]' : 'text-[#7A7870]'}`}>{lock ? 'Terkunci' : it.meta}</span>
                            </span>
                            {marked && <Bookmark className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-current text-[#FFB347]" />}
                          </button>
                        </li>
                      );
                    })}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-3">
        <button
          type="button"
          onClick={() => go('certificate')}
          className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition-colors ${
            resolved === 'certificate' ? 'bg-[#F4F1EA] text-[#0B0D0E]' : courseDone ? 'bg-[#D4FF3F] font-semibold text-[#0B0D0E]' : 'bg-white/[0.07] text-[#C7C3B8] hover:bg-white/15'
          }`}
        >
          <Award className="h-5 w-5" />
          <span className="flex-1">
            Sertifikat
            <span className="block text-[11px] font-normal opacity-70">{courseDone ? 'Siap diterbitkan' : 'Selesaikan semua item'}</span>
          </span>
          {!courseDone && <Lock className="h-4 w-4 opacity-60" />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#141414]">
      {/* Bilah atas */}
      <header className="fixed left-0 right-0 top-0 z-40 flex h-[52px] items-center gap-3 bg-[#0B0D0E] px-3 text-[#F4F1EA] sm:px-4">
        <button type="button" onClick={() => setMobileOpen(true)} aria-label="Buka silabus" className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-white/10 lg:hidden">
          <Menu className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setSidebarOpen((s) => !s)}
          aria-label={sidebarOpen ? 'Sembunyikan silabus' : 'Tampilkan silabus'}
          title="Silabus ( [ )"
          className="hidden h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-white/10 lg:inline-flex"
        >
          {sidebarOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />}
        </button>
        <button type="button" onClick={() => onNavigate(`/courses/${course.slug}`)} className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-[#C7C3B8] hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Ringkasan kelas</span>
        </button>
        <a href="/" onClick={(e) => { e.preventDefault(); onNavigate('/'); }} className="ml-1 hidden font-serif text-sm uppercase tracking-[0.28em] md:block">Mathesis</a>
        <div className="mx-auto hidden min-w-0 max-w-md flex-1 items-center gap-3 md:flex">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
            <motion.div className="h-full bg-gradient-to-r from-[#D4FF3F] to-[#38BDF8]" animate={{ width: `${prog.percentage}%` }} transition={{ duration: 0.8 }} />
          </div>
          <span className="font-mono text-xs tabular-nums text-[#D4FF3F]">{prog.percentage}%</span>
        </div>
        <div className="ml-auto flex items-center gap-1.5 text-xs">
          <span className="hidden items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 sm:inline-flex" title="Streak hari belajar">
            <Flame className="h-3.5 w-3.5 text-[#FFB347]" /> {lms.streak}
          </span>
          <span className="hidden items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 font-mono tabular-nums sm:inline-flex" title={`Level ${lms.level.level} · ${lms.level.name}`}>
            <Sparkles className="h-3.5 w-3.5 text-[#D4FF3F]" /> {lms.xp} XP
          </span>
          <button type="button" onClick={onOpenPalette} aria-label="Cari (Ctrl+K)" className="hidden cursor-pointer items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[#C7C3B8] hover:bg-white/20 md:inline-flex">
            <Command className="h-3.5 w-3.5" /> K
          </button>
          <button
            type="button"
            onClick={() => setFocus((f) => !f)}
            aria-pressed={focus}
            title="Mode fokus ( F )"
            className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full ${focus ? 'bg-[#D4FF3F] text-[#0B0D0E]' : 'hover:bg-white/10'}`}
          >
            <Focus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => activeItem && onOpenTutor({ courseTitle: course.title, lessonTitle: activeItem.title, lessonSummary: lessons.find((l) => l.id === activeItem.id)?.summary ?? '' })}
            aria-label="Tanya asisten belajar"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-white/10"
          >
            <BrainCircuit className="h-4 w-4" />
          </button>
          <div className="relative">
            <button type="button" onClick={() => setMenuOpen((m) => !m)} aria-haspopup="menu" aria-expanded={menuOpen} aria-label="Pengaturan kelas" className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-white/10">
              {state.demoUnlock ? <Unlock className="h-4 w-4 text-[#D4FF3F]" /> : <Lock className="h-4 w-4" />}
            </button>
            {menuOpen && (
              <div role="menu" className="absolute right-0 top-10 w-72 rounded-2xl border border-white/10 bg-[#161B1E] p-4 text-[#E6E3DA] shadow-2xl">
                <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed">
                  <input type="checkbox" checked={state.demoUnlock} onChange={(e) => lms.setDemoUnlock(e.target.checked)} className="mt-0.5 accent-[#D4FF3F]" />
                  <span>
                    <strong className="block text-sm">Buka semua item (mode demo)</strong>
                    Lewati penguncian tes, ujian akhir, dan proyek untuk mencoba seluruh fitur.
                  </span>
                </label>
                <p className="mt-3 border-t border-white/10 pt-3 text-[11px] text-[#9E9B92]">
                  Pintasan: <kbd className="rounded bg-white/10 px-1">←</kbd> <kbd className="rounded bg-white/10 px-1">→</kbd> navigasi · <kbd className="rounded bg-white/10 px-1">[</kbd> silabus · <kbd className="rounded bg-white/10 px-1">F</kbd> fokus
                </p>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex pt-[52px]">
        {/* Sidebar desktop */}
        <AnimatePresence initial={false}>
          {sidebarVisible && (
            <motion.aside
              key="sb"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 340, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="sticky top-[52px] hidden h-[calc(100vh-52px)] shrink-0 overflow-hidden bg-[#10151A] text-[#F4F1EA] lg:block"
            >
              <div className="h-full w-[340px]">{SidebarBody}</div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Sidebar mobile */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div className="fixed inset-0 z-50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="absolute inset-0 bg-black/70" onClick={() => setMobileOpen(false)} />
              <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-y-0 left-0 w-[86%] max-w-sm bg-[#10151A] text-[#F4F1EA]">
                <button type="button" onClick={() => setMobileOpen(false)} aria-label="Tutup silabus" className="absolute right-3 top-3 z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10">
                  <X className="h-4 w-4" />
                </button>
                {SidebarBody}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Konten */}
        <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12 lg:py-12" id="classroom-main">
          <AnimatePresence mode="wait">
            <motion.div key={activeItem?.id ?? 'cert'} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }}>
              {resolved === 'certificate' && (
                <CertificateView course={course} onBack={() => { const n = findNextItem(course, state.completed, state.demoUnlock); if (n) go(n); }} onToast={push} />
              )}
              {activeItem?.kind === 'lesson' && (() => {
                const lesson = lessons.find((l) => l.id === activeItem.id)!;
                const lessonIndex = flat.filter((i) => i.kind === 'lesson').findIndex((i) => i.id === lesson.id);
                return (
                  <LessonView
                    course={course}
                    lesson={lesson}
                    moduleTitle={lessonModuleTitle(lesson.id)}
                    position={{ index: lessonIndex, total: lessons.length }}
                    prev={prevItem}
                    next={nextItem}
                    nextLocked={nextItem ? lockOf(nextItem) : null}
                    focus={focus}
                    onGo={go}
                    onToast={push}
                    onOpenTutor={() => onOpenTutor({ courseTitle: course.title, lessonTitle: lesson.title, lessonSummary: lesson.summary })}
                  />
                );
              })()}
              {activeItem?.kind === 'exam' && (() => {
                const exam = (course.exams ?? []).find((e) => e.id === activeItem.id)!;
                return (
                  <ExamRunner
                    course={course}
                    exam={exam}
                    lockReason={lockOf(activeItem)}
                    onBackToSyllabus={() => { const first = flat.find((i) => i.kind === 'lesson' && !state.completed.includes(i.id)) ?? flat[0]; go(first); }}
                    onNextAfterPass={() => (nextItem ? go(nextItem) : go('certificate'))}
                    onToast={push}
                  />
                );
              })()}
              {activeItem?.kind === 'project' && course.project && (
                <ProjectView course={course} lockReason={lockOf(activeItem)} onToast={push} onBack={() => { const n = findNextItem(course, state.completed, state.demoUnlock); if (n) go(n); }} />
              )}
              {activeItem?.kind === 'glossary' && <GlossaryView course={course} />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <ToastStack toasts={toasts} />
    </div>
  );
}
