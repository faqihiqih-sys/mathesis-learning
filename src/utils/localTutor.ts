import { COURSES } from '../data/mathesisData';
import type { Lesson, TutorStructuredResponse } from '../types/lms';

const STOP = new Set(['yang', 'dan', 'atau', 'dengan', 'untuk', 'pada', 'dari', 'apa', 'bagaimana', 'mengapa', 'kenapa', 'adalah', 'itu', 'ini', 'di', 'ke', 'jika', 'saat', 'bisa', 'dalam', 'secara', 'cara', 'jelaskan', 'tolong', 'sebuah', 'suatu']);

function tokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP.has(w));
}

function lessonText(l: Lesson): string {
  return [
    l.title,
    l.summary,
    l.keyEquation,
    ...l.readingSections.flatMap((s) => [s.heading, s.body]),
    ...(l.keyTerms ?? []).flatMap((k) => [k.term, k.definition]),
  ].join(' ');
}

/** Pencocokan kata kunci ringan terhadap seluruh materi kelas. */
export function findBestLesson(question: string, hintTitle?: string): Lesson | null {
  const q = new Set(tokens(question));
  let best: { l: Lesson; score: number } | null = null;
  for (const c of COURSES) {
    for (const m of c.modules) {
      for (const l of m.lessons) {
        const words = tokens(lessonText(l));
        let score = 0;
        for (const w of words) if (q.has(w)) score += 1;
        for (const w of tokens(l.title)) if (q.has(w)) score += 3;
        if (hintTitle && l.title === hintTitle) score += 2;
        if (!best || score > best.score) best = { l, score };
      }
    }
  }
  return best && best.score > 0 ? best.l : null;
}

/** Jawaban cadangan (tanpa AI) yang disusun dari materi kelas itu sendiri. */
export function localTutorAnswer(question: string, hintTitle?: string): TutorStructuredResponse {
  const lesson = findBestLesson(question, hintTitle);
  if (!lesson) {
    return {
      summary:
        'Pertanyaanmu belum cocok dengan materi yang tersedia. Coba sebut istilah kunci, misalnya “kompleksitas”, “hukum Newton”, “mol”, atau “turunan”.',
      derivationSteps: [
        'Tuliskan istilah atau rumus yang membingungkan.',
        'Cari sesi yang membahasnya lewat pencarian (Ctrl+K).',
        'Baca bagian “Uraian materi”, lalu coba contoh soal bertahap.',
      ],
      keyTakeaway: 'Pertanyaan yang spesifik menghasilkan jawaban yang lebih tepat.',
      followUpPrompts: ['Apa itu kompleksitas waktu?', 'Bagaimana cara menghitung mol?'],
    };
  }
  const steps = lesson.workedExample
    ? lesson.workedExample.steps.slice(0, 5)
    : lesson.readingSections.map((s) => `${s.heading}: ${s.body}`).slice(0, 4);
  const follow = [lesson.quiz.prompt, ...(lesson.practice ?? []).map((p) => p.prompt)].slice(0, 2);
  return {
    summary: `${lesson.title.replace(/^Sesi \d+:\s*/, '')} — ${lesson.summary}`,
    derivationSteps: steps,
    keyTakeaway: lesson.keyEquation,
    followUpPrompts: follow,
  };
}
