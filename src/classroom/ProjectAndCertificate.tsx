import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Award, Check, Download, FileText, Layers, Link2, Lock, Printer, Rocket, Shuffle } from 'lucide-react';
import type { Course } from '../types/lms';
import { useLms } from '../store/lms';
import { bestAttempt, isCourseComplete, projectItemId } from '../utils/lmsLogic';
import { Confetti, Kinetic, ProgressRing } from '../components/fx';
import { formatDate } from './shared';

const PASS_PROJECT = 70;

/* ───────────────────────── Proyek akhir ───────────────────────── */

export function ProjectView({
  course,
  lockReason,
  onToast,
  onBack,
}: {
  course: Course;
  lockReason: string | null;
  onToast: (t: string, tone?: 'good' | 'info') => void;
  onBack: () => void;
}) {
  const lms = useLms();
  const project = course.project!;
  const sub = lms.state.projects[course.id];
  const [link, setLink] = useState(sub?.link ?? '');
  const [note, setNote] = useState(sub?.note ?? '');
  const [checked, setChecked] = useState<string[]>(sub?.checked ?? []);
  const [errors, setErrors] = useState<string | null>(null);
  const [party, setParty] = useState(false);

  useEffect(() => {
    setLink(sub?.link ?? '');
    setNote(sub?.note ?? '');
    setChecked(sub?.checked ?? []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.id]);

  const score = project.rubric.filter((r) => checked.includes(r.id)).reduce((a, r) => a + r.points, 0);
  const accepted = !!sub?.submittedAt;

  if (lockReason) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-black/10 bg-white p-10 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#141414] text-[#D4FF3F]">
          <Lock className="h-8 w-8" />
        </div>
        <h2 className="mt-6 font-serif text-3xl">{project.title}</h2>
        <p className="mt-3 text-[#57544E]">{lockReason}</p>
        <button type="button" onClick={onBack} className="mt-8 cursor-pointer rounded-full bg-[#141414] px-6 py-3 text-sm font-semibold text-[#F4F1EA]">
          Kembali
        </button>
      </div>
    );
  }

  const toggle = (id: string) => {
    const next = checked.includes(id) ? checked.filter((c) => c !== id) : [...checked, id];
    setChecked(next);
    lms.saveProject(course.id, { checked: next });
  };

  const submit = () => {
    const url = link.trim();
    if (!/^https?:\/\/\S+\.\S+/.test(url)) {
      setErrors('Masukkan tautan proyek yang valid (diawali http:// atau https://, mis. repositori atau dokumen daring).');
      return;
    }
    if (note.trim().length < 20) {
      setErrors('Tulis ringkasan pekerjaanmu minimal 20 karakter.');
      return;
    }
    setErrors(null);
    lms.saveProject(course.id, { link: url, note: note.trim(), checked });
    if (score >= PASS_PROJECT) {
      lms.submitProject(course.id, projectItemId(course), score);
      setParty(true);
      window.setTimeout(() => setParty(false), 5000);
      onToast('Proyek diterima · +150 XP', 'good');
    } else {
      onToast(`Skor ${score} < ${PASS_PROJECT}: lengkapi rubrik lalu kirim ulang`, 'info');
      setErrors(`Skor penilaian ${score}/100. Dibutuhkan minimal ${PASS_PROJECT} agar proyek diterima — lengkapi kriteria yang belum terpenuhi.`);
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      {party && <Confetti />}
      <div className="relative overflow-hidden rounded-3xl bg-[#0B0D0E] p-8 text-[#F4F1EA] sm:p-12 grain">
        <div className="bg-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="absolute -left-10 -bottom-20 h-64 w-64 rounded-full bg-[#38BDF8]/25 blur-3xl" aria-hidden="true" />
        <div className="relative z-10">
          <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#D4FF3F]"><Rocket className="h-4 w-4" /> Proyek akhir</p>
          <Kinetic immediate as="h1" text={project.title} className="mt-4 font-serif text-3xl leading-[1.08] sm:text-5xl" />
          <p className="mt-4 max-w-2xl leading-relaxed text-[#C7C3B8]">{project.brief}</p>
          {accepted && (
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#D4FF3F] px-4 py-2 text-xs font-semibold text-[#0B0D0E]">
              <Check className="h-4 w-4" /> Diterima · skor {sub?.score} · {sub?.submittedAt && formatDate(sub.submittedAt)}
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-5">
        <section className="md:col-span-2">
          <h2 className="flex items-center gap-2 font-serif text-2xl"><FileText className="h-5 w-5" /> Yang dikumpulkan</h2>
          <ul className="mt-4 space-y-2.5">
            {project.deliverables.map((d, i) => (
              <li key={d} className="flex gap-3 rounded-xl border border-black/10 bg-white p-3.5 text-sm">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#141414] font-mono text-[10px] text-[#D4FF3F]">{i + 1}</span>
                {d}
              </li>
            ))}
          </ul>
        </section>

        <section className="md:col-span-3">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-serif text-2xl"><Layers className="h-5 w-5" /> Rubrik penilaian mandiri</h2>
            <ProgressRing value={score} size={56} stroke={5} trackClass="stroke-black/10" barClass={score >= PASS_PROJECT ? 'stroke-emerald-600' : 'stroke-[#141414]'}>
              <span className="font-mono text-xs tabular-nums">{score}</span>
            </ProgressRing>
          </div>
          <p className="mt-1 text-xs text-[#6B6963]">Centang kriteria yang sudah kamu penuhi jujur. Skor minimal {PASS_PROJECT} agar proyek diterima.</p>
          <ul className="mt-4 space-y-2.5">
            {project.rubric.map((r) => {
              const on = checked.includes(r.id);
              return (
                <li key={r.id}>
                  <label className={`flex cursor-pointer gap-3 rounded-xl border p-4 transition-colors ${on ? 'border-[#141414] bg-[#141414] text-[#F4F1EA]' : 'border-black/10 bg-white hover:bg-[#F4F1EA]'}`}>
                    <input type="checkbox" checked={on} onChange={() => toggle(r.id)} className="mt-1 h-4 w-4 accent-[#D4FF3F]" />
                    <span className="flex-1">
                      <span className="flex items-center justify-between gap-2 text-sm font-semibold">
                        {r.criterion}
                        <span className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${on ? 'bg-[#D4FF3F] text-[#0B0D0E]' : 'bg-[#EAE6DC]'}`}>{r.points} poin</span>
                      </span>
                      <span className={`mt-1 block text-xs leading-relaxed ${on ? 'text-[#C7C3B8]' : 'text-[#57544E]'}`}>{r.description}</span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <section className="mt-8 rounded-3xl border border-black/10 bg-white p-6">
        <h2 className="font-serif text-2xl">Kirim proyek</h2>
        <label className="mt-4 block text-xs font-semibold uppercase tracking-wider text-[#6B6963]" htmlFor="proj-link">Tautan proyek</label>
        <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-black/15 px-3 focus-within:ring-2 focus-within:ring-[#141414]">
          <Link2 className="h-4 w-4 text-[#6B6963]" />
          <input id="proj-link" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://…" className="w-full bg-transparent py-3 text-sm outline-none" />
        </div>
        <label className="mt-4 block text-xs font-semibold uppercase tracking-wider text-[#6B6963]" htmlFor="proj-note">Ringkasan pekerjaan</label>
        <textarea id="proj-note" rows={4} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Jelaskan pendekatan, keputusan penting, dan hasil yang kamu capai…" className="mt-1.5 w-full rounded-xl border border-black/15 p-3 text-sm outline-none focus:ring-2 focus:ring-[#141414]" />
        {errors && <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-800">{errors}</p>}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button type="button" onClick={submit} className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#141414] px-6 py-3 text-sm font-semibold text-[#F4F1EA] transition-transform hover:scale-[1.03]">
            {accepted ? 'Kirim ulang' : 'Kirim proyek'} <Rocket className="h-4 w-4" />
          </button>
          <span className="text-xs text-[#6B6963]">Penilaian mandiri tersimpan otomatis di perangkat ini.</span>
        </div>
      </section>
    </div>
  );
}

/* ───────────────────────── Glosarium & flashcard ───────────────────────── */

export function GlossaryView({ course }: { course: Course }) {
  const terms = course.glossary ?? [];
  const [q, setQ] = useState('');
  const [mode, setMode] = useState<'list' | 'cards'>('cards');
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [deck, setDeck] = useState(terms);

  useEffect(() => {
    setDeck(terms);
    setI(0);
    setFlip(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.id]);

  const filtered = terms.filter((t) => (t.term + t.definition).toLowerCase().includes(q.toLowerCase()));
  const card = deck[i];

  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-[11px] uppercase tracking-[0.24em] text-[#6B6963]">Referensi kelas</p>
      <Kinetic immediate as="h1" text="Glosarium & *kartu istilah*" className="mt-2 font-serif text-4xl text-[#141414] sm:text-5xl" />
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {(['cards', 'list'] as const).map((m) => (
          <button key={m} type="button" onClick={() => setMode(m)} className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold ${mode === m ? 'bg-[#141414] text-[#F4F1EA]' : 'border border-black/20 hover:bg-[#EAE6DC]'}`}>
            {m === 'cards' ? 'Mode kartu' : 'Daftar'}
          </button>
        ))}
        {mode === 'list' && (
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari istilah…" aria-label="Cari istilah" className="ml-auto min-w-[160px] flex-1 rounded-full border border-black/15 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#141414] sm:flex-none" />
        )}
      </div>

      {mode === 'cards' && card && (
        <div className="mt-8">
          <button type="button" onClick={() => setFlip((f) => !f)} className="relative block h-72 w-full cursor-pointer [perspective:1200px]" aria-label="Balik kartu">
            <motion.div animate={{ rotateY: flip ? 180 : 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} style={{ transformStyle: 'preserve-3d' }} className="relative h-full w-full">
              <div style={{ backfaceVisibility: 'hidden' }} className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-black/10 bg-white p-8 text-center">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#6B6963]">Istilah {i + 1}/{deck.length}</span>
                <span className="mt-4 font-serif text-4xl text-[#141414] sm:text-5xl">{card.term}</span>
                <span className="mt-6 text-xs text-[#6B6963]">klik untuk melihat definisi</span>
              </div>
              <div style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }} className="absolute inset-0 flex items-center justify-center rounded-3xl bg-[#0B0D0E] p-8 text-center text-lg leading-relaxed text-[#F4F1EA]">
                {card.definition}
              </div>
            </motion.div>
          </button>
          <div className="mt-5 flex items-center justify-between">
            <button type="button" onClick={() => { setI((n) => (n - 1 + deck.length) % deck.length); setFlip(false); }} className="cursor-pointer rounded-full border border-black/20 px-5 py-2.5 text-xs font-semibold hover:bg-[#EAE6DC]">← Sebelumnya</button>
            <button type="button" onClick={() => { setDeck([...deck].sort(() => Math.random() - 0.5)); setI(0); setFlip(false); }} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-black/20 px-4 py-2.5 text-xs font-semibold hover:bg-[#EAE6DC]"><Shuffle className="h-3.5 w-3.5" /> Acak</button>
            <button type="button" onClick={() => { setI((n) => (n + 1) % deck.length); setFlip(false); }} className="cursor-pointer rounded-full bg-[#141414] px-5 py-2.5 text-xs font-semibold text-[#F4F1EA]">Berikutnya →</button>
          </div>
        </div>
      )}

      {mode === 'list' && (
        <dl className="mt-6 divide-y divide-black/10 rounded-2xl border border-black/10 bg-white">
          {filtered.map((t) => (
            <div key={t.term} className="grid gap-1 px-5 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
              <dt className="font-serif text-lg text-[#141414]">{t.term}</dt>
              <dd className="text-sm leading-relaxed text-[#3F3D38]">{t.definition}</dd>
            </div>
          ))}
          {filtered.length === 0 && <p className="p-6 text-center text-sm text-[#6B6963]">Tidak ada istilah yang cocok.</p>}
        </dl>
      )}
    </div>
  );
}

/* ───────────────────────── Sertifikat ───────────────────────── */

const CW = 1600;
const CH = 1131;

function drawCertificate(canvas: HTMLCanvasElement, data: { name: string; course: Course; code: string; date: string; avg: number }) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.width = CW;
  canvas.height = CH;
  // latar
  ctx.fillStyle = '#F4F1EA';
  ctx.fillRect(0, 0, CW, CH);
  const g = ctx.createRadialGradient(CW * 0.85, CH * 0.1, 0, CW * 0.85, CH * 0.1, 700);
  g.addColorStop(0, 'rgba(212,255,63,0.35)');
  g.addColorStop(1, 'rgba(212,255,63,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CW, CH);
  // pita kiri gelap
  ctx.fillStyle = '#0B0D0E';
  ctx.fillRect(0, 0, 150, CH);
  ctx.fillStyle = '#D4FF3F';
  ctx.fillRect(150, 0, 10, CH);
  // pola titik di pita
  ctx.fillStyle = 'rgba(244,241,234,0.12)';
  for (let y = 40; y < CH; y += 36) for (let x = 30; x < 140; x += 36) ctx.fillRect(x, y, 3, 3);
  // bingkai tipis
  ctx.strokeStyle = 'rgba(11,13,14,0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(210, 50, CW - 260, CH - 100);

  const serif = '"Playfair Display", Georgia, serif';
  const sans = '"Plus Jakarta Sans", system-ui, sans-serif';
  const mono = '"IBM Plex Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#0B0D0E';
  ctx.font = `500 30px ${serif}`;
  (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '10px';
  ctx.fillText('MATHESIS', 260, 130);
  (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '4px';
  ctx.font = `600 18px ${sans}`;
  ctx.fillStyle = '#6B6963';
  ctx.fillText('SERTIFIKAT PENYELESAIAN KELAS', 260, 200);
  (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0px';

  ctx.fillStyle = '#57544E';
  ctx.font = `400 28px ${sans}`;
  ctx.fillText('Dengan bangga diberikan kepada', 260, 330);

  ctx.fillStyle = '#0B0D0E';
  let size = 112;
  ctx.font = `italic 400 ${size}px ${serif}`;
  while (ctx.measureText(data.name).width > CW - 420 && size > 48) {
    size -= 4;
    ctx.font = `italic 400 ${size}px ${serif}`;
  }
  ctx.fillText(data.name, 260, 450);
  ctx.fillStyle = '#D4FF3F';
  ctx.fillRect(260, 480, 260, 8);

  ctx.fillStyle = '#57544E';
  ctx.font = `400 28px ${sans}`;
  ctx.fillText('atas keberhasilan menuntaskan seluruh materi, tes, ujian akhir, dan proyek pada kelas', 260, 570);
  ctx.fillStyle = '#0B0D0E';
  ctx.font = `500 62px ${serif}`;
  ctx.fillText(data.course.title, 260, 650);
  ctx.fillStyle = '#57544E';
  ctx.font = `400 28px ${sans}`;
  ctx.fillText(data.course.subtitle, 260, 700);

  // statistik
  const stats = [
    ['RATA-RATA NILAI UJIAN', `${data.avg}%`],
    ['TOTAL SESI MATERI', String(data.course.modules.reduce((a, m) => a + m.lessons.length, 0))],
    ['TANGGAL TERBIT', data.date],
  ];
  stats.forEach(([k, v], i) => {
    const x = 260 + i * 400;
    ctx.fillStyle = '#6B6963';
    ctx.font = `600 15px ${sans}`;
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '3px';
    ctx.fillText(k, x, 810);
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0px';
    ctx.fillStyle = '#0B0D0E';
    ctx.font = `500 40px ${serif}`;
    ctx.fillText(v, x, 862);
  });

  // pengampu & kode
  ctx.fillStyle = '#0B0D0E';
  ctx.fillRect(260, 930, 300, 2);
  ctx.font = `italic 400 36px ${serif}`;
  ctx.fillText(data.course.instructor.name, 260, 985);
  ctx.fillStyle = '#6B6963';
  ctx.font = `400 20px ${sans}`;
  ctx.fillText(data.course.instructor.role, 260, 1018);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#6B6963';
  ctx.font = `400 18px ${mono}`;
  ctx.fillText('KODE VERIFIKASI', CW - 90, 975);
  ctx.fillStyle = '#0B0D0E';
  ctx.font = `500 30px ${mono}`;
  ctx.fillText(data.code, CW - 90, 1015);

  // segel
  const cx = CW - 230;
  const cy = 250;
  ctx.fillStyle = '#0B0D0E';
  ctx.beginPath();
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const r = i % 2 ? 92 : 104;
    ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#D4FF3F';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 72, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#D4FF3F';
  ctx.textAlign = 'center';
  ctx.font = `italic 400 64px ${serif}`;
  ctx.fillText('M', cx, cy + 16);
  ctx.font = `600 13px ${sans}`;
  (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '3px';
  ctx.fillText('LULUS', cx, cy + 48);
  (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0px';
}

export function CertificateView({
  course,
  onBack,
  onToast,
}: {
  course: Course;
  onBack: () => void;
  onToast: (t: string, tone?: 'good' | 'info') => void;
}) {
  const lms = useLms();
  const complete = isCourseComplete(course, lms.state.completed);
  const cert = lms.state.certificates[course.id];
  const [name, setName] = useState(cert?.name ?? lms.state.profileName ?? '');
  const [party, setParty] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const avg = useMemo(() => {
    const scores = (course.exams ?? []).map((e) => bestAttempt(lms.state.examAttempts[e.id])?.score ?? 0);
    return scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  }, [course, lms.state.examAttempts]);

  useEffect(() => {
    if (!cert || !canvasRef.current) return;
    let cancelled = false;
    const render = () => {
      if (!cancelled && canvasRef.current)
        drawCertificate(canvasRef.current, { name: cert.name, course, code: cert.code, date: formatDate(cert.issuedAt), avg });
    };
    render();
    document.fonts?.ready.then(render);
    return () => {
      cancelled = true;
    };
  }, [cert, course, avg]);

  // total progres untuk status terkunci
  const all = course.modules.flatMap((m) => m.lessons.map((l) => l.id)).concat((course.exams ?? []).map((e) => e.id), course.project ? [projectItemId(course)] : []);
  const done = all.filter((id) => lms.state.completed.includes(id)).length;
  const pct = Math.round((done / Math.max(1, all.length)) * 100);

  if (!complete && !lms.state.demoUnlock) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-black/10 bg-white p-10 text-center">
        <ProgressRing value={pct} size={120} stroke={9} trackClass="stroke-black/10" barClass="stroke-[#141414]">
          <Award className="h-8 w-8" />
        </ProgressRing>
        <h2 className="mt-6 font-serif text-3xl">Sertifikat belum terbuka</h2>
        <p className="mt-3 text-[#57544E]">
          Tuntaskan seluruh materi, Tes 1, Tes 2, Ujian Akhir, dan proyek akhir. Progresmu sekarang <strong>{pct}%</strong> ({done}/{all.length} item).
        </p>
        <button type="button" onClick={onBack} className="mt-8 cursor-pointer rounded-full bg-[#141414] px-6 py-3 text-sm font-semibold text-[#F4F1EA]">
          Lanjutkan belajar
        </button>
      </div>
    );
  }

  const issue = () => {
    const n = name.trim();
    if (n.length < 3) {
      onToast('Isi nama lengkap minimal 3 karakter', 'info');
      return;
    }
    lms.issueCertificate(course.id, n);
    setParty(true);
    window.setTimeout(() => setParty(false), 5000);
    onToast('Sertifikat diterbitkan 🎓', 'good');
  };

  const download = () => {
    const c = canvasRef.current;
    if (!c) return;
    const a = document.createElement('a');
    a.href = c.toDataURL('image/png');
    a.download = `Sertifikat Mathesis ${course.discipline}.png`;
    a.click();
  };

  return (
    <div className="mx-auto max-w-4xl">
      {party && <Confetti />}
      <Kinetic immediate as="h1" text="Selamat! Kamu *lulus*." className="font-serif text-4xl text-[#141414] sm:text-6xl" />
      <p className="mt-3 text-[#57544E]">
        {!complete && <span className="mr-1 rounded bg-amber-100 px-1.5 py-0.5 text-xs text-amber-900">Mode demo</span>}
        Terbitkan sertifikat untuk kelas <strong>{course.title}</strong>.
      </p>

      {!cert ? (
        <div className="mt-8 rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
          <label htmlFor="cert-name" className="text-xs font-semibold uppercase tracking-wider text-[#6B6963]">Nama lengkap di sertifikat</label>
          <input id="cert-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama lengkap" className="mt-2 w-full rounded-xl border border-black/15 px-4 py-3 font-serif text-2xl outline-none focus:ring-2 focus:ring-[#141414]" />
          <button type="button" onClick={issue} className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#141414] px-7 py-3.5 text-sm font-semibold text-[#F4F1EA] transition-transform hover:scale-[1.03]">
            <Award className="h-4 w-4" /> Terbitkan sertifikat
          </button>
        </div>
      ) : (
        <>
          <motion.div initial={{ opacity: 0, y: 30, rotate: -1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.8 }} id="certificate-print" className="mt-8 overflow-hidden rounded-xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)] ring-1 ring-black/10">
            <canvas ref={canvasRef} className="block h-auto w-full" aria-label={`Sertifikat ${cert.name} untuk ${course.title}`} />
          </motion.div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={download} className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#141414] px-6 py-3 text-sm font-semibold text-[#F4F1EA]"><Download className="h-4 w-4" /> Unduh PNG</button>
            <button type="button" onClick={() => window.print()} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-black/25 px-6 py-3 text-sm font-semibold hover:bg-[#EAE6DC]"><Printer className="h-4 w-4" /> Cetak</button>
          </div>
          <p className="mt-3 text-xs text-[#6B6963]">Kode {cert.code} · diterbitkan {formatDate(cert.issuedAt)}. Sertifikat ini bersifat demonstrasi platform dan tidak dapat diverifikasi secara daring.</p>
        </>
      )}
    </div>
  );
}
