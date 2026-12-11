import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, BrainCircuit, CornerDownRight, Loader2, Sparkles, X } from 'lucide-react';
import type { TutorStructuredResponse } from '../types/lms';
import { localTutorAnswer } from '../utils/localTutor';
import { Typewriter } from './fx';

interface TutorDrawerProps {
  open: boolean;
  onClose: () => void;
  context?: {
    courseTitle: string;
    lessonTitle: string;
    lessonSummary: string;
  } | null;
}

interface Turn {
  id: number;
  question: string;
  answer: TutorStructuredResponse;
  source: 'ai' | 'local';
}

const STARTERS = [
  'Mengapa pencarian biner hanya butuh O(log n) langkah?',
  'Jelaskan hubungan gaya, massa, dan percepatan pada hukum Newton II.',
  'Bagaimana cara menghitung jumlah mol dari massa zat?',
  'Apa arti turunan sebagai laju perubahan sesaat?',
];

export function TutorDrawer({ open, onClose, context }: TutorDrawerProps) {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const idRef = useRef(0);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const t = window.setTimeout(() => inputRef.current?.focus(), 350);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(t);
    };
  }, [open, onClose]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [turns.length, loading]);

  const ask = async (text: string) => {
    const q = text.trim();
    if (q.length < 3 || loading) return;
    setQuestion('');
    setLoading(true);
    let answer: TutorStructuredResponse;
    let source: Turn['source'] = 'ai';
    try {
      const res = await fetch('/api/tutor/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          courseTitle: context?.courseTitle,
          lessonTitle: context?.lessonTitle,
          lessonSummary: context?.lessonSummary,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.answer) throw new Error(data?.error ?? 'gagal');
      answer = data.answer as TutorStructuredResponse;
    } catch {
      answer = localTutorAnswer(q, context?.lessonTitle);
      source = 'local';
    }
    setTurns((t) => [...t, { id: ++idRef.current, question: q, answer, source }]);
    setLoading(false);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    void ask(question);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[95] flex justify-end" role="dialog" aria-modal="true" aria-label="Asisten Belajar Mathesis">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-black/70 backdrop-blur-sm" />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-white/10 bg-[#0E1316] text-[#F4F1EA] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#D4FF3F] text-[#0B0D0E]">
                  <BrainCircuit className="h-5 w-5" />
                  <span className="absolute -right-0.5 -top-0.5 h-3 w-3 animate-pulse rounded-full bg-emerald-400 ring-2 ring-[#0E1316]" />
                </span>
                <div>
                  <h2 className="font-serif text-xl">Asisten Belajar</h2>
                  <p className="max-w-[260px] truncate text-xs text-[#9E9B92]">
                    {context ? `${context.courseTitle} · ${context.lessonTitle.replace(/^Sesi \d+:\s*/, '')}` : 'Tanya apa saja seputar materi'}
                  </p>
                </div>
              </div>
              <button type="button" onClick={onClose} aria-label="Tutup Asisten Belajar" className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 hover:bg-white/10">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="thin-scroll flex-1 space-y-6 overflow-y-auto p-6">
              {turns.length === 0 && (
                <div>
                  <p className="font-serif text-3xl leading-tight">
                    Mau paham{' '}
                    <span className="text-[#D4FF3F]">
                      <Typewriter phrases={['kompleksitas?', 'hukum Newton?', 'stoikiometri?', 'turunan?']} />
                    </span>
                  </p>
                  <p className="mt-3 text-sm text-[#9E9B92]">Pilih contoh pertanyaan atau tulis sendiri.</p>
                  <div className="mt-5 grid gap-2.5">
                    {STARTERS.map((s) => (
                      <button key={s} type="button" onClick={() => ask(s)} className="group flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-left text-sm transition-colors hover:border-[#D4FF3F]/60 hover:bg-white/[0.08]">
                        <CornerDownRight className="mt-0.5 h-4 w-4 shrink-0 text-[#D4FF3F]" />
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {turns.map((t) => (
                <motion.div key={t.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                  <div className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-tr-sm bg-[#D4FF3F] px-4 py-2.5 text-sm font-medium text-[#0B0D0E]">{t.question}</div>
                  <div className="rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.05] p-5">
                    <div className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#9E9B92]">
                      <Sparkles className="h-3.5 w-3.5 text-[#D4FF3F]" />
                      {t.source === 'ai' ? 'Dijawab AI' : 'Mode luring · disusun dari materi kelas'}
                    </div>
                    <p className="font-serif text-lg leading-snug">{t.answer.summary}</p>
                    <ol className="mt-4 space-y-2.5">
                      {t.answer.derivationSteps.map((s, i) => (
                        <li key={i} className="flex gap-3 text-sm leading-relaxed text-[#D9D5CA]">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-[10px] text-[#D4FF3F]">{i + 1}</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ol>
                    <div className="mt-4 rounded-xl bg-black/40 p-3 font-mono text-sm text-[#D4FF3F]">{t.answer.keyTakeaway}</div>
                    {t.answer.followUpPrompts.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {t.answer.followUpPrompts.map((f) => (
                          <button key={f} type="button" onClick={() => ask(f)} className="cursor-pointer rounded-full border border-white/20 px-3 py-1.5 text-left text-xs text-[#C7C3B8] hover:border-[#D4FF3F] hover:text-white">
                            {f}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {loading && (
                <div className="flex items-center gap-3 text-sm text-[#9E9B92]">
                  <Loader2 className="h-4 w-4 animate-spin text-[#D4FF3F]" /> Menyusun penjelasan…
                </div>
              )}
              <div ref={endRef} />
            </div>

            <form onSubmit={submit} className="flex items-center gap-2 border-t border-white/10 p-4">
              <input
                ref={inputRef}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Tulis pertanyaanmu…"
                aria-label="Pertanyaan untuk Asisten Belajar"
                className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm outline-none placeholder:text-[#6F6D66] focus:border-[#D4FF3F]"
              />
              <button type="submit" disabled={loading || question.trim().length < 3} aria-label="Kirim" className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#D4FF3F] text-[#0B0D0E] disabled:opacity-40">
                <ArrowRight className="h-5 w-5" />
              </button>
            </form>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
