import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Clock,
  Flag,
  GraduationCap,
} from 'lucide-react';
import { buildSubjectBreakdown, useApp } from '../context/AppContext';
import { SUBJECT_BY_ID, SYLLABUS_SUBJECTS } from '../data/syllabus';
import type { McqQuestion, SubjectBreakdownItem } from '../types/nsct';
import { CodeBlock } from '../components/CodeBlock';

function formatCountdown(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function MockExamPage() {
  const {
    examConfig,
    startMockExam,
    saveMockExamSnapshot,
    recordAnswerOutcome,
    navigate,
  } = useApp();

  const [examId, setExamId] = useState<string | null>(null);
  const [questions, setQuestions] = useState<McqQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [markedSet, setMarkedSet] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(examConfig.durationMinutes * 60);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [starting, setStarting] = useState(false);

  const handleLaunch = async () => {
    setStarting(true);
    try {
      const { examId: newId, questions: generated } = await startMockExam();
      setExamId(newId);
      setQuestions(generated);
      setCurrentIdx(0);
      setAnswers({});
      setMarkedSet({});
      setSecondsLeft(examConfig.durationMinutes * 60);
    } finally {
      setStarting(false);
    }
  };

  // Timer tick
  useEffect(() => {
    if (!examId || questions.length === 0 || submitting) return;
    const t = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          void finalizeExam(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [examId, questions.length, submitting]);

  // Periodic background snapshot every 20s
  useEffect(() => {
    if (!examId || questions.length === 0 || submitting) return;
    const saver = setInterval(() => {
      const markedIds = Object.keys(markedSet).filter((k) => markedSet[k]);
      void saveMockExamSnapshot(examId, {
        answers,
        markedForReview: markedIds,
        timeConsumedSeconds: examConfig.durationMinutes * 60 - secondsLeft,
      });
    }, 20000);
    return () => clearInterval(saver);
  }, [examId, questions.length, submitting, answers, markedSet, secondsLeft, examConfig.durationMinutes, saveMockExamSnapshot]);

  const finalizeExam = async (autoExpired = false) => {
    if (!examId || submitting) return;
    setSubmitting(true);
    setShowSubmitModal(false);

    let correctCount = 0;
    let wrongCount = 0;
    let unattemptedCount = 0;
    const topicBreakdown: Record<string, SubjectBreakdownItem> = {};

    for (const q of questions) {
      if (!topicBreakdown[q.topicId]) {
        topicBreakdown[q.topicId] = { total: 0, correct: 0, wrong: 0, unattempted: 0, accuracy: 0 };
      }
      topicBreakdown[q.topicId].total += 1;

      const ans = answers[q.id];
      if (ans === undefined) {
        unattemptedCount += 1;
        topicBreakdown[q.topicId].unattempted += 1;
      } else if (ans === q.correctIndex) {
        correctCount += 1;
        topicBreakdown[q.topicId].correct += 1;
      } else {
        wrongCount += 1;
        topicBreakdown[q.topicId].wrong += 1;
        await recordAnswerOutcome(q, ans);
      }
    }

    for (const tb of Object.values(topicBreakdown)) {
      const att = tb.correct + tb.wrong;
      tb.accuracy = att > 0 ? Math.round((tb.correct / att) * 100) : 0;
    }

    const totalQ = questions.length;
    const percentage = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;
    const performanceTier =
      percentage >= 85
        ? 'Distinction Tier'
        : percentage >= 70
        ? 'Competent / Exam-Ready'
        : percentage >= 50
        ? 'Developing Foundation'
        : 'Needs Targeted Revision';

    const timeConsumedSeconds = autoExpired
      ? examConfig.durationMinutes * 60
      : Math.max(1, examConfig.durationMinutes * 60 - secondsLeft);

    await saveMockExamSnapshot(examId, {
      status: 'completed',
      score: correctCount,
      percentage,
      correctCount,
      wrongCount,
      unattemptedCount,
      timeConsumedSeconds,
      performanceTier,
      subjectBreakdown: buildSubjectBreakdown(questions, answers),
      topicBreakdown,
      answers,
      markedForReview: Object.keys(markedSet).filter((k) => markedSet[k]),
      completedAt: new Date().toISOString(),
    });

    navigate({ page: 'results', examId });
  };

  if (!examId) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#070D19] px-4 py-10 flex items-center justify-center">
        <div className="max-w-2xl w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] dark:text-blue-400">
                Practice Simulator Configuration
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                NSCT Full-Length CBT Mock Examination
              </h1>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'dashboard' })}
              className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white whitespace-nowrap"
            >
              Exit to Dashboard
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3">
              <div className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                {examConfig.totalQuestions}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Questions</div>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3">
              <div className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                {examConfig.durationMinutes} min
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Time Limit</div>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3">
              <div className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                10
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Competencies</div>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="font-semibold text-slate-700 dark:text-slate-300">
              Question Allocation by Subject:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-mono tabular-nums">
              {SYLLABUS_SUBJECTS.map((s) => (
                <div
                  key={s.id}
                  className="flex justify-between px-2.5 py-1.5 rounded bg-slate-50 dark:bg-[#0A1222] border border-slate-100 dark:border-slate-800"
                >
                  <span className="font-sans text-slate-700 dark:text-slate-300">{s.shortName}</span>
                  <span className="font-semibold">{examConfig.weights[s.id] ?? s.mockQuestionCount} Qs</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg bg-amber-50 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/50 p-3.5 text-xs text-amber-900 dark:text-amber-200 space-y-1">
            <div className="font-semibold">Examination Rules:</div>
            <p>
              No hints or answer explanations are revealed during the exam. You may mark questions for review and jump via the 100-question palette. The test submits automatically when the countdown reaches 00:00:00.
            </p>
          </div>

          <div className="flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate({ page: 'dashboard' })}
              className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={starting}
              onClick={() => void handleLaunch()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-sm font-semibold"
            >
              <GraduationCap className="w-4 h-4" />
              <span>{starting ? 'Generating Weighted Paper...' : 'Begin Timed Examination'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const markedCount = Object.keys(markedSet).filter((k) => markedSet[k]).length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#070D19]">
      {/* CBT Top Exam Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1222] px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-display font-bold text-slate-900 dark:text-white whitespace-nowrap">
            NSCT Mock CBT
          </span>
          <span className="hidden sm:inline text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
            {SUBJECT_BY_ID[currentQ.subjectId]?.name}
          </span>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg font-mono text-sm font-bold tabular-nums ${
              secondsLeft < 300
                ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{formatCountdown(secondsLeft)}</span>
          </div>
          <button
            type="button"
            onClick={() => setShowSubmitModal(true)}
            className="px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold"
          >
            Submit Exam
          </button>
        </div>
      </header>

      {/* Main CBT Grid */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Question Area */}
        <div className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-3">
              <span>
                Question {currentIdx + 1} of {questions.length} ·{' '}
                {SUBJECT_BY_ID[currentQ.subjectId]?.shortName}
              </span>
              <button
                type="button"
                onClick={() =>
                  setMarkedSet((prev) => ({
                    ...prev,
                    [currentQ.id]: !prev[currentQ.id],
                  }))
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded font-sans font-medium border ${
                  markedSet[currentQ.id]
                    ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>{markedSet[currentQ.id] ? 'Marked for Review' : 'Mark for Review'}</span>
              </button>
            </div>

            <h2 className="text-base sm:text-lg font-medium text-slate-900 dark:text-white leading-relaxed">
              {currentQ.statement}
            </h2>

            {currentQ.codeSnippet && (
              <CodeBlock code={currentQ.codeSnippet} language={currentQ.codeLanguage} />
            )}

            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const isSelected = answers[currentQ.id] === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }))
                    }
                    className={`w-full text-left rounded-lg border p-3.5 text-sm flex items-start gap-3 transition-colors ${
                      isSelected
                        ? 'border-[#1D4ED8] bg-blue-50 dark:bg-blue-950/40 text-slate-900 dark:text-white font-medium'
                        : 'border-slate-200 dark:border-slate-700 hover:border-blue-400'
                    }`}
                  >
                    <span className="font-mono text-xs font-semibold mt-0.5">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() =>
                setAnswers((prev) => {
                  const next = { ...prev };
                  delete next[currentQ.id];
                  return next;
                })
              }
              className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300"
            >
              Clear Response
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={currentIdx >= questions.length - 1}
                onClick={() =>
                  setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
                }
                className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold disabled:opacity-40"
              >
                Save & Next
              </button>
            </div>
          </div>
        </div>

        {/* Question Palette */}
        <aside className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-4 h-fit">
          <div>
            <h3 className="font-display font-semibold text-sm text-slate-900 dark:text-white">
              Question Palette ({questions.length})
            </h3>
            <div className="mt-2 grid grid-cols-3 gap-2 text-[11px] font-mono tabular-nums text-slate-600 dark:text-slate-400">
              <div>Attempted: {answeredCount}</div>
              <div>Left: {questions.length - answeredCount}</div>
              <div>Review: {markedCount}</div>
            </div>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-5 gap-1.5 max-h-[380px] overflow-y-auto pr-1">
            {questions.map((q, idx) => {
              const isAns = answers[q.id] !== undefined;
              const isMark = Boolean(markedSet[q.id]);
              const isCur = idx === currentIdx;
              let cls = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
              if (isMark && isAns) cls = 'bg-amber-600 text-white';
              else if (isMark) cls = 'bg-amber-200 dark:bg-amber-900/70 text-amber-950 dark:text-amber-100';
              else if (isAns) cls = 'bg-emerald-600 text-white';

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`py-1.5 rounded text-xs font-mono tabular-nums font-medium ${cls} ${
                    isCur ? 'ring-2 ring-[#1D4ED8] ring-offset-1 dark:ring-offset-[#0F1A2E]' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-3 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-emerald-600 inline-block" /> Attempted
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-amber-500 inline-block" /> Marked
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-slate-200 dark:bg-slate-700 inline-block" /> Unattempted
            </span>
          </div>
        </aside>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-6 space-y-4 shadow-xl">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  Submit Mock Examination?
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  You have answered <span className="font-mono font-semibold">{answeredCount}</span>{' '}
                  of <span className="font-mono font-semibold">{questions.length}</span> questions
                  ({questions.length - answeredCount} unattempted, {markedCount} marked for review).
                  Once submitted, your answers are finalized and graded.
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold"
              >
                Return to Exam
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => void finalizeExam(false)}
                className="px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-xs font-semibold"
              >
                {submitting ? 'Grading...' : 'Confirm & Submit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
