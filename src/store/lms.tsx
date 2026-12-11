import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { COURSES } from '../data/mathesisData';
import type {
  CertificateRecord,
  DiscussionPost,
  ExamAttempt,
  ProjectSubmission,
} from '../types/lms';
import {
  computeStreak,
  computeXp,
  dayKey,
  levelFromXp,
  makeCertificateCode,
  toggleLessonCompletion,
} from '../utils/lmsLogic';

const KEY_V2 = 'mathesis_state_v2';
const LEGACY = {
  completed: 'mathesis_completed_lessons_v1',
  enrolled: 'mathesis_enrolled_courses_v1',
  notes: 'mathesis_lesson_notes_v1',
};

export interface LmsState {
  completed: string[];
  enrolled: string[];
  notes: Record<string, string>;
  examAttempts: Record<string, ExamAttempt[]>;
  bookmarks: string[];
  /** id soal → opsi yang dipilih (kuis sesi & latihan) */
  answers: Record<string, number>;
  discussions: Record<string, DiscussionPost[]>;
  projects: Record<string, ProjectSubmission>;
  activityDays: string[];
  lastItem: Record<string, string>;
  certificates: Record<string, CertificateRecord>;
  demoUnlock: boolean;
  profileName: string;
}

const EMPTY: LmsState = {
  completed: [],
  enrolled: ['course-it'],
  notes: {},
  examAttempts: {},
  bookmarks: [],
  answers: {},
  discussions: {},
  projects: {},
  activityDays: [],
  lastItem: {},
  certificates: {},
  demoUnlock: false,
  profileName: '',
};

function readLegacy<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function load(): LmsState {
  if (typeof window === 'undefined') return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY_V2);
    if (raw) return { ...EMPTY, ...(JSON.parse(raw) as Partial<LmsState>) };
  } catch {
    /* abaikan data rusak */
  }
  // Migrasi dari versi 1
  return {
    ...EMPTY,
    completed: readLegacy<string[]>(LEGACY.completed, []),
    enrolled: readLegacy<string[]>(LEGACY.enrolled, ['course-it']),
    notes: readLegacy<Record<string, string>>(LEGACY.notes, {}),
  };
}

export interface LmsApi {
  state: LmsState;
  xp: number;
  level: ReturnType<typeof levelFromXp>;
  streak: number;
  toggleComplete: (id: string) => void;
  markComplete: (id: string) => void;
  toggleEnroll: (courseId: string) => void;
  enroll: (courseId: string) => void;
  setNote: (lessonId: string, text: string) => void;
  recordExam: (examId: string, attempt: ExamAttempt) => void;
  toggleBookmark: (lessonId: string) => void;
  answer: (questionId: string, index: number) => void;
  clearAnswers: (questionIds: string[]) => void;
  addPost: (lessonId: string, text: string) => void;
  likePost: (lessonId: string, postId: string) => void;
  replyPost: (lessonId: string, postId: string, text: string) => void;
  deletePost: (lessonId: string, postId: string) => void;
  saveProject: (courseId: string, patch: Partial<ProjectSubmission>) => void;
  submitProject: (courseId: string, projectItemId: string, score: number) => void;
  issueCertificate: (courseId: string, name: string) => CertificateRecord;
  setLastItem: (courseId: string, itemId: string) => void;
  setDemoUnlock: (v: boolean) => void;
  setProfileName: (name: string) => void;
  resetAll: () => void;
}

const LmsContext = createContext<LmsApi | null>(null);

export function LmsProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LmsState>(load);

  useEffect(() => {
    try {
      window.localStorage.setItem(KEY_V2, JSON.stringify(state));
    } catch {
      /* kuota penuh / mode privat */
    }
  }, [state]);

  const touch = (s: LmsState): LmsState => {
    const today = dayKey();
    return s.activityDays.includes(today)
      ? s
      : { ...s, activityDays: [...s.activityDays, today].slice(-400) };
  };

  const api = useMemo<LmsApi>(() => {
    const upd = (fn: (s: LmsState) => LmsState, active = true) =>
      setState((s) => (active ? touch(fn(s)) : fn(s)));

    return {
      state,
      xp: 0,
      level: levelFromXp(0),
      streak: 0,
      toggleComplete: (id) =>
        upd((s) => ({ ...s, completed: toggleLessonCompletion(s.completed, id) })),
      markComplete: (id) =>
        upd((s) => (s.completed.includes(id) ? s : { ...s, completed: [...s.completed, id] })),
      toggleEnroll: (courseId) =>
        upd((s) => ({
          ...s,
          enrolled: s.enrolled.includes(courseId)
            ? s.enrolled.filter((x) => x !== courseId)
            : [...s.enrolled, courseId],
        })),
      enroll: (courseId) =>
        upd((s) =>
          s.enrolled.includes(courseId) ? s : { ...s, enrolled: [...s.enrolled, courseId] }
        ),
      setNote: (lessonId, text) =>
        upd((s) => ({ ...s, notes: { ...s.notes, [lessonId]: text } }), false),
      recordExam: (examId, attempt) =>
        upd((s) => ({
          ...s,
          examAttempts: {
            ...s.examAttempts,
            [examId]: [...(s.examAttempts[examId] ?? []), attempt].slice(-12),
          },
          completed:
            attempt.passed && !s.completed.includes(examId)
              ? [...s.completed, examId]
              : s.completed,
        })),
      toggleBookmark: (lessonId) =>
        upd(
          (s) => ({
            ...s,
            bookmarks: s.bookmarks.includes(lessonId)
              ? s.bookmarks.filter((x) => x !== lessonId)
              : [...s.bookmarks, lessonId],
          }),
          false
        ),
      answer: (qid, index) =>
        upd((s) => (qid in s.answers ? s : { ...s, answers: { ...s.answers, [qid]: index } })),
      clearAnswers: (ids) =>
        upd((s) => {
          const next = { ...s.answers };
          ids.forEach((id) => delete next[id]);
          return { ...s, answers: next };
        }, false),
      addPost: (lessonId, text) =>
        upd((s) => ({
          ...s,
          discussions: {
            ...s.discussions,
            [lessonId]: [
              {
                id: `p-${Date.now()}`,
                author: s.profileName || 'Kamu',
                text,
                at: new Date().toISOString(),
                likes: 0,
                isMe: true,
              },
              ...(s.discussions[lessonId] ?? []),
            ],
          },
        })),
      likePost: (lessonId, postId) =>
        upd(
          (s) => ({
            ...s,
            discussions: {
              ...s.discussions,
              [lessonId]: (s.discussions[lessonId] ?? []).map((p) =>
                p.id === postId
                  ? {
                      ...p,
                      likedByMe: !p.likedByMe,
                      likes: p.likes + (p.likedByMe ? -1 : 1),
                    }
                  : p
              ),
            },
          }),
          false
        ),
      replyPost: (lessonId, postId, text) =>
        upd((s) => ({
          ...s,
          discussions: {
            ...s.discussions,
            [lessonId]: (s.discussions[lessonId] ?? []).map((p) =>
              p.id === postId
                ? {
                    ...p,
                    replies: [
                      ...(p.replies ?? []),
                      {
                        id: `r-${Date.now()}`,
                        author: s.profileName || 'Kamu',
                        text,
                        at: new Date().toISOString(),
                        isMe: true,
                      },
                    ],
                  }
                : p
            ),
          },
        })),
      deletePost: (lessonId, postId) =>
        upd(
          (s) => ({
            ...s,
            discussions: {
              ...s.discussions,
              [lessonId]: (s.discussions[lessonId] ?? []).filter((p) => p.id !== postId),
            },
          }),
          false
        ),
      saveProject: (courseId, patch) =>
        upd(
          (s) => ({
            ...s,
            projects: {
              ...s.projects,
              [courseId]: {
                ...(s.projects[courseId] ?? { link: '', note: '', checked: [] }),
                ...patch,
              },
            },
          }),
          false
        ),
      submitProject: (courseId, projectItemId, score) =>
        upd((s) => ({
          ...s,
          projects: {
            ...s.projects,
            [courseId]: {
              ...(s.projects[courseId] ?? { link: '', note: '', checked: [] }),
              submittedAt: new Date().toISOString(),
              score,
            },
          },
          completed: s.completed.includes(projectItemId)
            ? s.completed
            : [...s.completed, projectItemId],
        })),
      issueCertificate: (courseId, name) => {
        const at = new Date().toISOString();
        const rec: CertificateRecord = {
          code: makeCertificateCode(courseId, name, at.slice(0, 10)),
          issuedAt: at,
          name,
        };
        setState((s) => ({
          ...s,
          profileName: name,
          certificates: { ...s.certificates, [courseId]: rec },
        }));
        return rec;
      },
      setLastItem: (courseId, itemId) =>
        upd((s) => ({ ...s, lastItem: { ...s.lastItem, [courseId]: itemId } }), false),
      setDemoUnlock: (v) => upd((s) => ({ ...s, demoUnlock: v }), false),
      setProfileName: (name) => upd((s) => ({ ...s, profileName: name }), false),
      resetAll: () => {
        setState({ ...EMPTY });
      },
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  const derived = useMemo(() => {
    const quizCorrectCount = COURSES.flatMap((c) =>
      c.modules.flatMap((m) =>
        m.lessons.flatMap((l) => [l.quiz, ...(l.practice ?? [])])
      )
    ).filter((q) => state.answers[q.id] === q.correctIndex).length;
    const xp = computeXp(
      { completed: state.completed, quizCorrectCount, projects: state.projects },
      COURSES
    );
    return { xp, level: levelFromXp(xp), streak: computeStreak(state.activityDays) };
  }, [state]);

  const value = useMemo<LmsApi>(() => ({ ...api, ...derived }), [api, derived]);

  return <LmsContext.Provider value={value}>{children}</LmsContext.Provider>;
}

export function useLms(): LmsApi {
  const ctx = useContext(LmsContext);
  if (!ctx) throw new Error('useLms harus dipakai di dalam <LmsProvider>');
  return ctx;
}
