import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, CornerDownLeft, FileText, Home, LayoutDashboard, Library, Search } from 'lucide-react';
import { COURSES } from '../data/mathesisData';

interface Entry {
  id: string;
  label: string;
  hint: string;
  path: string;
  kind: 'Halaman' | 'Kelas' | 'Materi' | 'Istilah';
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
}: {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const entries = useMemo<Entry[]>(() => {
    const pages: Entry[] = [
      { id: 'p-home', label: 'Beranda', hint: 'Halaman utama', path: '/', kind: 'Halaman' },
      { id: 'p-courses', label: 'Katalog Kelas', hint: 'Semua kelas', path: '/courses', kind: 'Halaman' },
      { id: 'p-dash', label: 'Dasbor Belajar', hint: 'Progres, XP, penghargaan', path: '/dashboard', kind: 'Halaman' },
      { id: 'p-about', label: 'Tentang', hint: 'Metode & pengampu', path: '/about', kind: 'Halaman' },
      { id: 'p-gallery', label: 'Ruang Belajar', hint: 'Galeri ruang', path: '/gallery', kind: 'Halaman' },
      { id: 'p-journal', label: 'Panduan', hint: 'Catatan belajar', path: '/journal', kind: 'Halaman' },
    ];
    const courses: Entry[] = COURSES.map((c) => ({ id: c.id, label: c.title, hint: c.subtitle, path: `/courses/${c.slug}`, kind: 'Kelas' }));
    const lessons: Entry[] = COURSES.flatMap((c) =>
      c.modules.flatMap((m) =>
        m.lessons.map((l) => ({
          id: l.id,
          label: l.title.replace(/^Sesi \d+:\s*/, ''),
          hint: c.title,
          path: `/courses/${c.slug}/learn/${l.id}`,
          kind: 'Materi' as const,
        }))
      )
    );
    const terms: Entry[] = COURSES.flatMap((c) =>
      (c.glossary ?? []).map((t, i) => ({
        id: `${c.id}-g${i}`,
        label: t.term,
        hint: t.definition,
        path: `/courses/${c.slug}/learn/gloss-${c.id}`,
        kind: 'Istilah' as const,
      }))
    );
    return [...pages, ...courses, ...lessons, ...terms];
  }, []);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return entries.filter((e) => e.kind !== 'Istilah').slice(0, 9);
    return entries
      .map((e) => {
        const l = e.label.toLowerCase();
        const score = l.startsWith(s) ? 3 : l.includes(s) ? 2 : e.hint.toLowerCase().includes(s) ? 1 : 0;
        return { e, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)
      .map((x) => x.e);
  }, [q, entries]);

  useEffect(() => setSel(0), [q, open]);
  useEffect(() => {
    if (open) {
      setQ('');
      window.setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const choose = (e?: Entry) => {
    if (!e) return;
    onClose();
    onNavigate(e.path);
  };

  const Icon = (k: Entry['kind']) => (k === 'Halaman' ? Home : k === 'Kelas' ? LayoutDashboard : k === 'Materi' ? BookOpen : Library);

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 p-4 pt-[12vh] backdrop-blur-sm" onClick={onClose}>
          <motion.div
            initial={{ y: -20, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Pencarian cepat"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#12171A] text-[#F4F1EA] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4">
              <Search className="h-4 w-4 text-[#9E9B92]" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(results.length - 1, s + 1)); }
                  else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
                  else if (e.key === 'Enter') choose(results[sel]);
                  else if (e.key === 'Escape') onClose();
                }}
                placeholder="Cari kelas, materi, atau istilah…"
                aria-label="Cari"
                className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-[#6F6D66]"
              />
              <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-[#9E9B92]">Esc</kbd>
            </div>
            <ul className="thin-scroll max-h-[50vh] overflow-y-auto p-2" role="listbox">
              {results.length === 0 && <li className="px-4 py-8 text-center text-sm text-[#9E9B92]">Tidak ada hasil untuk “{q}”.</li>}
              {results.map((r, i) => {
                const I = Icon(r.kind);
                return (
                  <li key={r.id} role="option" aria-selected={i === sel}>
                    <button type="button" onMouseEnter={() => setSel(i)} onClick={() => choose(r)} className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left ${i === sel ? 'bg-[#D4FF3F] text-[#0B0D0E]' : 'hover:bg-white/5'}`}>
                      <I className="h-4 w-4 shrink-0 opacity-70" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">{r.label}</span>
                        <span className={`block truncate text-xs ${i === sel ? 'text-[#0B0D0E]/70' : 'text-[#9E9B92]'}`}>{r.hint}</span>
                      </span>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] ${i === sel ? 'bg-black/15' : 'bg-white/10 text-[#9E9B92]'}`}>{r.kind}</span>
                      {i === sel && <CornerDownLeft className="h-3.5 w-3.5" />}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center gap-4 border-t border-white/10 px-4 py-2 text-[11px] text-[#6F6D66]">
              <span className="inline-flex items-center gap-1"><FileText className="h-3 w-3" /> ↑↓ pilih</span>
              <span>↵ buka</span>
              <span className="ml-auto">Ctrl/⌘ + K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
