import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, RotateCcw, X } from 'lucide-react';
import type { CodeSample, QuizQuestion } from '../types/lms';
import { useLms } from '../store/lms';

/* ───────────────────────── Kuis pilihan ganda ───────────────────────── */

export function QuizBlock({
  question,
  index,
  total,
  dark = false,
}: {
  question: QuizQuestion;
  index?: number;
  total?: number;
  dark?: boolean;
}) {
  const { state, answer, clearAnswers } = useLms();
  const picked = state.answers[question.id];
  const answered = picked !== undefined;
  const right = answered && picked === question.correctIndex;
  const letters = ['A', 'B', 'C', 'D', 'E'];

  return (
    <div
      className={`rounded-2xl border p-5 sm:p-6 ${
        dark ? 'border-white/10 bg-white/[0.04]' : 'border-black/10 bg-white'
      }`}
    >
      {index !== undefined && (
        <div className={`mb-2 font-mono text-[11px] ${dark ? 'text-[#9E9B92]' : 'text-[#6B6963]'}`}>
          Latihan {index + 1}
          {total ? ` / ${total}` : ''}
        </div>
      )}
      <h4 className="font-serif text-lg leading-snug sm:text-xl">{question.prompt}</h4>

      <div className="mt-4 grid gap-2.5" role="radiogroup" aria-label={question.prompt}>
        {question.options.map((opt, i) => {
          const isPicked = picked === i;
          const isCorrect = i === question.correctIndex;
          let cls = dark
            ? 'border-white/15 hover:border-white/40 hover:bg-white/5'
            : 'border-black/12 hover:border-black/40 hover:bg-[#F4F1EA]';
          if (answered) {
            if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
            else if (isPicked) cls = 'border-red-500 bg-red-50 text-red-900';
            else cls = dark ? 'border-white/10 opacity-50' : 'border-black/10 opacity-55';
          }
          return (
            <motion.button
              key={opt}
              type="button"
              role="radio"
              aria-checked={isPicked}
              disabled={answered}
              whileTap={answered ? undefined : { scale: 0.985 }}
              onClick={() => answer(question.id, i)}
              className={`flex w-full cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors disabled:cursor-default ${cls}`}
            >
              <span
                className={`mt-px inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold ${
                  answered && isCorrect
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : answered && isPicked
                    ? 'border-red-600 bg-red-600 text-white'
                    : 'border-current/30'
                }`}
              >
                {answered && isCorrect ? <Check className="h-3.5 w-3.5" /> : answered && isPicked ? <X className="h-3.5 w-3.5" /> : letters[i]}
              </span>
              <span className="leading-snug">{opt}</span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence initial={false}>
        {answered && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div
              className={`mt-4 rounded-xl p-4 text-sm leading-relaxed ${
                right ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-amber-900'
              }`}
            >
              <strong>{right ? 'Tepat! ' : 'Belum tepat. '}</strong>
              {question.explanation}
              {!right && (
                <button
                  type="button"
                  onClick={() => clearAnswers([question.id])}
                  className="mt-3 flex cursor-pointer items-center gap-1.5 text-xs font-semibold underline-offset-2 hover:underline"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Coba lagi
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ───────────────────────── Blok kode ───────────────────────── */

const KEYWORDS: Record<string, string[]> = {
  python: ['def', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not', 'and', 'or', 'import', 'from', 'class', 'True', 'False', 'None', 'with', 'as', 'lambda', 'yield', 'break', 'continue', 'pass', 'try', 'except', 'raise'],
  js: ['const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'of', 'in', 'new', 'class', 'import', 'from', 'export', 'async', 'await', 'true', 'false', 'null', 'undefined', 'throw', 'try', 'catch'],
  sql: ['SELECT', 'FROM', 'WHERE', 'JOIN', 'LEFT', 'RIGHT', 'INNER', 'OUTER', 'ON', 'GROUP', 'BY', 'ORDER', 'HAVING', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE', 'TABLE', 'INDEX', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'AND', 'OR', 'NOT', 'NULL', 'AS', 'COUNT', 'SUM', 'AVG', 'LIMIT', 'DESC', 'ASC', 'BEGIN', 'COMMIT', 'ROLLBACK', 'UNIQUE', 'DISTINCT', 'EXPLAIN', 'IN', 'LIKE', 'DROP', 'ALTER', 'ADD'],
  http: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HTTP/1.1', 'HTTP/2'],
};

function highlight(code: string, lang: string): ReactNode[] {
  const key = lang === 'javascript' || lang === 'ts' ? 'js' : lang;
  const kws = new Set((KEYWORDS[key] ?? []).flatMap((k) => (key === 'sql' ? [k, k.toLowerCase()] : [k])));
  const re = /(#.*|--.*|\/\/.*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_/.]*)/g;
  return code.split('\n').map((line, li) => {
    const out: ReactNode[] = [];
    let last = 0;
    let m: RegExpExecArray | null;
    re.lastIndex = 0;
    while ((m = re.exec(line))) {
      if (m.index > last) out.push(line.slice(last, m.index));
      if (m[1]) out.push(<span key={m.index} className="text-[#6B7C85] italic">{m[1]}</span>);
      else if (m[2]) out.push(<span key={m.index} className="text-[#F6C177]">{m[2]}</span>);
      else if (m[3]) out.push(<span key={m.index} className="text-[#7DD3FC]">{m[3]}</span>);
      else if (m[4] && kws.has(m[4])) out.push(<span key={m.index} className="text-[#D4FF3F]">{m[4]}</span>);
      else if (m[4] && /^[A-Z][A-Za-z0-9]+$/.test(m[4]) && key !== 'sql') out.push(<span key={m.index} className="text-[#C4A7FF]">{m[4]}</span>);
      else out.push(m[0]);
      last = m.index + m[0].length;
    }
    if (last < line.length) out.push(line.slice(last));
    return (
      <div key={li} className="flex">
        <span className="mr-4 w-6 shrink-0 select-none text-right text-[#4C5A62]">{li + 1}</span>
        <span className="whitespace-pre">{out.length ? out : ' '}</span>
      </div>
    );
  });
}

export function CodeBlock({ sample }: { sample: CodeSample }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(sample.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard tidak tersedia */
    }
  };
  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-black/10 bg-[#0B1013] text-[#E6E3DA] shadow-[0_16px_40px_-24px_rgba(0,0,0,0.7)]">
      <figcaption className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <i className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
            <i className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
            <i className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          </span>
          <span className="font-mono text-xs text-[#9E9B92]">{sample.title}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#D4FF3F]">
            {sample.language}
          </span>
          <button
            type="button"
            onClick={copy}
            className="flex cursor-pointer items-center gap-1.5 text-xs text-[#C7C3B8] hover:text-white"
            aria-label="Salin kode"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[#D4FF3F]" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Tersalin' : 'Salin'}
          </button>
        </div>
      </figcaption>
      <pre className="thin-scroll overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
        <code>{highlight(sample.code, sample.language)}</code>
      </pre>
    </figure>
  );
}

/* ───────────────────────── Toast ───────────────────────── */

export interface ToastMsg {
  id: number;
  text: string;
  tone?: 'good' | 'info';
}

export function useToasts() {
  const [toasts, setToasts] = useState<ToastMsg[]>([]);
  const idRef = useRef(0);
  const push = (text: string, tone: ToastMsg['tone'] = 'good') => {
    const id = ++idRef.current;
    setToasts((t) => [...t, { id, text, tone }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  };
  return { toasts, push };
}

export function ToastStack({ toasts }: { toasts: ToastMsg[] }) {
  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[80] flex -translate-x-1/2 flex-col items-center gap-2" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            className={`rounded-full px-5 py-2.5 text-sm font-medium shadow-2xl ${
              t.tone === 'info' ? 'bg-[#F4F1EA] text-[#111]' : 'bg-[#D4FF3F] text-[#0B0D0E]'
            }`}
          >
            {t.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

/* ───────────────────────── Util tampilan ───────────────────────── */

export function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch {
    return iso;
  }
}

export function timeAgo(iso: string): string {
  const diff = Math.max(0, Date.now() - new Date(iso).getTime());
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'baru saja';
  if (m < 60) return `${m} menit lalu`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} jam lalu`;
  return formatDate(iso);
}

export function useKey(handler: (e: KeyboardEvent) => void, deps: unknown[]) {
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      handler(e);
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
