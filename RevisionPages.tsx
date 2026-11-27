import React from 'react';
import { BookMarked, CheckCircle2, NotebookPen, Play, RefreshCw, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUBJECT_BY_ID, TOPIC_BY_ID } from '../data/syllabus';
import { CodeBlock } from '../components/CodeBlock';

export function RevisionCenterPage() {
  const { analytics, bookmarks, mistakes, navigate } = useApp();
  const unresolvedCount = mistakes.filter((m) => m.masteryStatus !== 'mastered').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Revision Center
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Targeted active-recall queues built from your Mistake Notebook, bookmarks, and weak subjects.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <NotebookPen className="w-5 h-5 text-rose-600" />
              <span className="font-mono text-xs font-semibold tabular-nums text-rose-600">
                {analytics.dueMistakesCount} due now
              </span>
            </div>
            <h2 className="font-display font-semibold text-lg text-slate-900 dark:text-white mt-3">
              Mistake Notebook Review
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              {unresolvedCount} missed questions tracked with wrong answers, full explanations, and spaced-repetition dates.
            </p>
          </div>
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => navigate({ page: 'mistakes' })}
              className="flex-1 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold"
            >
              View Notebook
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'practice', preset: 'mistakes' })}
              className="flex-1 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold"
            >
              Drill Mistakes
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <BookMarked className="w-5 h-5 text-amber-600" />
              <span className="font-mono text-xs font-semibold tabular-nums text-amber-600">
                {bookmarks.length} saved
              </span>
            </div>
            <h2 className="font-display font-semibold text-lg text-slate-900 dark:text-white mt-3">
              Bookmarked Questions
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Revisit high-yield traps, code traces, and numerical formulas you starred during practice.
            </p>
          </div>
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => navigate({ page: 'bookmarks' })}
              className="flex-1 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold"
            >
              View Saved
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'practice', preset: 'bookmarks' })}
              className="flex-1 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold"
            >
              Quiz Bookmarks
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <RefreshCw className="w-5 h-5 text-[#1D4ED8] dark:text-blue-400" />
              <span className="font-mono text-xs font-semibold tabular-nums text-[#1D4ED8] dark:text-blue-400">
                {analytics.weakSubjects.length} weak areas
              </span>
            </div>
            <h2 className="font-display font-semibold text-lg text-slate-900 dark:text-white mt-3">
              Weak-Area Targeted Drill
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Automatically pulls MCQs from competencies where your accuracy is under 65% (or mixed high-yield drills).
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'practice', preset: 'weak' })}
            className="w-full py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Launch Weak-Area Practice</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function BookmarksPage() {
  const { bookmarks, questionById, toggleBookmark, navigate } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Bookmarked Questions ({bookmarks.length})
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Review saved MCQs or launch a focused quiz over your bookmarks.
          </p>
        </div>
        {bookmarks.length > 0 && (
          <button
            type="button"
            onClick={() => navigate({ page: 'practice', preset: 'bookmarks' })}
            className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold"
          >
            Practice Bookmarked Questions
          </button>
        )}
      </div>

      {bookmarks.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-8 text-center space-y-3">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            You haven’t bookmarked any MCQs yet. Click the bookmark icon on any practice question to save it here.
          </p>
          <button
            type="button"
            onClick={() => navigate({ page: 'practice', preset: 'standard' })}
            className="text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline"
          >
            Go to Practice Studio →
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {bookmarks.map((bm) => {
            const q = questionById[bm.questionId];
            if (!q) return null;
            return (
              <div
                key={bm.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="text-xs font-mono text-slate-500">
                    {SUBJECT_BY_ID[q.subjectId]?.shortName} · {TOPIC_BY_ID[q.topicId]?.title}
                  </div>
                  <button
                    type="button"
                    onClick={() => void toggleBookmark(q)}
                    className="inline-flex items-center gap-1 text-xs text-rose-600 hover:underline"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{q.statement}</p>
                {q.codeSnippet && <CodeBlock code={q.codeSnippet} language={q.codeLanguage} />}
                <div className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                  Correct Answer: {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">{q.explanation}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function MistakesPage() {
  const { mistakes, questionById, updateMistakeMastery, navigate } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Personal Mistake Notebook ({mistakes.length})
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Every wrong answer is captured automatically with your selected error, right answer, and spaced repetition schedule.
          </p>
        </div>
        {mistakes.some((m) => m.masteryStatus !== 'mastered') && (
          <button
            type="button"
            onClick={() => navigate({ page: 'practice', preset: 'mistakes' })}
            className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold"
          >
            Re-practice Unresolved Mistakes
          </button>
        )}
      </div>

      {mistakes.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-8 text-center space-y-3">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Your Mistake Notebook is empty. Wrong answers during Practice or Mock Exams automatically appear here for spaced repetition.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {mistakes.map((m) => {
            const q = questionById[m.questionId];
            if (!q) return null;
            return (
              <div
                key={m.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500">
                  <span>
                    {SUBJECT_BY_ID[q.subjectId]?.shortName} · Failed {m.failedAttempts}x · Next review:{' '}
                    {m.nextReviewAt ? m.nextReviewAt.slice(0, 10) : 'Today'}
                  </span>
                  <span
                    className={`font-sans font-semibold ${
                      m.masteryStatus === 'mastered'
                        ? 'text-emerald-600'
                        : m.masteryStatus === 'practiced'
                        ? 'text-blue-600'
                        : 'text-amber-600'
                    }`}
                  >
                    Status: {m.masteryStatus.replace('_', ' ')}
                  </span>
                </div>

                <p className="text-sm font-medium text-slate-900 dark:text-white">{q.statement}</p>
                {q.codeSnippet && <CodeBlock code={q.codeSnippet} language={q.codeLanguage} />}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg border border-rose-200 dark:border-rose-900/50 bg-rose-50/50 dark:bg-rose-950/20">
                    <span className="font-semibold text-rose-700 dark:text-rose-400">Your Wrong Answer: </span>
                    {String.fromCharCode(65 + m.lastWrongOption)}. {q.options[m.lastWrongOption]}
                  </div>
                  <div className="p-2.5 rounded-lg border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-950/20">
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">Correct Answer: </span>
                    {String.fromCharCode(65 + m.correctOption)}. {q.options[m.correctOption]}
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300">{q.explanation}</p>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => void updateMistakeMastery(q.id, 'practiced')}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium"
                  >
                    Mark Practiced
                  </button>
                  <button
                    type="button"
                    onClick={() => void updateMistakeMastery(q.id, 'mastered')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-medium"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Mark Mastered</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
