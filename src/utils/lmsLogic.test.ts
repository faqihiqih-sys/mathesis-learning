import test from 'node:test';
import assert from 'node:assert/strict';
import { COURSES } from '../data/mathesisData';
import {
  buildCurriculum,
  calculateCourseFullProgress,
  calculateCourseProgress,
  calculateOverallProgress,
  computeStreak,
  computeXp,
  dayKey,
  evaluateQuizAnswer,
  filterCourses,
  findNextItem,
  flattenCurriculum,
  getLockReason,
  isCourseComplete,
  levelFromXp,
  parseRoute,
  projectItemId,
  scoreExam,
  toggleLessonCompletion,
  validateAdvisorForm,
} from './lmsLogic';

const IT = COURSES[0];
const lessonIds = (c: (typeof COURSES)[number]) => c.modules.flatMap((m) => m.lessons.map((l) => l.id));

test('parseRoute mengenali beranda, katalog, kelas, ruang kelas, dan dasbor', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home' });
  assert.deepEqual(parseRoute('/courses'), { page: 'courses', discipline: undefined });
  assert.deepEqual(parseRoute('/courses', '?discipline=Fisika'), { page: 'courses', discipline: 'Fisika' });
  assert.deepEqual(parseRoute('/courses/it-arsitektur-sistem'), { page: 'course-detail', slug: 'it-arsitektur-sistem' });
  assert.deepEqual(parseRoute('/courses/it-arsitektur-sistem/learn'), {
    page: 'course-detail',
    slug: 'it-arsitektur-sistem',
    learn: true,
    item: undefined,
  });
  assert.deepEqual(parseRoute('/courses/it-arsitektur-sistem/learn/les-it-2'), {
    page: 'course-detail',
    slug: 'it-arsitektur-sistem',
    learn: true,
    item: 'les-it-2',
  });
  assert.deepEqual(parseRoute('/dashboard'), { page: 'dashboard' });
  assert.deepEqual(parseRoute('/about/'), { page: 'about' });
  assert.deepEqual(parseRoute('/journal/abc'), { page: 'journal', slug: 'abc' });
  assert.deepEqual(parseRoute('/admissions'), { page: 'admissions' });
  assert.deepEqual(parseRoute('/tidak-ada'), { page: 'home' });
});

test('data kelas: id unik, jawaban benar valid, rubrik berjumlah 100', () => {
  const seen = new Set<string>();
  for (const c of COURSES) {
    assert.ok(c.modules.length >= 4, `${c.id} punya minimal 4 modul`);
    for (const l of c.modules.flatMap((m) => m.lessons)) {
      assert.ok(!seen.has(l.id), `id ganda: ${l.id}`);
      seen.add(l.id);
      for (const q of [l.quiz, ...(l.practice ?? [])]) {
        assert.ok(!seen.has(q.id), `id soal ganda: ${q.id}`);
        seen.add(q.id);
        assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length, q.id);
      }
    }
    for (const e of c.exams ?? []) {
      assert.ok(e.questions.length >= 6, `${e.id} minimal 6 soal`);
      for (const q of e.questions) {
        assert.ok(!seen.has(q.id), `id soal ujian ganda: ${q.id}`);
        seen.add(q.id);
        assert.ok(q.correctIndex < q.options.length, q.id);
      }
    }
    assert.equal(c.project?.rubric.reduce((a, r) => a + r.points, 0), 100, `rubrik ${c.id}`);
  }
});

test('progres kelas dihitung benar (materi saja & penuh dengan ujian + proyek)', () => {
  const ids = lessonIds(IT);
  const empty = calculateCourseProgress(IT, []);
  assert.equal(empty.percentage, 0);
  assert.equal(empty.totalCount, ids.length);
  const half = calculateCourseProgress(IT, ids.slice(0, Math.floor(ids.length / 2)));
  assert.ok(half.percentage > 0 && half.percentage < 100);

  const full = calculateCourseFullProgress(IT, []);
  assert.equal(full.totalCount, ids.length + (IT.exams?.length ?? 0) + 1);

  const overall = calculateOverallProgress(COURSES, [ids[0]]);
  assert.equal(overall.completedCount, 1);
});

test('filterCourses menyaring berdasarkan bidang dan kata kunci', () => {
  assert.equal(filterCourses(COURSES, 'Fisika', '').length, 1);
  assert.equal(filterCourses(COURSES, 'All', '').length, COURSES.length);
  const q = filterCourses(COURSES, 'All', 'stoikiometri');
  assert.ok(q.length >= 1 && q.every((c) => c.discipline === 'Kimia' || /stoikiometri/i.test(c.overview + c.subtitle + c.title)));
});

test('toggleLessonCompletion bersifat bolak-balik', () => {
  assert.deepEqual(toggleLessonCompletion(['a'], 'b'), ['a', 'b']);
  assert.deepEqual(toggleLessonCompletion(['a', 'b'], 'a'), ['b']);
});

test('evaluateQuizAnswer & scoreExam', () => {
  const quiz = IT.modules[0].lessons[0].quiz;
  assert.equal(evaluateQuizAnswer(quiz, quiz.correctIndex).isCorrect, true);
  assert.equal(evaluateQuizAnswer(quiz, (quiz.correctIndex + 1) % 4).isCorrect, false);

  const qs = IT.exams![0].questions;
  const all = Object.fromEntries(qs.map((q) => [q.id, q.correctIndex]));
  assert.equal(scoreExam(qs, all).score, 100);
  assert.equal(scoreExam(qs, {}).score, 0);
  const one = { [qs[0].id]: qs[0].correctIndex };
  assert.equal(scoreExam(qs, one).correct, 1);
});

test('kurikulum linear: modul → Tes 1 → Tes 2 → Ujian Akhir → proyek', () => {
  const flat = flattenCurriculum(buildCurriculum(IT));
  const kinds = flat.map((i) => i.kind);
  assert.equal(kinds.filter((k) => k === 'lesson').length, lessonIds(IT).length);
  const stages = flat.filter((i) => i.kind === 'exam').map((i) => IT.exams!.find((e) => e.id === i.id)!.stage);
  assert.deepEqual(stages, ['tes-1', 'tes-2', 'ujian-akhir']);
  const projectIdx = flat.findIndex((i) => i.kind === 'project');
  const finalIdx = flat.findIndex((i) => i.id === IT.exams!.find((e) => e.stage === 'ujian-akhir')!.id);
  assert.ok(projectIdx > finalIdx);
});

test('penguncian: tes butuh materi sebelumnya; ujian akhir butuh Tes 1 & 2; mode demo membuka semua', () => {
  const flat = flattenCurriculum(buildCurriculum(IT));
  const tes1 = flat.find((i) => i.id === IT.exams![0].id)!;
  assert.ok(getLockReason(IT, tes1, []));
  assert.equal(getLockReason(IT, tes1, [], true), null);

  const idx1 = flat.indexOf(tes1);
  const before = flat.slice(0, idx1).filter((i) => i.kind === 'lesson').map((i) => i.id);
  assert.equal(getLockReason(IT, tes1, before), null);

  const final = flat.find((i) => i.id === IT.exams![2].id)!;
  assert.ok(getLockReason(IT, final, lessonIds(IT)), 'ujian akhir terkunci sebelum Tes 1 & 2 lulus');
  assert.equal(getLockReason(IT, final, [...lessonIds(IT), IT.exams![0].id, IT.exams![1].id]), null);

  const proj = flat.find((i) => i.kind === 'project')!;
  assert.ok(getLockReason(IT, proj, lessonIds(IT)));
});

test('findNextItem & isCourseComplete', () => {
  assert.equal(findNextItem(IT, [])!.id, IT.modules[0].lessons[0].id);
  const everything = [...lessonIds(IT), ...IT.exams!.map((e) => e.id), projectItemId(IT)];
  assert.equal(isCourseComplete(IT, everything), true);
  assert.equal(isCourseComplete(IT, lessonIds(IT)), false);
  assert.equal(findNextItem(IT, everything), null);
});

test('streak, XP, dan level', () => {
  const today = new Date(2026, 11, 10);
  const d = (n: number) => dayKey(new Date(2026, 11, 10 - n));
  assert.equal(computeStreak([d(0), d(1), d(2), d(4)], today), 3);
  assert.equal(computeStreak([d(1), d(2)], today), 2, 'streak tetap hidup jika kemarin aktif');
  assert.equal(computeStreak([d(3)], today), 0);

  const xp = computeXp({ completed: [IT.modules[0].lessons[0].id, IT.exams![0].id], quizCorrectCount: 2, projects: {} }, COURSES);
  assert.equal(xp, 20 + 100 + 10);
  assert.equal(levelFromXp(0).name, 'Pemula');
  assert.ok(levelFromXp(500).level >= 3);
});

test('validateAdvisorForm menolak input buruk dan menerima data valid', () => {
  const bad = validateAdvisorForm({ name: '', email: 'x', discipline: '', goal: 'pendek' });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name && bad.errors.email && bad.errors.discipline && bad.errors.goal);
  const ok = validateAdvisorForm({ name: 'Sari Dewi', email: 'sari@contoh.id', discipline: 'Fisika', goal: 'Memahami dinamika untuk ujian masuk.' });
  assert.equal(ok.valid, true);
});
