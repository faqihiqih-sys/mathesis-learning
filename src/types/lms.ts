export type CourseDiscipline =
  | 'All'
  | 'IT'
  | 'Fisika'
  | 'Kimia'
  | 'Matematika';

export type AppRoute =
  | { page: 'home' }
  | { page: 'courses'; discipline?: CourseDiscipline }
  | { page: 'course-detail'; slug: string; learn?: boolean; item?: string }
  | { page: 'about' }
  | { page: 'gallery' }
  | { page: 'journal'; slug?: string }
  | { page: 'admissions' }
  | { page: 'dashboard' };

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type SandboxMode =
  | 'complexity'
  | 'binary-search'
  | 'gradient'
  | 'projectile'
  | 'newton'
  | 'wave'
  | 'spring'
  | 'mole'
  | 'ph'
  | 'rate'
  | 'function'
  | 'derivative'
  | 'matrix'
  | 'eigen'
  | 'golden'
  | 'harmonic';

export interface SandboxConfig {
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  formulaLabel: string;
  mode: SandboxMode;
}

export interface KeyTerm {
  term: string;
  definition: string;
}

export interface WorkedExample {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface CodeSample {
  language: string;
  title: string;
  code: string;
}

export interface ProjectRubricItem {
  id: string;
  criterion: string;
  description: string;
  points: number;
}

export interface CourseProject {
  title: string;
  brief: string;
  deliverables: string[];
  rubric: ProjectRubricItem[];
}

export interface Lesson {
  id: string;
  title: string;
  durationMinutes: number;
  summary: string;
  keyEquation: string;
  readingSections: {
    heading: string;
    body: string;
  }[];
  quiz: QuizQuestion;
  sandbox?: SandboxConfig;
  objectives?: string[];
  keyTerms?: KeyTerm[];
  workedExample?: WorkedExample;
  code?: CodeSample;
  practice?: QuizQuestion[];
}

export type ExamStage = 'tes-1' | 'tes-2' | 'ujian-akhir';

export interface CourseExam {
  id: string;
  stage: ExamStage;
  title: string;
  subtitle: string;
  passingScore: number;
  durationMinutes: number;
  questions: QuizQuestion[];
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  faculty: string;
  location: string;
  discipline: Exclude<CourseDiscipline, 'All'>;
  level: string;
  durationWeeks: number;
  cohortSize: number;
  prerequisites: string;
  outcomes: string[];
  heroImage: string;
  previewFrames: string[];
  overview: string;
  instructor: {
    name: string;
    role: string;
    bio: string;
  };
  modules: CourseModule[];
  exams?: CourseExam[];
  glossary?: KeyTerm[];
  project?: CourseProject;
}

export interface DisciplinePillar {
  index: string;
  title: string;
  description: string;
  tags: string[];
  ctaLabel: string;
  image: string;
  targetDiscipline: CourseDiscipline;
}

export interface ScholarStory {
  id: string;
  location: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  date: string;
  readTime: string;
  category: string;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
}

export interface LearningSpaceItem {
  id: string;
  title: string;
  campus: string;
  discipline: string;
  capacity: string;
  description: string;
  image: string;
}

export interface TutorStructuredResponse {
  summary: string;
  derivationSteps: string[];
  keyTakeaway: string;
  followUpPrompts: string[];
}

export interface AdvisorFormInput {
  name: string;
  email: string;
  discipline: string;
  goal: string;
}

export interface ShowcaseCategoryItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  badgeText?: string;
  targetPath: string;
  heroImage: string;
  previewFrames: string[];
}

/* ───────── Classroom: kurikulum linear & status belajar ───────── */

export type CurriculumItemKind = 'lesson' | 'exam' | 'project' | 'glossary';

export interface CurriculumItem {
  kind: CurriculumItemKind;
  id: string;
  title: string;
  meta: string;
  moduleId?: string;
}

export interface CurriculumSection {
  id: string;
  title: string;
  kind: 'module' | 'exam' | 'capstone';
  items: CurriculumItem[];
}

export interface ExamAttempt {
  score: number;
  correct: number;
  total: number;
  passed: boolean;
  at: string;
  durationSec: number;
  answers: Record<string, number>;
}

export interface DiscussionPost {
  id: string;
  author: string;
  text: string;
  at: string;
  likes: number;
  likedByMe?: boolean;
  isMe?: boolean;
  replies?: { id: string; author: string; text: string; at: string; isMe?: boolean }[];
}

export interface ProjectSubmission {
  link: string;
  note: string;
  checked: string[];
  submittedAt?: string;
  score?: number;
}

export interface CertificateRecord {
  code: string;
  issuedAt: string;
  name: string;
}
