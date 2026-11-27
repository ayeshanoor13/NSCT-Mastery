import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { buildSubjectBreakdown, useApp } from '../context/AppContext';
import { SUBJECT_BY_ID, SYLLABUS_SUBJECTS, TOPIC_BY_ID } from '../data/syllabus';
import { shuffleArray } from '../data/questions';
import { DIFFICULTY_LABELS, type McqQuestion } from '../types/nsct';
import { CodeBlock } from '../components/CodeBlock';

type PracticeMode =
  | 'subject'
  | 'topic'
  | 'difficulty'
  | 'mixed'
  | 'advanced'
  | 'expert'
  | 'mistakes'
  | 'bookmarks'
  | 'weak';

export function PracticePage() {
  const {
    route,
    allQuestions,
    bookmarks,
    mistakes,
    analytics,
    toggleBookmark,
    recordAnswerOutcome,
    savePracticeResult,
    navigate,
  } = useApp();

  const initialPreset = route.page === 'practice' ? route.preset : undefined;
  const initialSubject = route.page === 'practice' ? route.subjectId : undefined;
  const initialTopic = route.page === 'practice' ? route.topicId : undefined;

  const [mode, setMode] = useState<PracticeMode>(() => {
    if (initialTopic) return 'topic';
    if (initialSubject) return 'subject';
    if (initialPreset === 'advanced') return 'advanced';
    if (initialPreset === 'expert') return 'expert';
    if (initialPreset === 'mistakes') return 'mistakes';
    if (initialPreset === 'bookmarks') return 'bookmarks';
    if (initialPreset === 'weak') return 'weak';
    return 'mixed';
  });

  const [selectedSubject, setSelectedSubject] = useState(
    initialSubject || SYLLABUS_SUBJECTS[0].id
  );
  const [selectedTopic, setSelectedTopic] = useState(
    initialTopic || SYLLABUS_SUBJECTS[0].topics[0].id
  );
  const [selectedDifficulty, setSelectedDifficulty] = useState<number>(3);
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [randomize, setRandomize] = useState(true);
  const [timedMode, setTimedMode] = useState(false);
  const [feedbackStyle, setFeedbackStyle] = useState<'instant' | 'reveal_end'>('instant');

  // Active session state
  const [sessionQuestions, setSessionQuestions] = useState<McqQuestion[] | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Sync preset changes when navigating from sidebar/links
  useEffect(() => {
    if (route.page !== 'practice') return;
    if (route.topicId) {
      setMode('topic');
      setSelectedTopic(route.topicId);
      const t = TOPIC_BY_ID[route.topicId];
      if (t) setSelectedSubject(t.subjectId);
      setSessionQuestions(null);
    } else if (route.subjectId) {
      setMode('subject');
      setSelectedSubject(route.subjectId);
      setSessionQuestions(null);
    } else if (route.preset === 'advanced') {
      setMode('advanced');
      setSessionQuestions(null);
    } else if (route.preset === 'expert') {
      setMode('expert');
      setSessionQuestions(null);
    } else if (route.preset === 'mistakes') {
      setMode('mistakes');
      setSessionQuestions(null);
    } else if (route.preset === 'bookmarks') {
      setMode('bookmarks');
      setSessionQuestions(null);
    } else if (route.preset === 'weak') {
      setMode('weak');
      setSessionQuestions(null);
    }
  }, [route]);

  useEffect(() => {
    if (!sessionQuestions || submitted) return;
    const timer = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [sessionQuestions, submitted]);

  const subjectTopics = useMemo(
    () => SUBJECT_BY_ID[selectedSubject]?.topics || [],
    [selectedSubject]
  );

  const candidatePool = useMemo(() => {
    const bookmarkSet = new Set(bookmarks.map((b) => b.questionId));
    const mistakeSet = new Set(
      mistakes.filter((m) => m.masteryStatus !== 'mastered').map((m) => m.questionId)
    );
    const weakSet = new Set(analytics.weakSubjects);

    switch (mode) {
      case 'subject':
        return allQuestions.filter((q) => q.subjectId === selectedSubject);
      case 'topic':
        return allQuestions.filter((q) => q.topicId === selectedTopic);
      case 'difficulty':
        return allQuestions.filter((q) => q.difficulty === selectedDifficulty);
      case 'advanced':
        return allQuestions.filter((q) => q.difficulty === 3 || q.difficulty === 4);
      case 'expert':
        return allQuestions.filter((q) => q.difficulty === 4 || q.difficulty === 5);
      case 'mistakes':
        return allQuestions.filter((q) => mistakeSet.has(q.id));
      case 'bookmarks':
        return allQuestions.filter((q) => bookmarkSet.has(q.id));
      case 'weak':
        return weakSet.size > 0
          ? allQuestions.filter((q) => weakSet.has(q.subjectId))
          : allQuestions;
      case 'mixed':
      default:
        return allQuestions;
    }
  }, [
    mode,
    allQuestions,
    selectedSubject,
    selectedTopic,
    selectedDifficulty,
    bookmarks,
    mistakes,
    analytics.weakSubjects,
  ]);

  const startSession = () => {
    if (candidatePool.length === 0) return;
    const ordered = randomize ? shuffleArray(candidatePool) : [...candidatePool];
    const picked = ordered.slice(0, Math.min(questionCount, ordered.length));
    setSessionQuestions(picked);
    setCurrentIdx(0);
    setAnswers({});
    setRevealedIds({});
    setSubmitted(false);
    setElapsedSeconds(0);
  };

  const handleSelectOption = async (q: McqQuestion, optIdx: number) => {
    if (submitted) return;
    if (feedbackStyle === 'instant' && answers[q.id] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
    if (feedbackStyle === 'instant') {
      setRevealedIds((prev) => ({ ...prev, [q.id]: true }));
      await recordAnswerOutcome(q, optIdx);
    }
  };

  const handleFinishSession = async () => {
    if (!sessionQuestions || submitted) return;
    setSubmitted(true);

    // If reveal_end, record mistake outcomes now
    if (feedbackStyle === 'reveal_end') {
      for (const q of sessionQuestions) {
        const chosen = answers[q.id];
        if (chosen !== undefined) {
          await recordAnswerOutcome(q, chosen);
        }
      }
    }

    let correctCount = 0;
    let wrongCount = 0;
    let unattemptedCount = 0;
    const diffBreakdown: Record<string, { total: number; correct: number }> = {};

    for (const q of sessionQuestions) {
      const key = String(q.difficulty);
      if (!diffBreakdown[key]) diffBreakdown[key] = { total: 0, correct: 0 };
      const ans = answers[q.id];
      if (ans === undefined) {
        unattemptedCount += 1;
      } else {
        diffBreakdown[key].total += 1;
        if (ans === q.correctIndex) {
          correctCount += 1;
          diffBreakdown[key].correct += 1;
        } else {
          wrongCount += 1;
        }
      }
    }

    await savePracticeResult({
      mode,
      subjectId: mode === 'subject' || mode === 'topic' ? selectedSubject : undefined,
      topicId: mode === 'topic' ? selectedTopic : undefined,
      difficultyFilter:
        mode === 'difficulty' ? `L${selectedDifficulty}` : mode === 'advanced' ? 'L3-L4' : mode === 'expert' ? 'L4-L5' : undefined,
      totalQuestions: sessionQuestions.length,
      correctCount,
      wrongCount,
      unattemptedCount,
      timeSpentSeconds: elapsedSeconds,
      subjectBreakdown: buildSubjectBreakdown(sessionQuestions, answers),
      difficultyBreakdown: diffBreakdown,
    });
  };

  // Auto-submit if timed mode hits budget (72 seconds per question)
  const timeBudget = sessionQuestions ? sessionQuestions.length * 72 : 0;
  useEffect(() => {
    if (timedMode && sessionQuestions && !submitted && elapsedSeconds >= timeBudget) {
      void handleFinishSession();
    }
  }, [timedMode, elapsedSeconds, timeBudget, sessionQuestions, submitted]);

  if (!sessionQuestions) {
    return (
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            MCQ Practice Studio
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Configure topic drills, difficulty challenges, weak-area targeting, or Mistake Notebook review.
          </p>
        </div>

        {/* Mode Selector */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-6 space-y-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Select Practice Mode
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {(
                [
                  ['mixed', 'Mixed Syllabus'],
                  ['subject', 'Subject-Wise'],
                  ['topic', 'Topic-Wise'],
                  ['difficulty', 'Specific Level (1–5)'],
                  ['advanced', 'Advanced (L3–L4)'],
                  ['expert', 'Expert Challenge (L4–L5)'],
                  ['mistakes', 'Previously Incorrect'],
                  ['bookmarks', 'Bookmarked MCQs'],
                  ['weak', 'Weak Area Practice'],
                ] as [PracticeMode, string][]
              ).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`px-3 py-2.5 rounded-lg border text-xs font-semibold text-left transition-colors ${
                    mode === m
                      ? 'border-[#1D4ED8] bg-blue-50 dark:bg-blue-950/60 text-[#1D4ED8] dark:text-blue-400'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {(mode === 'subject' || mode === 'topic') && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Subject
                </label>
                <select
                  value={selectedSubject}
                  onChange={(e) => {
                    const nextSub = e.target.value;
                    setSelectedSubject(nextSub);
                    const firstTopic = SUBJECT_BY_ID[nextSub]?.topics[0]?.id;
                    if (firstTopic) setSelectedTopic(firstTopic);
                  }}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
                >
                  {SYLLABUS_SUBJECTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              {mode === 'topic' && (
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Topic
                  </label>
                  <select
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
                  >
                    {subjectTopics.map((t) => (
                      <option key={t.id} value={t.id}>
                        {String(t.order).padStart(2, '0')}. {t.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

          {mode === 'difficulty' && (
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Difficulty Level
              </label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(Number(e.target.value))}
                className="w-full sm:w-64 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
              >
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <option key={lvl} value={lvl}>
                    Level {lvl} — {DIFFICULTY_LABELS[lvl as 1 | 2 | 3 | 4 | 5]}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Question Count
              </label>
              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
              >
                {[5, 10, 15, 20, 30].map((n) => (
                  <option key={n} value={n}>
                    Up to {n} Questions
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Explanation Feedback
              </label>
              <select
                value={feedbackStyle}
                onChange={(e) => setFeedbackStyle(e.target.value as 'instant' | 'reveal_end')}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
              >
                <option value="instant">Instant After Each Answer</option>
                <option value="reveal_end">Reveal After Session Submit</option>
              </select>
            </div>

            <div className="flex flex-col justify-end gap-2 text-xs">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={randomize}
                  onChange={(e) => setRandomize(e.target.checked)}
                />
                <span>Randomize question order</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={timedMode}
                  onChange={(e) => setTimedMode(e.target.checked)}
                />
                <span>Timed pace (72s / question)</span>
              </label>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
              Available pool matching filter:{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                {candidatePool.length} MCQs
              </span>
            </div>
            <button
              type="button"
              disabled={candidatePool.length === 0}
              onClick={startSession}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 disabled:opacity-50 text-white text-sm font-semibold transition-colors"
            >
              <Play className="w-4 h-4" />
              <span>Start Practice Session</span>
            </button>
          </div>

          {candidatePool.length === 0 && (
            <p className="text-xs text-amber-700 dark:text-amber-400">
              No questions match this filter right now (for example, zero bookmarks or unresolved mistakes, or this specific sub-topic is covered at the subject level). Try switching to Subject-Wise or Mixed mode.
            </p>
          )}
        </div>
      </div>
    );
  }

  // Active Practice Session View
  const currentQ = sessionQuestions[currentIdx];
  const chosenOption = answers[currentQ.id];
  const isRevealed = submitted || Boolean(revealedIds[currentQ.id]);
  const isBookmarked = bookmarks.some((b) => b.questionId === currentQ.id);
  const subj = SUBJECT_BY_ID[currentQ.subjectId];
  const top = TOPIC_BY_ID[currentQ.topicId];

  const correctTotal = sessionQuestions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Top Status Bar */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
          Question <span className="font-bold text-slate-900 dark:text-white">{currentIdx + 1}</span> /{' '}
          {sessionQuestions.length}
          <span className="mx-2 text-slate-300 dark:text-slate-700">·</span>
          <span>{subj?.shortName}</span>
          <span className="mx-2 text-slate-300 dark:text-slate-700">·</span>
          <span>
            L{currentQ.difficulty} {DIFFICULTY_LABELS[currentQ.difficulty]}
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono tabular-nums">
          <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
            <Clock className="w-3.5 h-3.5" />
            {timedMode
              ? `${Math.max(0, timeBudget - elapsedSeconds)}s left`
              : `${Math.floor(elapsedSeconds / 60)}m ${elapsedSeconds % 60}s`}
          </span>

          {!submitted ? (
            <button
              type="button"
              onClick={() => void handleFinishSession()}
              className="px-3.5 py-1.5 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white font-sans font-semibold"
            >
              Finish & Save
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSessionQuestions(null)}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 font-sans font-semibold"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>New Session</span>
            </button>
          )}
        </div>
      </div>

      {/* Session Completed Summary Banner */}
      {submitted && (
        <div className="rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50/60 dark:bg-blue-950/30 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] dark:text-blue-400">
              Practice Session Recorded
            </div>
            <div className="font-display text-xl font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
              Score: {correctTotal} / {sessionQuestions.length} (
              {Math.round((correctTotal / sessionQuestions.length) * 100)}%)
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => navigate({ page: 'mistakes' })}
              className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1A2E] text-xs font-semibold"
            >
              Open Mistake Notebook
            </button>
            <button
              type="button"
              onClick={() => setSessionQuestions(null)}
              className="px-3.5 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold"
            >
              Configure Another Set
            </button>
          </div>
        </div>
      )}

      {/* Question Card */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Concept: <span className="font-medium text-slate-800 dark:text-slate-200">{currentQ.concept}</span>
            {top && (
              <>
                <span className="mx-1.5">·</span>
                <span>{top.title}</span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={() => void toggleBookmark(currentQ)}
            aria-label="Bookmark question"
            className={`p-1.5 rounded-lg border transition-colors ${
              isBookmarked
                ? 'border-amber-400 text-amber-600 bg-amber-50 dark:bg-amber-950/30'
                : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-700'
            }`}
          >
            <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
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
            const isSelected = chosenOption === idx;
            const isCorrectOpt = idx === currentQ.correctIndex;
            let borderCls =
              'border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-600';
            if (isRevealed) {
              if (isCorrectOpt) {
                borderCls =
                  'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-950 dark:text-emerald-100';
              } else if (isSelected && !isCorrectOpt) {
                borderCls =
                  'border-rose-500 bg-rose-50/70 dark:bg-rose-950/30 text-rose-950 dark:text-rose-100';
              }
            } else if (isSelected) {
              borderCls =
                'border-[#1D4ED8] bg-blue-50/80 dark:bg-blue-950/40';
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => void handleSelectOption(currentQ, idx)}
                className={`w-full text-left rounded-lg border p-3.5 text-sm transition-colors flex items-start gap-3 ${borderCls}`}
              >
                <span className="font-mono font-semibold text-xs mt-0.5 shrink-0">
                  {String.fromCharCode(65 + idx)}.
                </span>
                <span className="flex-1">{opt}</span>
                {isRevealed && isCorrectOpt && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                )}
                {isRevealed && isSelected && !isCorrectOpt && (
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Full Explanation + Per-Option Breakdown */}
        {isRevealed && (
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <div className="rounded-lg bg-slate-50 dark:bg-[#0A1222] border border-slate-200 dark:border-slate-800 p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] dark:text-blue-400 mb-1">
                Explanation
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {currentQ.explanation}
              </p>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="font-semibold text-slate-600 dark:text-slate-400">
                Option-by-Option Analysis:
              </div>
              {currentQ.wrongOptionExplanations.map((reason, idx) => (
                <div
                  key={idx}
                  className={`p-2 rounded border ${
                    idx === currentQ.correctIndex
                      ? 'border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/20'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <span className="font-mono font-semibold mr-1.5">
                    {String.fromCharCode(65 + idx)}:
                  </span>
                  <span className="text-slate-700 dark:text-slate-300">{reason}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Navigation Strip */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
          >
            Previous
          </button>

          <div className="flex flex-wrap gap-1.5 justify-center">
            {sessionQuestions.map((q, idx) => {
              const a = answers[q.id];
              const isCur = idx === currentIdx;
              const rev = submitted || revealedIds[q.id];
              let cls = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
              if (rev && a !== undefined) {
                cls =
                  a === q.correctIndex
                    ? 'bg-emerald-600 text-white'
                    : 'bg-rose-600 text-white';
              } else if (a !== undefined) {
                cls = 'bg-[#1D4ED8] text-white';
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-7 h-7 rounded text-xs font-mono tabular-nums font-medium ${cls} ${
                    isCur ? 'ring-2 ring-blue-500 ring-offset-1 dark:ring-offset-[#0F1A2E]' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={currentIdx >= sessionQuestions.length - 1}
            onClick={() => setCurrentIdx((i) => Math.min(sessionQuestions.length - 1, i + 1))}
            className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
