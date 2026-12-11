import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  Clock,
  Flag,
  Lock,
  RotateCcw,
  Trophy,
  X,
} from 'lucide-react';
import type { Course, CourseExam } from '../types/lms';
import { useLms } from '../store/lms';
import { bestAttempt, scoreExam, shuffleSeeded } from '../utils/lmsLogic';
import { Confetti, Kinetic, ProgressRing } from '../components/fx';
import { formatDate } from './shared';

interface ExamRunnerProps {
  course: Course;
  exam: CourseExam;
  lockReason: string | null;
  onBackToSyllabus: () => void;
  onNextAfterPass: () => void;
  onToast: (text: string, tone?: 'good' | 'info') => void;
}

type Phase = 'intro' | 'running' | 'result';

const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

export function ExamRunner({ course, exam, lockReason, onBackToSyllabus, onNextAfterPass, onToast }: ExamRunnerProps) {
  const lms = useLms();
  const attempts = lms.state.examAttempts[exam.id] ?? [];
  const best = bestAttempt(attempts);
  const [phase, setPhase] = useState<Phase>('intro');
  const [order, setOrder] = useState(exam.questions);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flags, setFlags] = useState<Set<string>>(new Set());
  const [cur, setCur] = useState(0);
  const [startAt, setStartAt] = useState(0);
  const [left, setLeft] = useState(exam.durationMinutes * 60);
  const [confirm, setConfirm] = useState(false);
  const [result, setResult] = useState<{ score: number; correct: number; total: number; passed: boolean; used: number } | null>(null);
  const [reviewWrongOnly, setReviewWrongOnly] = useState(false);
  const submittedRef = useRef(false);

  // reset ketika pindah ujian
  useEffect(() => {
    setPhase('intro');
    setAnswers({});
    setFlags(new Set());
    setCur(0);
    setResult(null);
    setConfirm(false);
    submittedRef.current = false;
    setLeft(exam.durationMinutes * 60);
  }, [exam.id, exam.durationMinutes]);

  const submit = (auto = false) => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const { score, correct, total } = scoreExam(exam.questions, answers);
    const used = Math.min(exam.durationMinutes * 60, Math.round((Date.now() - startAt) / 1000));
    const passed = score >= exam.passingScore;
    lms.recordExam(exam.id, {
      score,
      correct,
      total,
      passed,
      at: new Date().toISOString(),
      durationSec: used,
      answers,
    });
    setResult({ score, correct, total, passed, used });
    setConfirm(false);
    setPhase('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    onToast(
      auto ? 'Waktu habis — jawaban dikumpulkan otomatis' : passed ? `Lulus KKM · +${exam.stage === 'ujian-akhir' ? 150 : 100} XP` : 'Belum memenuhi KKM — coba lagi',
      passed ? 'good' : 'info'
    );
  };

  // Hitung mundur
  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => {
      const remain = exam.durationMinutes * 60 - Math.floor((Date.now() - startAt) / 1000);
      if (remain <= 0) {
        setLeft(0);
        window.clearInterval(id);
        submit(true);
      } else setLeft(remain);
    }, 500);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, startAt]);

  const start = () => {
    const seeded = shuffleSeeded(exam.questions, attempts.length * 7919 + exam.questions.length * 31 + 5);
    setOrder(seeded);
    setAnswers({});
    setFlags(new Set());
    setCur(0);
    submittedRef.current = false;
    setStartAt(Date.now());
    setLeft(exam.durationMinutes * 60);
    setPhase('running');
    window.scrollTo({ top: 0 });
  };

  const q = order[cur];
  const answeredCount = Object.keys(answers).length;
  const stageLabel = exam.stage === 'tes-1' ? 'Tes 1' : exam.stage === 'tes-2' ? 'Tes 2' : 'Ujian Akhir';
  const lowTime = left <= 60;

  /* ───────── Terkunci ───────── */
  if (lockReason && phase === 'intro') {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-black/10 bg-white p-10 text-center">
        <motion.div
          initial={{ scale: 0.6, rotate: -12, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#141414] text-[#D4FF3F]"
        >
          <Lock className="h-8 w-8" />
        </motion.div>
        <h2 className="mt-6 font-serif text-3xl text-[#141414]">{exam.title}</h2>
        <p className="mt-3 text-[#57544E]">{lockReason}</p>
        <button
          type="button"
          onClick={onBackToSyllabus}
          className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#141414] px-6 py-3 text-sm font-semibold text-[#F4F1EA]"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke materi
        </button>
      </div>
    );
  }

  /* ───────── Intro ───────── */
  if (phase === 'intro') {
    return (
      <div className="mx-auto max-w-3xl">
        <div className="relative overflow-hidden rounded-3xl bg-[#0B0D0E] p-8 text-[#F4F1EA] sm:p-12 grain">
          <div className="bg-grid absolute inset-0 opacity-50" aria-hidden="true" />
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#D4FF3F]/25 blur-3xl" aria-hidden="true" />
          <div className="relative z-10">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#D4FF3F]">{stageLabel} · {course.title}</p>
            <Kinetic immediate as="h1" text={exam.title.replace(/^[^—]*—\s*/, '')} className="mt-4 font-serif text-4xl leading-[1.05] sm:text-6xl" />
            <p className="mt-4 max-w-xl text-[#C7C3B8]">{exam.subtitle}</p>

            <dl className="mt-8 grid grid-cols-3 gap-3 text-center">
              {[
                { k: 'Soal', v: exam.questions.length },
                { k: 'Menit', v: exam.durationMinutes },
                { k: 'KKM', v: `${exam.passingScore}%` },
              ].map((s) => (
                <div key={s.k} className="rounded-2xl border border-white/10 bg-white/5 py-4">
                  <dd className="font-serif text-3xl tabular-nums">{s.v}</dd>
                  <dt className="mt-0.5 text-[10px] uppercase tracking-widest text-[#9E9B92]">{s.k}</dt>
                </div>
              ))}
            </dl>

            <ul className="mt-6 space-y-2 text-sm text-[#C7C3B8]">
              <li className="flex gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4FF3F]" /> Timer berjalan setelah kamu menekan mulai; jawaban dikumpulkan otomatis saat waktu habis.</li>
              <li className="flex gap-2"><Flag className="mt-0.5 h-4 w-4 shrink-0 text-[#D4FF3F]" /> Tandai soal yang ragu, lalu kembali lewat navigator soal.</li>
              <li className="flex gap-2"><RotateCcw className="mt-0.5 h-4 w-4 shrink-0 text-[#D4FF3F]" /> Urutan soal diacak setiap percobaan. Boleh mengulang kapan saja.</li>
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={start}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D4FF3F] px-7 py-3.5 text-sm font-semibold text-[#0B0D0E] transition-transform hover:scale-[1.04] active:scale-95"
              >
                {attempts.length ? 'Ulangi ujian' : 'Mulai ujian'} <ArrowRight className="h-4 w-4" />
              </button>
              {best && (
                <span className="text-sm text-[#C7C3B8]">
                  Nilai terbaik: <strong className={best.passed ? 'text-[#D4FF3F]' : 'text-[#FFB347]'}>{best.score}%</strong> · {attempts.length}× percobaan
                </span>
              )}
            </div>
          </div>
        </div>

        {attempts.length > 0 && (
          <div className="mt-6 rounded-2xl border border-black/10 bg-white p-5">
            <h3 className="font-serif text-xl text-[#141414]">Riwayat percobaan</h3>
            <ul className="mt-3 divide-y divide-black/10 text-sm">
              {[...attempts].reverse().map((a, i) => (
                <li key={a.at} className="flex items-center justify-between py-2.5">
                  <span className="text-[#57544E]">#{attempts.length - i} · {formatDate(a.at)} · {mmss(a.durationSec)}</span>
                  <span className={`font-mono tabular-nums ${a.passed ? 'text-emerald-700' : 'text-red-600'}`}>
                    {a.score}% ({a.correct}/{a.total}) {a.passed ? '✓' : '✗'}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  /* ───────── Berjalan ───────── */
  if (phase === 'running' && q) {
    const isFlag = flags.has(q.id);
    return (
      <div className="mx-auto max-w-4xl">
        <div className="sticky top-[52px] z-20 -mx-2 mb-6 flex items-center justify-between gap-4 rounded-2xl bg-[#0B0D0E] px-5 py-3 text-[#F4F1EA] shadow-xl">
          <div className="min-w-0">
            <p className="truncate text-[11px] uppercase tracking-widest text-[#9E9B92]">{stageLabel}</p>
            <p className="font-mono text-xs tabular-nums">{answeredCount}/{order.length} terjawab</p>
          </div>
          <div className={`flex items-center gap-2 font-mono text-2xl tabular-nums ${lowTime ? 'animate-pulse text-[#FF6B6B]' : 'text-[#D4FF3F]'}`}>
            <Clock className="h-5 w-5" /> {mmss(left)}
          </div>
          <button
            type="button"
            onClick={() => setConfirm(true)}
            className="cursor-pointer rounded-full bg-[#D4FF3F] px-5 py-2 text-xs font-semibold text-[#0B0D0E]"
          >
            Kumpulkan
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-[1fr_200px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={q.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.22 }}
              className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8"
            >
              <div className="flex items-center justify-between text-xs text-[#6B6963]">
                <span className="font-mono">Soal {cur + 1} dari {order.length}</span>
                <button
                  type="button"
                  onClick={() =>
                    setFlags((f) => {
                      const n = new Set(f);
                      if (n.has(q.id)) n.delete(q.id);
                      else n.add(q.id);
                      return n;
                    })
                  }
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 ${isFlag ? 'border-amber-500 bg-amber-50 text-amber-800' : 'border-black/15 hover:bg-[#EAE6DC]'}`}
                >
                  <Flag className="h-3.5 w-3.5" /> {isFlag ? 'Ditandai ragu' : 'Tandai ragu'}
                </button>
              </div>
              <h2 className="mt-4 font-serif text-xl leading-snug text-[#141414] sm:text-2xl">{q.prompt}</h2>
              <div className="mt-6 grid gap-3" role="radiogroup" aria-label="Pilihan jawaban">
                {q.options.map((opt, i) => {
                  const sel = answers[q.id] === i;
                  return (
                    <button
                      key={opt}
                      type="button"
                      role="radio"
                      aria-checked={sel}
                      onClick={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
                      className={`flex w-full cursor-pointer items-start gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-all ${
                        sel ? 'border-[#141414] bg-[#141414] text-[#F4F1EA] shadow-lg' : 'border-black/15 hover:border-black/50 hover:bg-[#F4F1EA]'
                      }`}
                    >
                      <span className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold ${sel ? 'border-[#D4FF3F] bg-[#D4FF3F] text-[#0B0D0E]' : 'border-current/30'}`}>
                        {'ABCDE'[i]}
                      </span>
                      <span className="leading-snug">{opt}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-8 flex items-center justify-between">
                <button
                  type="button"
                  disabled={cur === 0}
                  onClick={() => setCur((c) => Math.max(0, c - 1))}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-black/20 px-4 py-2 text-xs font-semibold disabled:opacity-30"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Sebelumnya
                </button>
                {cur < order.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCur((c) => c + 1)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#141414] px-5 py-2 text-xs font-semibold text-[#F4F1EA]"
                  >
                    Berikutnya <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirm(true)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D4FF3F] px-5 py-2 text-xs font-semibold text-[#0B0D0E]"
                  >
                    Selesai & kumpulkan <Check className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigator */}
          <aside className="rounded-3xl border border-black/10 bg-white p-4 md:sticky md:top-40 md:self-start">
            <p className="text-[10px] uppercase tracking-widest text-[#6B6963]">Navigator soal</p>
            <div className="mt-3 grid grid-cols-5 gap-1.5 md:grid-cols-4">
              {order.map((qq, i) => {
                const a = answers[qq.id] !== undefined;
                const f = flags.has(qq.id);
                return (
                  <button
                    key={qq.id}
                    type="button"
                    onClick={() => setCur(i)}
                    aria-label={`Soal ${i + 1}${a ? ' terjawab' : ''}${f ? ' ditandai' : ''}`}
                    className={`relative aspect-square cursor-pointer rounded-lg text-xs font-semibold transition-colors ${
                      i === cur ? 'bg-[#141414] text-[#D4FF3F]' : a ? 'bg-[#D4FF3F]/70 text-[#0B0D0E]' : 'bg-[#EAE6DC] text-[#3C3A35] hover:bg-[#DDD8CB]'
                    }`}
                  >
                    {i + 1}
                    {f && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-amber-500 ring-2 ring-white" />}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-[#6B6963]">Hijau = terjawab · titik oranye = ditandai ragu</p>
          </aside>
        </div>

        {/* Konfirmasi */}
        <AnimatePresence>
          {confirm && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[85] flex items-center justify-center bg-black/70 p-4">
              <motion.div initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95 }} role="alertdialog" aria-modal="true" aria-label="Konfirmasi pengumpulan" className="w-full max-w-md rounded-3xl bg-[#F4F1EA] p-7 text-[#141414]">
                <AlertTriangle className="h-7 w-7 text-amber-600" />
                <h3 className="mt-3 font-serif text-2xl">Kumpulkan jawaban?</h3>
                <p className="mt-2 text-sm text-[#57544E]">
                  {answeredCount < order.length ? `Masih ada ${order.length - answeredCount} soal belum dijawab. ` : 'Semua soal sudah dijawab. '}
                  {flags.size > 0 ? `${flags.size} soal masih ditandai ragu. ` : ''}Setelah dikumpulkan, jawaban tidak dapat diubah.
                </p>
                <div className="mt-6 flex justify-end gap-2">
                  <button type="button" onClick={() => setConfirm(false)} className="cursor-pointer rounded-full border border-black/20 px-5 py-2.5 text-xs font-semibold">Lanjut mengerjakan</button>
                  <button type="button" onClick={() => submit()} className="cursor-pointer rounded-full bg-[#141414] px-5 py-2.5 text-xs font-semibold text-[#F4F1EA]">Ya, kumpulkan</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  /* ───────── Hasil ───────── */
  if (phase === 'result' && result) {
    const list = reviewWrongOnly ? order.filter((qq) => answers[qq.id] !== qq.correctIndex) : order;
    return (
      <div className="mx-auto max-w-3xl">
        {result.passed && <Confetti />}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className={`relative overflow-hidden rounded-3xl p-8 text-center sm:p-12 grain ${result.passed ? 'bg-[#0B0D0E] text-[#F4F1EA]' : 'bg-[#1A1210] text-[#F4F1EA]'}`}
        >
          <div className={`absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl ${result.passed ? 'bg-[#D4FF3F]/30' : 'bg-[#FF6B6B]/25'}`} aria-hidden="true" />
          <div className="relative z-10">
            <ProgressRing value={result.score} size={180} stroke={12} barClass={result.passed ? 'stroke-[#D4FF3F]' : 'stroke-[#FF8A5B]'}>
              <div>
                <div className="font-serif text-5xl tabular-nums">{result.score}</div>
                <div className="text-[10px] uppercase tracking-widest text-[#9E9B92]">dari 100</div>
              </div>
            </ProgressRing>
            <h2 className="mt-6 font-serif text-3xl sm:text-4xl">
              {result.passed ? (
                <span className="inline-flex items-center gap-3"><Trophy className="h-8 w-8 text-[#D4FF3F]" /> Lulus KKM!</span>
              ) : (
                'Belum memenuhi KKM'
              )}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-[#C7C3B8]">
              {result.correct} dari {result.total} soal benar · KKM {exam.passingScore}% · waktu {mmss(result.used)}.
              {!result.passed && ' Tinjau pembahasan di bawah, ulangi materi terkait, lalu coba lagi.'}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              {result.passed ? (
                <button type="button" onClick={onNextAfterPass} className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D4FF3F] px-6 py-3 text-sm font-semibold text-[#0B0D0E]">
                  Lanjutkan belajar <ArrowRight className="h-4 w-4" />
                </button>
              ) : null}
              <button type="button" onClick={() => setPhase('intro')} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold hover:bg-white/10">
                <RotateCcw className="h-4 w-4" /> {result.passed ? 'Perbaiki nilai' : 'Ulangi ujian'}
              </button>
              <button type="button" onClick={onBackToSyllabus} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold hover:bg-white/10">
                Kembali ke materi
              </button>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-serif text-2xl text-[#141414]"><Award className="h-5 w-5" /> Pembahasan</h3>
          <label className="flex cursor-pointer items-center gap-2 text-xs text-[#57544E]">
            <input type="checkbox" checked={reviewWrongOnly} onChange={(e) => setReviewWrongOnly(e.target.checked)} className="accent-[#141414]" />
            Hanya yang salah
          </label>
        </div>
        <div className="mt-4 space-y-4">
          {list.length === 0 && <p className="rounded-xl bg-white p-6 text-center text-sm text-[#57544E]">Tidak ada jawaban yang salah. Luar biasa!</p>}
          {list.map((qq) => {
            const idx = order.indexOf(qq);
            const picked = answers[qq.id];
            const ok = picked === qq.correctIndex;
            return (
              <div key={qq.id} className="rounded-2xl border border-black/10 bg-white p-5">
                <div className="flex items-center gap-2 text-xs">
                  <span className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-white ${ok ? 'bg-emerald-600' : 'bg-red-600'}`}>
                    {ok ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                  </span>
                  <span className="font-mono text-[#6B6963]">Soal {idx + 1}</span>
                </div>
                <p className="mt-2 font-serif text-lg text-[#141414]">{qq.prompt}</p>
                <p className="mt-3 text-sm"><span className="text-[#6B6963]">Jawabanmu: </span><span className={ok ? 'text-emerald-700' : 'text-red-600'}>{picked !== undefined ? qq.options[picked] : '— tidak dijawab'}</span></p>
                {!ok && <p className="mt-1 text-sm"><span className="text-[#6B6963]">Jawaban benar: </span><span className="text-emerald-700">{qq.options[qq.correctIndex]}</span></p>}
                <p className="mt-3 rounded-xl bg-[#EAE6DC] p-3 text-sm leading-relaxed text-[#2E2D2A]">{qq.explanation}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
  return null;
}
