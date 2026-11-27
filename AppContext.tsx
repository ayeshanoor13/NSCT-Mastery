import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { auth, googleAuthProvider } from '../lib/firebase';
import {
  ALL_BUILT_IN_RESOURCES,
  ALL_TOPICS,
  DEFAULT_EXAM_BLUEPRINT,
  SUBJECT_BY_ID,
  SYLLABUS_SUBJECTS,
  TOPIC_BY_ID,
} from '../data/syllabus';
import { BUILT_IN_QUESTIONS, generateMockExamQuestions } from '../data/questions';
import {
  checkIsAdminUser,
  createMockExamAttempt,
  createPracticeSession,
  ensureUserProfile,
  recordMistakeDoc,
  subscribeBookmarks,
  subscribeCustomQuestions,
  subscribeCustomResources,
  subscribeExamConfig,
  subscribeMistakes,
  subscribeMockExams,
  subscribePracticeSessions,
  subscribeTopicProgress,
  subscribeUserProfile,
  toggleBookmarkDoc,
  updateMistakeStatusDoc,
  updateMockExamProgress,
  updateUserProfileDoc,
  upsertTopicProgress,
} from '../services/firestoreService';
import type {
  AppRoute,
  BookmarkRecord,
  DegreeProgram,
  ExamBlueprintConfig,
  McqQuestion,
  MistakeRecord,
  MockExamRecord,
  PracticeSessionRecord,
  StudyResource,
  SubjectBreakdownItem,
  TopicProgressRecord,
  UserProfile,
} from '../types/nsct';

interface GuestState {
  themePreference: 'light' | 'dark';
  topicProgress: TopicProgressRecord[];
  practiceSessions: PracticeSessionRecord[];
  mockExams: MockExamRecord[];
  bookmarks: BookmarkRecord[];
  mistakes: MistakeRecord[];
}

const GUEST_STORAGE_KEY = 'nsct_mastery_guest_v1';

const DEFAULT_GUEST_STATE: GuestState = {
  themePreference: 'light',
  topicProgress: [],
  practiceSessions: [],
  mockExams: [],
  bookmarks: [],
  mistakes: [],
};

function loadGuestState(): GuestState {
  try {
    const raw = localStorage.getItem(GUEST_STORAGE_KEY);
    if (!raw) return DEFAULT_GUEST_STATE;
    return { ...DEFAULT_GUEST_STATE, ...(JSON.parse(raw) as Partial<GuestState>) };
  } catch {
    return DEFAULT_GUEST_STATE;
  }
}

function saveGuestState(state: GuestState) {
  try {
    localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

function routeToHash(route: AppRoute): string {
  switch (route.page) {
    case 'landing':
      return '#/';
    case 'subject':
      return `#/subject/${route.subjectId}`;
    case 'topic':
      return `#/topic/${route.topicId}`;
    case 'results':
      return `#/results/${route.examId}`;
    case 'practice': {
      const qs = new URLSearchParams();
      if (route.preset) qs.set('preset', route.preset);
      if (route.subjectId) qs.set('subject', route.subjectId);
      if (route.topicId) qs.set('topic', route.topicId);
      const qStr = qs.toString();
      return qStr ? `#/practice?${qStr}` : '#/practice';
    }
    default:
      return `#/${route.page}`;
  }
}

function hashToRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#\/?/, '');
  if (!cleaned) return { page: 'landing' };
  const [pathPart, queryPart] = cleaned.split('?');
  const parts = pathPart.split('/').filter(Boolean);
  const head = parts[0];

  if (head === 'subject' && parts[1] && SUBJECT_BY_ID[parts[1]]) {
    return { page: 'subject', subjectId: parts[1] };
  }
  if (head === 'topic' && parts[1] && TOPIC_BY_ID[parts[1]]) {
    return { page: 'topic', topicId: parts[1] };
  }
  if (head === 'results' && parts[1]) {
    return { page: 'results', examId: parts[1] };
  }
  if (head === 'practice') {
    const params = new URLSearchParams(queryPart || '');
    const preset = params.get('preset') as
      | 'standard'
      | 'advanced'
      | 'expert'
      | 'mistakes'
      | 'bookmarks'
      | 'weak'
      | null;
    const subjectId = params.get('subject') || undefined;
    const topicId = params.get('topic') || undefined;
    return {
      page: 'practice',
      preset: preset || undefined,
      subjectId,
      topicId,
    };
  }
  const simplePages = new Set([
    'landing',
    'login',
    'register',
    'dashboard',
    'syllabus',
    'resources',
    'mock-exam',
    'analytics',
    'revision',
    'bookmarks',
    'mistakes',
    'profile',
    'about',
    'contact',
    'admin',
  ]);
  if (simplePages.has(head)) {
    return { page: head } as AppRoute;
  }
  return { page: 'landing' };
}

export interface ComputedAnalytics {
  completedTopicsCount: number;
  totalTopicsCount: number;
  overallCompletionPct: number;
  totalQuestionsSolved: number;
  totalCorrect: number;
  overallAccuracy: number;
  totalStudySeconds: number;
  avgTimePerQuestionSec: number;
  subjectStats: {
    subjectId: string;
    name: string;
    shortName: string;
    weightage: number;
    topicsCompleted: number;
    topicsTotal: number;
    questionsAnswered: number;
    correct: number;
    accuracy: number;
  }[];
  difficultyStats: {
    difficulty: number;
    label: string;
    total: number;
    correct: number;
    accuracy: number;
  }[];
  weakSubjects: string[];
  strongSubjects: string[];
  dueMistakesCount: number;
  recommendations: { title: string; reason: string; route: AppRoute }[];
}

interface AppContextValue {
  route: AppRoute;
  navigate: (next: AppRoute) => void;
  firebaseUser: User | null;
  authLoading: boolean;
  isAdmin: boolean;
  userProfile: UserProfile | null;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (updates: {
    displayName?: string;
    university?: string;
    degreeProgram?: DegreeProgram;
    semester?: string;
    targetExamDate?: string;
    themePreference?: 'light' | 'dark';
  }) => Promise<void>;
  allQuestions: McqQuestion[];
  questionById: Record<string, McqQuestion>;
  allResources: StudyResource[];
  examConfig: ExamBlueprintConfig;
  topicProgress: TopicProgressRecord[];
  practiceSessions: PracticeSessionRecord[];
  mockExams: MockExamRecord[];
  bookmarks: BookmarkRecord[];
  mistakes: MistakeRecord[];
  toggleTopicCompletion: (subjectId: string, topicId: string, addSeconds?: number) => Promise<void>;
  markTopicRead: (subjectId: string, topicId: string, addSeconds?: number) => Promise<void>;
  toggleBookmark: (question: McqQuestion) => Promise<void>;
  recordAnswerOutcome: (question: McqQuestion, selectedIndex: number) => Promise<void>;
  savePracticeResult: (
    payload: Omit<PracticeSessionRecord, 'id' | 'userId' | 'createdAt' | 'createdAtIso'>
  ) => Promise<string>;
  startMockExam: () => Promise<{ examId: string; questions: McqQuestion[] }>;
  saveMockExamSnapshot: (
    examId: string,
    updates: Partial<MockExamRecord>
  ) => Promise<void>;
  updateMistakeMastery: (
    questionId: string,
    status: 'needs_review' | 'practiced' | 'mastered'
  ) => Promise<void>;
  analytics: ComputedAnalytics;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? hashToRoute(window.location.hash) : { page: 'landing' }
  );
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  const [guestState, setGuestState] = useState<GuestState>(() => loadGuestState());
  const [cloudTopicProgress, setCloudTopicProgress] = useState<TopicProgressRecord[]>([]);
  const [cloudPracticeSessions, setCloudPracticeSessions] = useState<PracticeSessionRecord[]>([]);
  const [cloudMockExams, setCloudMockExams] = useState<MockExamRecord[]>([]);
  const [cloudBookmarks, setCloudBookmarks] = useState<BookmarkRecord[]>([]);
  const [cloudMistakes, setCloudMistakes] = useState<MistakeRecord[]>([]);

  const [customQuestions, setCustomQuestions] = useState<McqQuestion[]>([]);
  const [customResources, setCustomResources] = useState<StudyResource[]>([]);
  const [cloudExamConfig, setCloudExamConfig] = useState<ExamBlueprintConfig | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3500);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const navigate = useCallback((next: AppRoute) => {
    setRoute(next);
    const nextHash = routeToHash(next);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(hashToRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Public curriculum extensions + exam config listeners
  useEffect(() => {
    const unsubQ = subscribeCustomQuestions(setCustomQuestions);
    const unsubR = subscribeCustomResources(setCustomResources);
    const unsubC = subscribeExamConfig(setCloudExamConfig);
    return () => {
      unsubQ();
      unsubR();
      unsubC();
    };
  }, []);

  // Auth state & user-scoped subscriptions
  useEffect(() => {
    let unsubs: (() => void)[] = [];
    const unsubAuth = onAuthStateChanged(auth, async (user) => {
      unsubs.forEach((u) => u());
      unsubs = [];
      setFirebaseUser(user);
      if (!user) {
        setUserProfile(null);
        setIsAdmin(false);
        setCloudTopicProgress([]);
        setCloudPracticeSessions([]);
        setCloudMockExams([]);
        setCloudBookmarks([]);
        setCloudMistakes([]);
        setAuthLoading(false);
        return;
      }

      try {
        const [adminFlag, profile] = await Promise.all([
          checkIsAdminUser(user.uid, user.email),
          ensureUserProfile({
            uid: user.uid,
            email: user.email || '',
            displayName: user.displayName || 'NSCT Student',
          }),
        ]);
        setIsAdmin(adminFlag);
        setUserProfile(profile);

        unsubs = [
          subscribeUserProfile(user.uid, setUserProfile),
          subscribeTopicProgress(user.uid, setCloudTopicProgress),
          subscribePracticeSessions(user.uid, setCloudPracticeSessions),
          subscribeMockExams(user.uid, setCloudMockExams),
          subscribeBookmarks(user.uid, setCloudBookmarks),
          subscribeMistakes(user.uid, setCloudMistakes),
        ];
      } catch (err) {
        console.error('Error initializing signed-in user state:', err);
      } finally {
        setAuthLoading(false);
      }
    });
    return () => {
      unsubAuth();
      unsubs.forEach((u) => u());
    };
  }, []);

  const theme: 'light' | 'dark' = firebaseUser
    ? userProfile?.themePreference || guestState.themePreference
    : guestState.themePreference;

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setGuestState((prev) => {
      const updated = { ...prev, themePreference: nextTheme as 'light' | 'dark' };
      saveGuestState(updated);
      return updated;
    });
    if (firebaseUser) {
      void updateUserProfileDoc(firebaseUser.uid, { themePreference: nextTheme });
    }
  }, [theme, firebaseUser]);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleAuthProvider);
    showToast('Signed in successfully.');
  }, [showToast]);

  const logout = useCallback(async () => {
    await signOut(auth);
    showToast('Signed out.');
    navigate({ page: 'landing' });
  }, [navigate, showToast]);

  const updateProfile = useCallback(
    async (updates: {
      displayName?: string;
      university?: string;
      degreeProgram?: DegreeProgram;
      semester?: string;
      targetExamDate?: string;
      themePreference?: 'light' | 'dark';
    }) => {
      if (updates.themePreference) {
        setGuestState((prev) => {
          const updated = { ...prev, themePreference: updates.themePreference! };
          saveGuestState(updated);
          return updated;
        });
      }
      if (!firebaseUser) {
        showToast('Sign in with Google to sync profile fields to cloud.');
        return;
      }
      await updateUserProfileDoc(firebaseUser.uid, updates);
      showToast('Profile settings saved.');
    },
    [firebaseUser, showToast]
  );

  const topicProgress = firebaseUser ? cloudTopicProgress : guestState.topicProgress;
  const practiceSessions = firebaseUser ? cloudPracticeSessions : guestState.practiceSessions;
  const mockExams = firebaseUser ? cloudMockExams : guestState.mockExams;
  const bookmarks = firebaseUser ? cloudBookmarks : guestState.bookmarks;
  const mistakes = firebaseUser ? cloudMistakes : guestState.mistakes;

  const allQuestions = useMemo(
    () => [...BUILT_IN_QUESTIONS, ...customQuestions],
    [customQuestions]
  );

  const questionById = useMemo(
    () => Object.fromEntries(allQuestions.map((q) => [q.id, q])),
    [allQuestions]
  );

  const allResources = useMemo(
    () => [...ALL_BUILT_IN_RESOURCES, ...customResources],
    [customResources]
  );

  const examConfig: ExamBlueprintConfig = useMemo(
    () => cloudExamConfig || DEFAULT_EXAM_BLUEPRINT,
    [cloudExamConfig]
  );

  const touchStudyActivity = useCallback(
    async (addedSeconds: number) => {
      if (!firebaseUser || !userProfile) return;
      const today = new Date().toISOString().slice(0, 10);
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      let nextStreak = userProfile.studyStreakDays || 0;
      if (userProfile.lastStudyDate === today) {
        nextStreak = Math.max(1, nextStreak);
      } else if (userProfile.lastStudyDate === yesterday) {
        nextStreak = nextStreak + 1;
      } else {
        nextStreak = 1;
      }
      await updateUserProfileDoc(firebaseUser.uid, {
        studyStreakDays: nextStreak,
        lastStudyDate: today,
        totalStudySeconds: (userProfile.totalStudySeconds || 0) + Math.max(0, Math.round(addedSeconds)),
      });
    },
    [firebaseUser, userProfile]
  );

  const toggleTopicCompletion = useCallback(
    async (subjectId: string, topicId: string, addSeconds = 60) => {
      const existing = topicProgress.find((t) => t.topicId === topicId);
      const nextCompleted = !existing?.completed;
      if (firebaseUser) {
        await upsertTopicProgress({
          uid: firebaseUser.uid,
          subjectId,
          topicId,
          completed: nextCompleted,
          notesRead: true,
          studySeconds: (existing?.studySeconds || 0) + addSeconds,
          existing,
        });
        await touchStudyActivity(addSeconds);
      } else {
        setGuestState((prev) => {
          const rest = prev.topicProgress.filter((t) => t.topicId !== topicId);
          const nextRec: TopicProgressRecord = {
            id: `guest_${topicId}`,
            userId: 'guest',
            subjectId,
            topicId,
            completed: nextCompleted,
            notesRead: true,
            studySeconds: (existing?.studySeconds || 0) + addSeconds,
            completedAt: nextCompleted ? new Date().toISOString() : existing?.completedAt,
          };
          const updated = { ...prev, topicProgress: [...rest, nextRec] };
          saveGuestState(updated);
          return updated;
        });
      }
      showToast(nextCompleted ? 'Topic marked as completed.' : 'Topic marked as incomplete.');
    },
    [topicProgress, firebaseUser, touchStudyActivity, showToast]
  );

  const markTopicRead = useCallback(
    async (subjectId: string, topicId: string, addSeconds = 30) => {
      const existing = topicProgress.find((t) => t.topicId === topicId);
      if (firebaseUser) {
        await upsertTopicProgress({
          uid: firebaseUser.uid,
          subjectId,
          topicId,
          completed: Boolean(existing?.completed),
          notesRead: true,
          studySeconds: (existing?.studySeconds || 0) + addSeconds,
          existing,
        });
      } else {
        setGuestState((prev) => {
          const rest = prev.topicProgress.filter((t) => t.topicId !== topicId);
          const nextRec: TopicProgressRecord = {
            id: `guest_${topicId}`,
            userId: 'guest',
            subjectId,
            topicId,
            completed: Boolean(existing?.completed),
            notesRead: true,
            studySeconds: (existing?.studySeconds || 0) + addSeconds,
            completedAt: existing?.completedAt,
          };
          const updated = { ...prev, topicProgress: [...rest, nextRec] };
          saveGuestState(updated);
          return updated;
        });
      }
    },
    [topicProgress, firebaseUser]
  );

  const toggleBookmark = useCallback(
    async (question: McqQuestion) => {
      const existing = bookmarks.some((b) => b.questionId === question.id);
      if (firebaseUser) {
        await toggleBookmarkDoc({
          uid: firebaseUser.uid,
          question,
          currentlyBookmarked: existing,
        });
      } else {
        setGuestState((prev) => {
          const nextBookmarks = existing
            ? prev.bookmarks.filter((b) => b.questionId !== question.id)
            : [
                ...prev.bookmarks,
                {
                  id: `guest_${question.id}`,
                  userId: 'guest',
                  questionId: question.id,
                  subjectId: question.subjectId,
                  topicId: question.topicId,
                },
              ];
          const updated = { ...prev, bookmarks: nextBookmarks };
          saveGuestState(updated);
          return updated;
        });
      }
      showToast(existing ? 'Removed from bookmarks.' : 'Saved to bookmarks.');
    },
    [bookmarks, firebaseUser, showToast]
  );

  const recordAnswerOutcome = useCallback(
    async (question: McqQuestion, selectedIndex: number) => {
      const isCorrect = selectedIndex === question.correctIndex;
      const existingMistake = mistakes.find((m) => m.questionId === question.id);

      if (firebaseUser) {
        if (!isCorrect) {
          await recordMistakeDoc({
            uid: firebaseUser.uid,
            question,
            wrongOption: selectedIndex,
            existing: existingMistake,
          });
        } else if (existingMistake && existingMistake.masteryStatus === 'needs_review') {
          await updateMistakeStatusDoc({
            uid: firebaseUser.uid,
            questionId: question.id,
            masteryStatus: 'practiced',
          });
        }
      } else {
        setGuestState((prev) => {
          const rest = prev.mistakes.filter((m) => m.questionId !== question.id);
          let nextMistakes = prev.mistakes;
          if (!isCorrect) {
            const rec: MistakeRecord = {
              id: `guest_${question.id}`,
              userId: 'guest',
              questionId: question.id,
              subjectId: question.subjectId,
              topicId: question.topicId,
              lastWrongOption: selectedIndex,
              correctOption: question.correctIndex,
              failedAttempts: (existingMistake?.failedAttempts || 0) + 1,
              masteryStatus: 'needs_review',
              nextReviewAt: new Date(Date.now() + 2 * 86400000).toISOString(),
              lastRevisionIso: new Date().toISOString(),
            };
            nextMistakes = [...rest, rec];
          } else if (existingMistake && existingMistake.masteryStatus === 'needs_review') {
            nextMistakes = [
              ...rest,
              {
                ...existingMistake,
                masteryStatus: 'practiced',
                nextReviewAt: new Date(Date.now() + 4 * 86400000).toISOString(),
                lastRevisionIso: new Date().toISOString(),
              },
            ];
          }
          const updated = { ...prev, mistakes: nextMistakes };
          saveGuestState(updated);
          return updated;
        });
      }
    },
    [mistakes, firebaseUser]
  );

  const savePracticeResult = useCallback(
    async (
      payload: Omit<PracticeSessionRecord, 'id' | 'userId' | 'createdAt' | 'createdAtIso'>
    ) => {
      if (firebaseUser) {
        const id = await createPracticeSession(firebaseUser.uid, payload);
        await touchStudyActivity(payload.timeSpentSeconds);
        return id;
      }
      const id = `guest_ps_${Date.now()}`;
      setGuestState((prev) => {
        const rec: PracticeSessionRecord = {
          ...payload,
          id,
          userId: 'guest',
          createdAtIso: new Date().toISOString(),
        };
        const updated = { ...prev, practiceSessions: [rec, ...prev.practiceSessions] };
        saveGuestState(updated);
        return updated;
      });
      return id;
    },
    [firebaseUser, touchStudyActivity]
  );

  const startMockExam = useCallback(async () => {
    const questions = generateMockExamQuestions(allQuestions, examConfig);
    const questionIds = questions.map((q) => q.id);
    if (firebaseUser) {
      const examId = await createMockExamAttempt(firebaseUser.uid, {
        totalQuestions: questions.length,
        durationMinutes: examConfig.durationMinutes,
        questionIds,
      });
      return { examId, questions };
    }
    const examId = `guest_mock_${Date.now()}`;
    const newExam: MockExamRecord = {
      id: examId,
      userId: 'guest',
      status: 'in_progress',
      totalQuestions: questions.length,
      durationMinutes: examConfig.durationMinutes,
      score: 0,
      percentage: 0,
      correctCount: 0,
      wrongCount: 0,
      unattemptedCount: questions.length,
      timeConsumedSeconds: 0,
      questionIds,
      answers: {},
      markedForReview: [],
    };
    setGuestState((prev) => {
      const updated = { ...prev, mockExams: [newExam, ...prev.mockExams] };
      saveGuestState(updated);
      return updated;
    });
    return { examId, questions };
  }, [allQuestions, examConfig, firebaseUser]);

  const saveMockExamSnapshot = useCallback(
    async (examId: string, updates: Partial<MockExamRecord>) => {
      if (firebaseUser) {
        await updateMockExamProgress(examId, updates);
        if (updates.status === 'completed' && updates.timeConsumedSeconds) {
          await touchStudyActivity(updates.timeConsumedSeconds);
        }
      } else {
        setGuestState((prev) => {
          const nextExams = prev.mockExams.map((e) =>
            e.id === examId ? { ...e, ...updates } : e
          );
          const updated = { ...prev, mockExams: nextExams };
          saveGuestState(updated);
          return updated;
        });
      }
    },
    [firebaseUser, touchStudyActivity]
  );

  const updateMistakeMastery = useCallback(
    async (questionId: string, status: 'needs_review' | 'practiced' | 'mastered') => {
      if (firebaseUser) {
        await updateMistakeStatusDoc({
          uid: firebaseUser.uid,
          questionId,
          masteryStatus: status,
        });
      } else {
        setGuestState((prev) => {
          const nextMistakes = prev.mistakes.map((m) =>
            m.questionId === questionId
              ? {
                  ...m,
                  masteryStatus: status,
                  lastRevisionIso: new Date().toISOString(),
                }
              : m
          );
          const updated = { ...prev, mistakes: nextMistakes };
          saveGuestState(updated);
          return updated;
        });
      }
      showToast(`Mistake marked as ${status.replace('_', ' ')}.`);
    },
    [firebaseUser, showToast]
  );

  // Real data-driven analytics computed exclusively from actual user records
  const analytics: ComputedAnalytics = useMemo(() => {
    const completedTopicSet = new Set(
      topicProgress.filter((t) => t.completed).map((t) => t.topicId)
    );
    const completedTopicsCount = completedTopicSet.size;
    const totalTopicsCount = ALL_TOPICS.length;
    const overallCompletionPct = totalTopicsCount
      ? Math.round((completedTopicsCount / totalTopicsCount) * 100)
      : 0;

    let totalQuestionsSolved = 0;
    let totalCorrect = 0;
    let totalAttemptTimeSec = 0;

    const subjectAccum: Record<string, { answered: number; correct: number }> = {};
    const diffAccum: Record<number, { total: number; correct: number }> = {
      1: { total: 0, correct: 0 },
      2: { total: 0, correct: 0 },
      3: { total: 0, correct: 0 },
      4: { total: 0, correct: 0 },
      5: { total: 0, correct: 0 },
    };

    for (const s of practiceSessions) {
      totalQuestionsSolved += s.correctCount + s.wrongCount;
      totalCorrect += s.correctCount;
      totalAttemptTimeSec += s.timeSpentSeconds || 0;
      if (s.subjectBreakdown) {
        for (const [sid, b] of Object.entries(s.subjectBreakdown)) {
          if (!subjectAccum[sid]) subjectAccum[sid] = { answered: 0, correct: 0 };
          subjectAccum[sid].answered += b.correct + b.wrong;
          subjectAccum[sid].correct += b.correct;
        }
      }
      if (s.difficultyBreakdown) {
        for (const [dKey, b] of Object.entries(s.difficultyBreakdown)) {
          const dNum = Number(dKey);
          if (diffAccum[dNum]) {
            diffAccum[dNum].total += b.total;
            diffAccum[dNum].correct += b.correct;
          }
        }
      }
    }

    for (const m of mockExams.filter((x) => x.status === 'completed')) {
      totalQuestionsSolved += m.correctCount + m.wrongCount;
      totalCorrect += m.correctCount;
      totalAttemptTimeSec += m.timeConsumedSeconds || 0;
      if (m.subjectBreakdown) {
        for (const [sid, b] of Object.entries(m.subjectBreakdown)) {
          if (!subjectAccum[sid]) subjectAccum[sid] = { answered: 0, correct: 0 };
          subjectAccum[sid].answered += b.correct + b.wrong;
          subjectAccum[sid].correct += b.correct;
        }
      }
    }

    const overallAccuracy =
      totalQuestionsSolved > 0 ? Math.round((totalCorrect / totalQuestionsSolved) * 100) : 0;

    const topicTime = topicProgress.reduce((acc, t) => acc + (t.studySeconds || 0), 0);
    const totalStudySeconds =
      firebaseUser && userProfile?.totalStudySeconds
        ? userProfile.totalStudySeconds
        : topicTime + totalAttemptTimeSec;

    const avgTimePerQuestionSec =
      totalQuestionsSolved > 0 ? Math.round(totalAttemptTimeSec / totalQuestionsSolved) : 0;

    const subjectStats = SYLLABUS_SUBJECTS.map((subj) => {
      const done = subj.topics.filter((t) => completedTopicSet.has(t.id)).length;
      const acc = subjectAccum[subj.id] || { answered: 0, correct: 0 };
      const accuracy = acc.answered > 0 ? Math.round((acc.correct / acc.answered) * 100) : 0;
      return {
        subjectId: subj.id,
        name: subj.name,
        shortName: subj.shortName,
        weightage: subj.weightage,
        topicsCompleted: done,
        topicsTotal: subj.topics.length,
        questionsAnswered: acc.answered,
        correct: acc.correct,
        accuracy,
      };
    });

    const attemptedSubjects = subjectStats.filter((s) => s.questionsAnswered >= 3);
    const weakSubjects = [...attemptedSubjects]
      .filter((s) => s.accuracy < 65)
      .sort((a, b) => a.accuracy - b.accuracy)
      .slice(0, 3)
      .map((s) => s.subjectId);

    const strongSubjects = [...attemptedSubjects]
      .filter((s) => s.accuracy >= 70)
      .sort((a, b) => b.accuracy - a.accuracy)
      .slice(0, 3)
      .map((s) => s.subjectId);

    const DIFF_LABELS: Record<number, string> = {
      1: 'Foundation',
      2: 'Intermediate',
      3: 'Advanced',
      4: 'Expert',
      5: 'Challenge',
    };

    const difficultyStats = [1, 2, 3, 4, 5].map((lvl) => {
      const d = diffAccum[lvl];
      return {
        difficulty: lvl,
        label: DIFF_LABELS[lvl],
        total: d.total,
        correct: d.correct,
        accuracy: d.total > 0 ? Math.round((d.correct / d.total) * 100) : 0,
      };
    });

    const nowIso = new Date().toISOString();
    const dueMistakesCount = mistakes.filter(
      (m) => m.masteryStatus !== 'mastered' && (!m.nextReviewAt || m.nextReviewAt <= nowIso)
    ).length;

    const recommendations: { title: string; reason: string; route: AppRoute }[] = [];
    if (dueMistakesCount > 0) {
      recommendations.push({
        title: `Review ${dueMistakesCount} Mistake Notebook Item${dueMistakesCount > 1 ? 's' : ''}`,
        reason: 'Spaced repetition flags previously missed concepts due for active recall today.',
        route: { page: 'mistakes' },
      });
    }
    if (weakSubjects.length > 0) {
      const weakObj = SUBJECT_BY_ID[weakSubjects[0]];
      if (weakObj) {
        recommendations.push({
          title: `Strengthen ${weakObj.shortName}`,
          reason: `Accuracy in ${weakObj.name} (${weakObj.weightage}% exam weight) is currently below 65%.`,
          route: { page: 'practice', subjectId: weakObj.id },
        });
      }
    }
    const untouchedHighWeight = subjectStats
      .filter((s) => s.questionsAnswered === 0 && s.topicsCompleted === 0)
      .sort((a, b) => b.weightage - a.weightage)[0];
    if (untouchedHighWeight) {
      recommendations.push({
        title: `Start ${untouchedHighWeight.shortName} (${untouchedHighWeight.weightage}% Weight)`,
        reason: 'Highest-weighted competency with zero topics or MCQs attempted yet.',
        route: { page: 'subject', subjectId: untouchedHighWeight.subjectId },
      });
    }
    if (mockExams.filter((m) => m.status === 'completed').length === 0) {
      recommendations.push({
        title: 'Take a Baseline 100-Question Mock Exam',
        reason: 'Establish an initial NSCT benchmark across all 10 weighted competencies.',
        route: { page: 'mock-exam' },
      });
    }

    return {
      completedTopicsCount,
      totalTopicsCount,
      overallCompletionPct,
      totalQuestionsSolved,
      totalCorrect,
      overallAccuracy,
      totalStudySeconds,
      avgTimePerQuestionSec,
      subjectStats,
      difficultyStats,
      weakSubjects,
      strongSubjects,
      dueMistakesCount,
      recommendations: recommendations.slice(0, 3),
    };
  }, [topicProgress, practiceSessions, mockExams, mistakes, firebaseUser, userProfile]);

  const value: AppContextValue = {
    route,
    navigate,
    firebaseUser,
    authLoading,
    isAdmin,
    userProfile,
    theme,
    toggleTheme,
    signInWithGoogle,
    logout,
    updateProfile,
    allQuestions,
    questionById,
    allResources,
    examConfig,
    topicProgress,
    practiceSessions,
    mockExams,
    bookmarks,
    mistakes,
    toggleTopicCompletion,
    markTopicRead,
    toggleBookmark,
    recordAnswerOutcome,
    savePracticeResult,
    startMockExam,
    saveMockExamSnapshot,
    updateMistakeMastery,
    analytics,
    toastMessage,
    showToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

export function buildSubjectBreakdown(
  questions: McqQuestion[],
  answers: Record<string, number>
): Record<string, SubjectBreakdownItem> {
  const map: Record<string, SubjectBreakdownItem> = {};
  for (const q of questions) {
    if (!map[q.subjectId]) {
      map[q.subjectId] = { total: 0, correct: 0, wrong: 0, unattempted: 0, accuracy: 0 };
    }
    const entry = map[q.subjectId];
    entry.total += 1;
    const ans = answers[q.id];
    if (ans === undefined) {
      entry.unattempted += 1;
    } else if (ans === q.correctIndex) {
      entry.correct += 1;
    } else {
      entry.wrong += 1;
    }
  }
  for (const entry of Object.values(map)) {
    const attempted = entry.correct + entry.wrong;
    entry.accuracy = attempted > 0 ? Math.round((entry.correct / attempted) * 100) : 0;
  }
  return map;
}
