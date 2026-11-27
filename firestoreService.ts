import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from '../lib/firebase';
import {
  inferQuestionType,
  type BookmarkRecord,
  type DifficultyLevel,
  type ExamBlueprintConfig,
  type McqQuestion,
  type MistakeRecord,
  type MockExamRecord,
  type PracticeSessionRecord,
  type StudyResource,
  type TopicProgressRecord,
  type UserProfile,
} from '../types/nsct';

function stripUndefined<T extends Record<string, unknown>>(obj: T): Partial<T> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) {
      out[k] = v;
    }
  }
  return out as Partial<T>;
}

function toIsoString(val: unknown): string {
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

export async function checkIsAdminUser(uid: string, email?: string | null): Promise<boolean> {
  if (email && email.toLowerCase() === 'ayeshanoor13012005@gmail.com') {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function ensureUserProfile(params: {
  uid: string;
  email: string;
  displayName: string;
}): Promise<UserProfile> {
  const ref = doc(db, 'users', params.uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data() as UserProfile;
    }
    const newProfile = stripUndefined({
      uid: params.uid,
      displayName: (params.displayName || 'NSCT Student').slice(0, 120),
      email: params.email.slice(0, 180),
      degreeProgram: 'BS Computer Science' as const,
      themePreference: 'light' as const,
      studyStreakDays: 0,
      totalStudySeconds: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await setDoc(ref, newProfile);
    const createdSnap = await getDoc(ref);
    return createdSnap.data() as UserProfile;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `users/${params.uid}`);
  }
}

export async function updateUserProfileDoc(
  uid: string,
  updates: Partial<
    Pick<
      UserProfile,
      | 'displayName'
      | 'university'
      | 'degreeProgram'
      | 'semester'
      | 'targetExamDate'
      | 'themePreference'
      | 'studyStreakDays'
      | 'lastStudyDate'
      | 'totalStudySeconds'
    >
  >
): Promise<void> {
  const ref = doc(db, 'users', uid);
  try {
    await updateDoc(ref, {
      ...stripUndefined(updates),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `users/${uid}`);
  }
}

export function subscribeUserProfile(
  uid: string,
  onData: (profile: UserProfile | null) => void
): Unsubscribe {
  const ref = doc(db, 'users', uid);
  return onSnapshot(
    ref,
    (snap) => {
      onData(snap.exists() ? (snap.data() as UserProfile) : null);
    },
    (err) => handleFirestoreError(err, OperationType.GET, `users/${uid}`)
  );
}

export function subscribeTopicProgress(
  uid: string,
  onData: (items: TopicProgressRecord[]) => void
): Unsubscribe {
  const q = query(collection(db, 'topicProgress'), where('userId', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<TopicProgressRecord, 'id'>),
        }))
      );
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'topicProgress')
  );
}

export async function upsertTopicProgress(params: {
  uid: string;
  subjectId: string;
  topicId: string;
  completed: boolean;
  notesRead: boolean;
  studySeconds: number;
  existing?: TopicProgressRecord;
}): Promise<void> {
  const docId = `${params.uid}_${params.topicId}`.slice(0, 128);
  const ref = doc(db, 'topicProgress', docId);
  try {
    const completedAt = params.completed
      ? params.existing?.completedAt || new Date().toISOString()
      : params.existing?.completedAt;
    if (params.existing) {
      await updateDoc(
        ref,
        stripUndefined({
          completed: params.completed,
          notesRead: params.notesRead,
          studySeconds: Math.max(0, Math.round(params.studySeconds)),
          completedAt,
          updatedAt: serverTimestamp(),
        })
      );
    } else {
      await setDoc(
        ref,
        stripUndefined({
          userId: params.uid,
          subjectId: params.subjectId,
          topicId: params.topicId,
          completed: params.completed,
          notesRead: params.notesRead,
          studySeconds: Math.max(0, Math.round(params.studySeconds)),
          completedAt: params.completed ? new Date().toISOString() : undefined,
          updatedAt: serverTimestamp(),
        })
      );
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `topicProgress/${docId}`);
  }
}

export function subscribePracticeSessions(
  uid: string,
  onData: (items: PracticeSessionRecord[]) => void
): Unsubscribe {
  const q = query(
    collection(db, 'practiceSessions'),
    where('userId', '==', uid),
    orderBy('createdAt', 'desc')
  );
  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((d) => {
          const data = d.data() as Omit<PracticeSessionRecord, 'id'>;
          return {
            id: d.id,
            ...data,
            createdAtIso: toIsoString(data.createdAt),
          };
        })
      );
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'practiceSessions')
  );
}

export async function createPracticeSession(
  uid: string,
  payload: Omit<PracticeSessionRecord, 'id' | 'userId' | 'createdAt' | 'createdAtIso'>
): Promise<string> {
  const docId = `ps_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const ref = doc(db, 'practiceSessions', docId);
  try {
    await setDoc(
      ref,
      stripUndefined({
        userId: uid,
        mode: payload.mode.slice(0, 48),
        subjectId: payload.subjectId,
        topicId: payload.topicId,
        difficultyFilter: payload.difficultyFilter,
        totalQuestions: payload.totalQuestions,
        correctCount: payload.correctCount,
        wrongCount: payload.wrongCount,
        unattemptedCount: payload.unattemptedCount,
        timeSpentSeconds: Math.max(0, Math.round(payload.timeSpentSeconds)),
        subjectBreakdown: payload.subjectBreakdown,
        difficultyBreakdown: payload.difficultyBreakdown,
        createdAt: serverTimestamp(),
      })
    );
    return docId;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `practiceSessions/${docId}`);
  }
}

export function subscribeMockExams(
  uid: string,
  onData: (items: MockExamRecord[]) => void
): Unsubscribe {
  const q = query(
    collection(db, 'mockExams'),
    where('userId', '==', uid),
    orderBy('startedAt', 'desc')
  );
  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<MockExamRecord, 'id'>),
        }))
      );
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'mockExams')
  );
}

export async function createMockExamAttempt(
  uid: string,
  payload: {
    totalQuestions: number;
    durationMinutes: number;
    questionIds: string[];
  }
): Promise<string> {
  const examId = `mock_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const ref = doc(db, 'mockExams', examId);
  try {
    await setDoc(ref, {
      userId: uid,
      status: 'in_progress',
      totalQuestions: payload.totalQuestions,
      durationMinutes: payload.durationMinutes,
      score: 0,
      percentage: 0,
      correctCount: 0,
      wrongCount: 0,
      unattemptedCount: payload.totalQuestions,
      timeConsumedSeconds: 0,
      questionIds: payload.questionIds,
      answers: {},
      markedForReview: [],
      startedAt: serverTimestamp(),
    });
    return examId;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `mockExams/${examId}`);
  }
}

export async function updateMockExamProgress(
  examId: string,
  updates: Partial<
    Pick<
      MockExamRecord,
      | 'status'
      | 'score'
      | 'percentage'
      | 'correctCount'
      | 'wrongCount'
      | 'unattemptedCount'
      | 'timeConsumedSeconds'
      | 'performanceTier'
      | 'subjectBreakdown'
      | 'topicBreakdown'
      | 'answers'
      | 'markedForReview'
      | 'completedAt'
    >
  >
): Promise<void> {
  const ref = doc(db, 'mockExams', examId);
  try {
    await updateDoc(ref, stripUndefined(updates));
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `mockExams/${examId}`);
  }
}

export function subscribeBookmarks(
  uid: string,
  onData: (items: BookmarkRecord[]) => void
): Unsubscribe {
  const q = query(collection(db, 'bookmarks'), where('userId', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<BookmarkRecord, 'id'>),
        }))
      );
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'bookmarks')
  );
}

export async function toggleBookmarkDoc(params: {
  uid: string;
  question: McqQuestion;
  currentlyBookmarked: boolean;
}): Promise<void> {
  const docId = `${params.uid}_${params.question.id}`.slice(0, 128);
  const ref = doc(db, 'bookmarks', docId);
  try {
    if (params.currentlyBookmarked) {
      await deleteDoc(ref);
    } else {
      await setDoc(ref, {
        userId: params.uid,
        questionId: params.question.id,
        subjectId: params.question.subjectId,
        topicId: params.question.topicId,
        createdAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `bookmarks/${docId}`);
  }
}

export function subscribeMistakes(
  uid: string,
  onData: (items: MistakeRecord[]) => void
): Unsubscribe {
  const q = query(collection(db, 'mistakes'), where('userId', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((d) => {
          const data = d.data() as Omit<MistakeRecord, 'id'>;
          return {
            id: d.id,
            ...data,
            lastRevisionIso: toIsoString(data.lastRevisionAt),
          };
        })
      );
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'mistakes')
  );
}

export async function recordMistakeDoc(params: {
  uid: string;
  question: McqQuestion;
  wrongOption: number;
  existing?: MistakeRecord;
}): Promise<void> {
  const docId = `${params.uid}_${params.question.id}`.slice(0, 128);
  const ref = doc(db, 'mistakes', docId);
  const nextReview = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString();
  try {
    if (params.existing) {
      await updateDoc(ref, {
        lastWrongOption: params.wrongOption,
        failedAttempts: params.existing.failedAttempts + 1,
        masteryStatus: 'needs_review',
        nextReviewAt: nextReview,
        lastRevisionAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        userId: params.uid,
        questionId: params.question.id,
        subjectId: params.question.subjectId,
        topicId: params.question.topicId,
        lastWrongOption: params.wrongOption,
        correctOption: params.question.correctIndex,
        failedAttempts: 1,
        masteryStatus: 'needs_review',
        nextReviewAt: nextReview,
        lastRevisionAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `mistakes/${docId}`);
  }
}

export async function updateMistakeStatusDoc(params: {
  uid: string;
  questionId: string;
  masteryStatus: 'needs_review' | 'practiced' | 'mastered';
}): Promise<void> {
  const docId = `${params.uid}_${params.questionId}`.slice(0, 128);
  const ref = doc(db, 'mistakes', docId);
  const daysUntilNext = params.masteryStatus === 'mastered' ? 14 : params.masteryStatus === 'practiced' ? 4 : 1;
  const nextReview = new Date(Date.now() + daysUntilNext * 24 * 60 * 60 * 1000).toISOString();
  try {
    await updateDoc(ref, {
      masteryStatus: params.masteryStatus,
      nextReviewAt: nextReview,
      lastRevisionAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `mistakes/${docId}`);
  }
}

export function subscribeCustomQuestions(
  onData: (items: McqQuestion[]) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, 'customQuestions'),
    (snap) => {
      onData(
        snap.docs.map((d) => {
          const data = d.data() as Omit<McqQuestion, 'id' | 'isCustom'>;
          return {
            ...data,
            id: d.id,
            isCustom: true,
          };
        })
      );
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'customQuestions')
  );
}

export async function saveCustomQuestionDoc(
  uid: string,
  question: Omit<McqQuestion, 'id' | 'isCustom'>,
  existingId?: string
): Promise<string> {
  const docId = existingId || `cq_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const ref = doc(db, 'customQuestions', docId);
  const qType = question.questionType || inferQuestionType({ ...question, id: docId });
  try {
    if (existingId) {
      const snap = await getDoc(ref);
      const existingData = snap.data();
      await updateDoc(
        ref,
        stripUndefined({
          subjectId: question.subjectId,
          topicId: question.topicId,
          difficulty: question.difficulty as DifficultyLevel,
          questionType: qType,
          concept: question.concept.slice(0, 160),
          statement: question.statement.slice(0, 2000),
          codeSnippet: question.codeSnippet ? question.codeSnippet.slice(0, 3000) : undefined,
          codeLanguage: question.codeLanguage || undefined,
          options: question.options,
          correctIndex: question.correctIndex,
          explanation: question.explanation.slice(0, 3000),
          wrongOptionExplanations: question.wrongOptionExplanations,
          isScenario: question.isScenario,
          isNumerical: question.isNumerical,
          createdBy: existingData?.createdBy || uid,
          createdAt: existingData?.createdAt || serverTimestamp(),
        })
      );
    } else {
      await setDoc(
        ref,
        stripUndefined({
          subjectId: question.subjectId,
          topicId: question.topicId,
          difficulty: question.difficulty as DifficultyLevel,
          questionType: qType,
          concept: question.concept.slice(0, 160),
          statement: question.statement.slice(0, 2000),
          codeSnippet: question.codeSnippet ? question.codeSnippet.slice(0, 3000) : undefined,
          codeLanguage: question.codeLanguage || undefined,
          options: question.options,
          correctIndex: question.correctIndex,
          explanation: question.explanation.slice(0, 3000),
          wrongOptionExplanations: question.wrongOptionExplanations,
          isScenario: question.isScenario,
          isNumerical: question.isNumerical,
          createdBy: uid,
          createdAt: serverTimestamp(),
        })
      );
    }
    return docId;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `customQuestions/${docId}`);
  }
}

export async function getFirestoreQuestionBankCount(): Promise<number> {
  try {
    const snap = await getCountFromServer(collection(db, 'questionBank'));
    return snap.data().count;
  } catch {
    return 0;
  }
}

export async function syncQuestionsToFirestoreBank(
  uid: string,
  questions: McqQuestion[],
  onProgress?: (synced: number, total: number) => void
): Promise<{ newlySynced: number; skippedExisting: number; totalInDb: number }> {
  try {
    const existingSnap = await getDocs(collection(db, 'questionBank'));
    const existingIds = new Set(existingSnap.docs.map((d) => d.id));
    const toInsert = questions.filter((q) => !existingIds.has(q.id));

    const BATCH_SIZE = 300;
    let newlySynced = 0;

    for (let i = 0; i < toInsert.length; i += BATCH_SIZE) {
      const chunk = toInsert.slice(i, i + BATCH_SIZE);
      const batch = writeBatch(db);
      for (const q of chunk) {
        const ref = doc(db, 'questionBank', q.id);
        batch.set(
          ref,
          stripUndefined({
            subjectId: q.subjectId.slice(0, 64),
            topicId: q.topicId.slice(0, 96),
            difficulty: q.difficulty,
            questionType: inferQuestionType(q),
            concept: q.concept.slice(0, 160),
            statement: q.statement.slice(0, 2000),
            codeSnippet: q.codeSnippet ? q.codeSnippet.slice(0, 3000) : undefined,
            codeLanguage: q.codeLanguage ? q.codeLanguage.slice(0, 32) : undefined,
            options: q.options,
            correctIndex: q.correctIndex,
            explanation: q.explanation.slice(0, 3000),
            wrongOptionExplanations: q.wrongOptionExplanations,
            isScenario: q.isScenario,
            isNumerical: q.isNumerical,
            createdBy: uid,
            createdAt: serverTimestamp(),
          })
        );
      }
      await batch.commit();
      newlySynced += chunk.length;
      onProgress?.(newlySynced, toInsert.length);
    }

    return {
      newlySynced,
      skippedExisting: questions.length - toInsert.length,
      totalInDb: existingIds.size + newlySynced,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'questionBank');
  }
}

export async function deleteCustomQuestionDoc(questionId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'customQuestions', questionId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `customQuestions/${questionId}`);
  }
}

export function subscribeCustomResources(
  onData: (items: StudyResource[]) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, 'customResources'),
    (snap) => {
      onData(
        snap.docs.map((d) => ({
          ...(d.data() as Omit<StudyResource, 'id' | 'isCustom'>),
          id: d.id,
          isCustom: true,
        }))
      );
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'customResources')
  );
}

export async function saveCustomResourceDoc(
  uid: string,
  resource: Omit<StudyResource, 'id' | 'isCustom'>
): Promise<string> {
  const docId = `cr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  try {
    await setDoc(doc(db, 'customResources', docId), {
      subjectId: resource.subjectId,
      topicId: resource.topicId,
      title: resource.title,
      provider: resource.provider,
      resourceType: resource.resourceType,
      difficulty: resource.difficulty,
      url: resource.url,
      createdBy: uid,
      createdAt: serverTimestamp(),
    });
    return docId;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `customResources/${docId}`);
  }
}

export async function deleteCustomResourceDoc(resourceId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'customResources', resourceId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `customResources/${resourceId}`);
  }
}

export function subscribeExamConfig(
  onData: (config: ExamBlueprintConfig | null) => void
): Unsubscribe {
  return onSnapshot(
    doc(db, 'examConfig', 'default'),
    (snap) => {
      onData(snap.exists() ? (snap.data() as ExamBlueprintConfig) : null);
    },
    (err) => handleFirestoreError(err, OperationType.GET, 'examConfig/default')
  );
}

export async function saveExamConfigDoc(
  uid: string,
  config: Pick<ExamBlueprintConfig, 'totalQuestions' | 'durationMinutes' | 'weights'>
): Promise<void> {
  try {
    await setDoc(doc(db, 'examConfig', 'default'), {
      totalQuestions: config.totalQuestions,
      durationMinutes: config.durationMinutes,
      weights: config.weights,
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'examConfig/default');
  }
}

export async function submitFeedbackDoc(params: {
  uid: string;
  name: string;
  email: string;
  category: string;
  message: string;
}): Promise<void> {
  const docId = `fb_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  try {
    await setDoc(doc(db, 'feedback', docId), {
      userId: params.uid,
      name: params.name.slice(0, 120),
      email: params.email.slice(0, 180),
      category: params.category.slice(0, 64),
      message: params.message.slice(0, 2000),
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `feedback/${docId}`);
  }
}

export function subscribeFeedbackList(
  onData: (
    items: { id: string; userId: string; name: string; email: string; category: string; message: string; createdAtIso: string }[]
  ) => void
): Unsubscribe {
  const q = query(collection(db, 'feedback'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            userId: String(data.userId || ''),
            name: String(data.name || ''),
            email: String(data.email || ''),
            category: String(data.category || ''),
            message: String(data.message || ''),
            createdAtIso: toIsoString(data.createdAt),
          };
        })
      );
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'feedback')
  );
}
