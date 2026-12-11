import type {
  CertificateRecord,
  CurriculumItem,
  CurriculumSection,
  ExamAttempt,
  ProjectSubmission,
  AdvisorFormInput,
  AppRoute,
  Course,
  CourseDiscipline,
  QuizQuestion,
} from '../types/lms';

export interface ProgressSummary {
  completedCount: number;
  totalCount: number;
  percentage: number;
}

export function parseRoute(pathname: string, search = ''): AppRoute {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);

  if (cleanPath === '/' || cleanPath === '') {
    return { page: 'home' };
  }
  if (cleanPath === '/courses') {
    const disc = params.get('discipline') as CourseDiscipline | null;
    return {
      page: 'courses',
      discipline: disc || undefined,
    };
  }
  if (cleanPath.startsWith('/courses/')) {
    const segs = cleanPath.slice('/courses/'.length).split('/').map(decodeURIComponent);
    const slug = segs[0];
    if (!slug) return { page: 'courses' };
    if (segs[1] === 'learn') {
      return { page: 'course-detail', slug, learn: true, item: segs[2] || undefined };
    }
    return { page: 'course-detail', slug };
  }
  if (cleanPath === '/dashboard') {
    return { page: 'dashboard' };
  }
  if (cleanPath === '/about') {
    return { page: 'about' };
  }
  if (cleanPath === '/gallery') {
    return { page: 'gallery' };
  }
  if (cleanPath === '/journal') {
    return { page: 'journal' };
  }
  if (cleanPath.startsWith('/journal/')) {
    const slug = decodeURIComponent(cleanPath.slice('/journal/'.length));
    return { page: 'journal', slug: slug || undefined };
  }
  if (cleanPath === '/admissions') {
    return { page: 'admissions' };
  }
  return { page: 'home' };
}

export function calculateCourseProgress(
  course: Course,
  completedLessonIds: string[]
): ProgressSummary {
  const completedSet = new Set(completedLessonIds);
  const allLessonIds = course.modules.flatMap((mod) =>
    mod.lessons.map((lesson) => lesson.id)
  );
  const totalCount = allLessonIds.length;
  if (totalCount === 0) {
    return { completedCount: 0, totalCount: 0, percentage: 0 };
  }
  const completedCount = allLessonIds.filter((id) => completedSet.has(id)).length;
  const percentage = Math.round((completedCount / totalCount) * 100);
  return { completedCount, totalCount, percentage };
}

export function calculateOverallProgress(
  courses: Course[],
  completedLessonIds: string[]
): ProgressSummary {
  const completedSet = new Set(completedLessonIds);
  const allLessonIds = courses.flatMap((c) =>
    c.modules.flatMap((m) => m.lessons.map((l) => l.id))
  );
  const totalCount = allLessonIds.length;
  if (totalCount === 0) {
    return { completedCount: 0, totalCount: 0, percentage: 0 };
  }
  const completedCount = allLessonIds.filter((id) => completedSet.has(id)).length;
  const percentage = Math.round((completedCount / totalCount) * 100);
  return { completedCount, totalCount, percentage };
}

export function filterCourses(
  courses: Course[],
  discipline: CourseDiscipline,
  searchQuery: string
): Course[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return courses.filter((course) => {
    const matchesDiscipline =
      discipline === 'All' || course.discipline === discipline;
    if (!matchesDiscipline) return false;
    if (!normalizedQuery) return true;
    return (
      course.title.toLowerCase().includes(normalizedQuery) ||
      course.subtitle.toLowerCase().includes(normalizedQuery) ||
      course.discipline.toLowerCase().includes(normalizedQuery) ||
      course.overview.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function toggleLessonCompletion(
  completedLessonIds: string[],
  lessonId: string
): string[] {
  if (completedLessonIds.includes(lessonId)) {
    return completedLessonIds.filter((id) => id !== lessonId);
  }
  return [...completedLessonIds, lessonId];
}

export function evaluateQuizAnswer(
  question: QuizQuestion,
  selectedIndex: number
): { isCorrect: boolean; explanation: string } {
  return {
    isCorrect: selectedIndex === question.correctIndex,
    explanation: question.explanation,
  };
}

export function validateAdvisorForm(input: AdvisorFormInput): {
  valid: boolean;
  errors: Partial<Record<keyof AdvisorFormInput, string>>;
} {
  const errors: Partial<Record<keyof AdvisorFormInput, string>> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Silakan isi nama lengkap terlebih dahulu.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email.trim())) {
    errors.email = 'Silakan masukkan alamat email yang valid.';
  }
  if (!input.discipline.trim()) {
    errors.discipline = 'Silakan pilih jalur pembelajaran utama.';
  }
  if (!input.goal.trim() || input.goal.trim().length < 10) {
    errors.goal = 'Silakan tuliskan tujuan belajar singkat (minimal 10 karakter).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function calculateCourseFullProgress(
  course: Course,
  completedLessonIds: string[]
): ProgressSummary {
  const completedSet = new Set(completedLessonIds);
  const lessonIds = course.modules.flatMap((m) => m.lessons.map((l) => l.id));
  const examIds = (course.exams ?? []).map((e) => e.id);
  const projectIds = course.project ? [projectItemId(course)] : [];
  const allIds = [...lessonIds, ...examIds, ...projectIds];
  const totalCount = allIds.length;
  if (totalCount === 0) {
    return { completedCount: 0, totalCount: 0, percentage: 0 };
  }
  const completedCount = allIds.filter((id) => completedSet.has(id)).length;
  const percentage = Math.round((completedCount / totalCount) * 100);
  return { completedCount, totalCount, percentage };
}

/* ═════════════ Classroom: kurikulum linear, gating, XP, streak ═════════════ */


export function projectItemId(course: Course): string {
  return `proj-${course.id}`;
}

/**
 * Menyusun kurikulum linear ala kelas daring:
 * Modul 1 → Modul 2 → Tes 1 → Modul 3 → Tes 2 → Modul 4 → Ujian Akhir → Proyek.
 */
export function buildCurriculum(course: Course): CurriculumSection[] {
  const sections: CurriculumSection[] = [];
  const exams = course.exams ?? [];
  const tes1 = exams.find((e) => e.stage === 'tes-1');
  const tes2 = exams.find((e) => e.stage === 'tes-2');
  const final = exams.find((e) => e.stage === 'ujian-akhir');
  const n = course.modules.length;

  const examSection = (e: NonNullable<typeof tes1>): CurriculumSection => ({
    id: `sec-${e.id}`,
    title: e.stage === 'ujian-akhir' ? 'Ujian Akhir' : e.stage === 'tes-1' ? 'Tes 1' : 'Tes 2',
    kind: 'exam',
    items: [
      {
        kind: 'exam',
        id: e.id,
        title: e.title,
        meta: `${e.questions.length} soal · ${e.durationMinutes} menit · KKM ${e.passingScore}%`,
      },
    ],
  });

  course.modules.forEach((mod, idx) => {
    sections.push({
      id: mod.id,
      title: mod.title,
      kind: 'module',
      items: mod.lessons.map((l) => ({
        kind: 'lesson' as const,
        id: l.id,
        title: l.title,
        meta: `${l.durationMinutes} menit`,
        moduleId: mod.id,
      })),
    });
    if (tes1 && idx === Math.min(1, n - 1) && n > 1) sections.push(examSection(tes1));
    if (tes2 && idx === Math.min(2, n - 1) && n > 2) sections.push(examSection(tes2));
  });
  if (tes1 && n <= 1) sections.push(examSection(tes1));
  if (tes2 && n <= 2) sections.push(examSection(tes2));
  if (final) sections.push(examSection(final));

  const capstone: CurriculumItem[] = [];
  if (course.project) {
    capstone.push({
      kind: 'project',
      id: projectItemId(course),
      title: course.project.title,
      meta: `${course.project.rubric.length} kriteria · 100 poin`,
    });
  }
  if (course.glossary?.length) {
    capstone.push({
      kind: 'glossary',
      id: `gloss-${course.id}`,
      title: 'Glosarium & Kartu Istilah',
      meta: `${course.glossary.length} istilah`,
    });
  }
  if (capstone.length) {
    sections.push({ id: `sec-cap-${course.id}`, title: 'Proyek & Referensi', kind: 'capstone', items: capstone });
  }
  return sections;
}

export function flattenCurriculum(sections: CurriculumSection[]): CurriculumItem[] {
  return sections.flatMap((s) => s.items);
}

/** Alasan item terkunci (null = terbuka). Materi selalu terbuka. */
export function getLockReason(
  course: Course,
  item: CurriculumItem,
  completed: string[],
  demoUnlock = false
): string | null {
  if (demoUnlock || item.kind === 'lesson' || item.kind === 'glossary') return null;
  const done = new Set(completed);
  const sections = buildCurriculum(course);
  const flat = flattenCurriculum(sections);
  const idx = flat.findIndex((i) => i.id === item.id);
  const before = flat.slice(0, idx);

  if (item.kind === 'exam') {
    const missingLessons = before.filter((i) => i.kind === 'lesson' && !done.has(i.id));
    if (missingLessons.length > 0) {
      return `Selesaikan ${missingLessons.length} materi sebelumnya terlebih dahulu.`;
    }
    const exam = (course.exams ?? []).find((e) => e.id === item.id);
    if (exam?.stage === 'ujian-akhir') {
      const pending = (course.exams ?? []).filter(
        (e) => e.stage !== 'ujian-akhir' && !done.has(e.id)
      );
      if (pending.length > 0) {
        return `Lulus ${pending.map((p) => (p.stage === 'tes-1' ? 'Tes 1' : 'Tes 2')).join(' & ')} lebih dulu.`;
      }
    }
    return null;
  }
  if (item.kind === 'project') {
    const final = (course.exams ?? []).find((e) => e.stage === 'ujian-akhir');
    if (final && !done.has(final.id)) return 'Lulus Ujian Akhir untuk membuka proyek.';
    return null;
  }
  return null;
}

export function sectionProgress(
  section: CurriculumSection,
  completed: string[]
): { done: number; total: number; percentage: number } {
  const set = new Set(completed);
  const total = section.items.filter((i) => i.kind !== 'glossary').length;
  const done = section.items.filter((i) => i.kind !== 'glossary' && set.has(i.id)).length;
  return { done, total, percentage: total ? Math.round((done / total) * 100) : 0 };
}

/** Item berikutnya yang belum selesai (untuk tombol "Lanjutkan belajar"). */
export function findNextItem(
  course: Course,
  completed: string[],
  demoUnlock = false
): CurriculumItem | null {
  const done = new Set(completed);
  const flat = flattenCurriculum(buildCurriculum(course));
  return (
    flat.find(
      (i) =>
        i.kind !== 'glossary' &&
        !done.has(i.id) &&
        getLockReason(course, i, completed, demoUnlock) === null
    ) ?? null
  );
}

export function isCourseComplete(course: Course, completed: string[]): boolean {
  const done = new Set(completed);
  const ids = [
    ...course.modules.flatMap((m) => m.lessons.map((l) => l.id)),
    ...(course.exams ?? []).map((e) => e.id),
    ...(course.project ? [projectItemId(course)] : []),
  ];
  return ids.length > 0 && ids.every((id) => done.has(id));
}

export function dayKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Streak hari berturut-turut yang berakhir hari ini/kemarin. */
export function computeStreak(days: string[], today = new Date()): number {
  const set = new Set(days);
  const cursor = new Date(today);
  if (!set.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (set.has(dayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export interface XpInput {
  completed: string[];
  quizCorrectCount: number;
  projects: Record<string, ProjectSubmission>;
}

export function computeXp(input: XpInput, courses: Course[]): number {
  const done = new Set(input.completed);
  let xp = 0;
  for (const c of courses) {
    for (const m of c.modules) for (const l of m.lessons) if (done.has(l.id)) xp += 20;
    for (const e of c.exams ?? []) if (done.has(e.id)) xp += e.stage === 'ujian-akhir' ? 150 : 100;
    if (input.projects[c.id]?.submittedAt) xp += 150;
  }
  return xp + input.quizCorrectCount * 5;
}

export const LEVELS = [
  { name: 'Pemula', min: 0 },
  { name: 'Penjelajah', min: 150 },
  { name: 'Pembelajar', min: 400 },
  { name: 'Praktisi', min: 800 },
  { name: 'Ahli', min: 1400 },
  { name: 'Maestro', min: 2200 },
] as const;

export function levelFromXp(xp: number) {
  let idx = 0;
  LEVELS.forEach((l, i) => {
    if (xp >= l.min) idx = i;
  });
  const cur = LEVELS[idx];
  const next = LEVELS[idx + 1] ?? null;
  const pct = next ? Math.round(((xp - cur.min) / (next.min - cur.min)) * 100) : 100;
  return { level: idx + 1, name: cur.name, nextName: next?.name ?? null, nextAt: next?.min ?? null, pct };
}

export function bestAttempt(attempts: ExamAttempt[] | undefined): ExamAttempt | null {
  if (!attempts || attempts.length === 0) return null;
  return attempts.reduce((a, b) => (b.score > a.score ? b : a));
}

export function scoreExam(
  questions: QuizQuestion[],
  answers: Record<string, number>
): { correct: number; total: number; score: number } {
  const total = questions.length;
  const correct = questions.filter((q) => answers[q.id] === q.correctIndex).length;
  return { correct, total, score: total ? Math.round((correct / total) * 100) : 0 };
}

export function makeCertificateCode(courseId: string, name: string, at: string): string {
  let h = 2166136261;
  const src = `${courseId}|${name}|${at}`;
  for (let i = 0; i < src.length; i++) {
    h ^= src.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const hex = (h >>> 0).toString(16).toUpperCase().padStart(8, '0');
  return `MTH-${courseId.replace('course-', '').toUpperCase().slice(0, 3)}-${hex}`;
}

export type { CertificateRecord };

export function shuffleSeeded<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
