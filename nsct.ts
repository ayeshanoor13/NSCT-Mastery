export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;

export const DIFFICULTY_LABELS: Record<DifficultyLevel, string> = {
  1: 'Foundation',
  2: 'Intermediate',
  3: 'Advanced',
  4: 'Expert',
  5: 'Challenge',
};

export interface StudyResource {
  id: string;
  subjectId: string;
  topicId: string;
  title: string;
  provider: string;
  resourceType: 'video' | 'documentation';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  url: string;
  isCustom?: boolean;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface TopicStudyContent {
  summary: string;
  definitions: { term: string; definition: string }[];
  coreConcepts: string[];
  advancedConcepts: string[];
  practicalExample: {
    title: string;
    description: string;
    code?: string;
    language?: string;
  };
  formulasAndDetails: string[];
  comparisonTable?: ComparisonTable;
  diagramType?: 'flowchart' | 'osi' | 'tree' | 'acid' | 'process_states' | 'sdlc' | 'bias_variance' | 'cia_triad' | 'memory_hierarchy' | 'http_cycle';
  commonMisconceptions: string[];
  examKeyPoints: string[];
  studyOrder: {
    studyFirst: string;
    dependencies: string;
    memorize: string;
    understandPractically: string;
    frequentlyConfused: string;
    numericalPractice: string;
  };
}

export interface SyllabusTopic {
  id: string;
  subjectId: string;
  order: number;
  title: string;
  subtopics: string[];
  studyContent: TopicStudyContent;
  resources: StudyResource[];
}

export interface SyllabusSubject {
  id: string;
  code: string;
  name: string;
  shortName: string;
  weightage: number;
  mockQuestionCount: number;
  description: string;
  focusNote: string;
  topics: SyllabusTopic[];
}

export type QuestionType = 'conceptual' | 'application' | 'advanced' | 'expert';

export interface McqQuestion {
  id: string;
  subjectId: string;
  topicId: string;
  difficulty: DifficultyLevel;
  questionType?: QuestionType;
  concept: string;
  statement: string;
  codeSnippet?: string;
  codeLanguage?: 'cpp' | 'java' | 'python' | 'sql' | 'javascript' | 'html' | 'css' | 'pseudocode';
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  wrongOptionExplanations: [string, string, string, string];
  isScenario?: boolean;
  isNumerical?: boolean;
  isCustom?: boolean;
}

export function inferQuestionType(q: McqQuestion): QuestionType {
  if (q.questionType) return q.questionType;
  if (q.difficulty >= 5) return 'expert';
  if (q.difficulty === 4) return 'advanced';
  if (q.isScenario || q.isNumerical || q.codeSnippet || q.difficulty === 3) return 'application';
  return 'conceptual';
}

export type DegreeProgram =
  | 'BS Computer Science'
  | 'BS Software Engineering'
  | 'BS Information Technology'
  | 'BS Artificial Intelligence'
  | 'BS Data Science'
  | 'Other Computing';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  university?: string;
  degreeProgram: DegreeProgram;
  semester?: string;
  targetExamDate?: string;
  themePreference: 'light' | 'dark';
  studyStreakDays: number;
  lastStudyDate?: string;
  totalStudySeconds: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TopicProgressRecord {
  id: string;
  userId: string;
  subjectId: string;
  topicId: string;
  completed: boolean;
  notesRead: boolean;
  studySeconds: number;
  completedAt?: string;
  updatedAt?: unknown;
}

export interface SubjectBreakdownItem {
  total: number;
  correct: number;
  wrong: number;
  unattempted: number;
  accuracy: number;
}

export interface PracticeSessionRecord {
  id: string;
  userId: string;
  mode: string;
  subjectId?: string;
  topicId?: string;
  difficultyFilter?: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unattemptedCount: number;
  timeSpentSeconds: number;
  subjectBreakdown?: Record<string, SubjectBreakdownItem>;
  difficultyBreakdown?: Record<string, { total: number; correct: number }>;
  createdAt?: unknown;
  createdAtIso?: string;
}

export interface MockExamRecord {
  id: string;
  userId: string;
  status: 'in_progress' | 'completed';
  totalQuestions: number;
  durationMinutes: number;
  score: number;
  percentage: number;
  correctCount: number;
  wrongCount: number;
  unattemptedCount: number;
  timeConsumedSeconds: number;
  performanceTier?: string;
  subjectBreakdown?: Record<string, SubjectBreakdownItem>;
  topicBreakdown?: Record<string, SubjectBreakdownItem>;
  questionIds?: string[];
  answers?: Record<string, number>;
  markedForReview?: string[];
  startedAt?: unknown;
  completedAt?: string;
}

export interface BookmarkRecord {
  id: string;
  userId: string;
  questionId: string;
  subjectId: string;
  topicId: string;
  note?: string;
  createdAt?: unknown;
}

export interface MistakeRecord {
  id: string;
  userId: string;
  questionId: string;
  subjectId: string;
  topicId: string;
  lastWrongOption: number;
  correctOption: number;
  failedAttempts: number;
  masteryStatus: 'needs_review' | 'practiced' | 'mastered';
  nextReviewAt?: string;
  lastRevisionAt?: unknown;
  lastRevisionIso?: string;
}

export interface ExamBlueprintConfig {
  totalQuestions: number;
  durationMinutes: number;
  weights: Record<string, number>;
  updatedBy?: string;
  updatedAt?: unknown;
}

export type AppRoute =
  | { page: 'landing' }
  | { page: 'login' }
  | { page: 'register' }
  | { page: 'dashboard' }
  | { page: 'syllabus' }
  | { page: 'subject'; subjectId: string }
  | { page: 'topic'; topicId: string }
  | { page: 'resources' }
  | { page: 'practice'; preset?: 'standard' | 'advanced' | 'expert' | 'mistakes' | 'bookmarks' | 'weak'; subjectId?: string; topicId?: string }
  | { page: 'mock-exam' }
  | { page: 'results'; examId: string }
  | { page: 'analytics' }
  | { page: 'revision' }
  | { page: 'bookmarks' }
  | { page: 'mistakes' }
  | { page: 'profile' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'admin' };
