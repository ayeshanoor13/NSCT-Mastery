import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUBJECT_BY_ID } from '../data/syllabus';
import { CodeBlock } from '../components/CodeBlock';

export function ExamResultsPage({ examId }: { examId: string }) {
  const { mockExams, questionById, navigate } = useApp();
  const [filter, setFilter] = useState<'all' | 'wrong' | 'correct' | 'unattempted'>('all');

  const exam = mockExams.find((e) => e.id === examId);

  const reviewQuestions = useMemo(() => {
    if (!exam?.questionIds) return [];
    return exam.questionIds
      .map((qid, index) => ({
        q: questionById[qid],
        num: index + 1,
        chosen: exam.answers?.[qid],
      }))
      .filter((item) => Boolean(item.q));
  }, [exam, questionById]);

  if (!exam) {
    return (
      <div className="py-12 text-center space-y-3">
        <p className="text-slate-500">Mock exam result not found.</p>
        <button
          type="button"
          onClick={() => navigate({ page: 'dashboard' })}
          className="text-sm font-semibold text-[#1D4ED8] hover:underline"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  const subjectRows = Object.entries(exam.subjectBreakdown || {}).sort(
    (a, b) => b[1].accuracy - a[1].accuracy
  );
  const strongest = subjectRows[0];
  const weakest = subjectRows[subjectRows.length - 1];

  const filteredReview = reviewQuestions.filter(({ q, chosen }) => {
    if (filter === 'correct') return chosen === q.correctIndex;
    if (filter === 'wrong') return chosen !== undefined && chosen !== q.correctIndex;
    if (filter === 'unattempted') return chosen === undefined;
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] dark:text-blue-400">
            Mock Examination Report
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            {exam.performanceTier || 'Completed Examination'}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => navigate({ page: 'mock-exam' })}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Retake Mock Exam</span>
        </button>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Total Score</div>
          <div className="font-mono text-2xl font-bold tabular-nums text-[#1D4ED8] dark:text-blue-400 mt-1">
            {exam.score}/{exam.totalQuestions}
          </div>
          <div className="text-xs font-mono text-slate-500 mt-0.5">{exam.percentage}%</div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Correct</div>
          <div className="font-mono text-2xl font-bold tabular-nums text-emerald-600 mt-1">
            {exam.correctCount}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Incorrect</div>
          <div className="font-mono text-2xl font-bold tabular-nums text-rose-600 mt-1">
            {exam.wrongCount}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Unattempted</div>
          <div className="font-mono text-2xl font-bold tabular-nums text-slate-700 dark:text-slate-300 mt-1">
            {exam.unattemptedCount}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Time Used</div>
          <div className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white mt-1">
            {Math.round(exam.timeConsumedSeconds / 60)}m
          </div>
        </div>
      </div>

      {/* Strongest / Weakest Highlights */}
      {strongest && weakest && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Strongest Subject
            </div>
            <div className="font-display font-semibold text-base text-slate-900 dark:text-white mt-1">
              {SUBJECT_BY_ID[strongest[0]]?.name} ({strongest[1].accuracy}%)
            </div>
          </div>
          <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              Weakest Subject
            </div>
            <div className="font-display font-semibold text-base text-slate-900 dark:text-white mt-1">
              {SUBJECT_BY_ID[weakest[0]]?.name} ({weakest[1].accuracy}%)
            </div>
          </div>
        </div>
      )}

      {/* Subject Breakdown Table */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 overflow-x-auto">
        <h2 className="font-display font-semibold text-base text-slate-900 dark:text-white mb-3">
          Subject-by-Subject Breakdown
        </h2>
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
              <th className="py-2 pr-4">Subject</th>
              <th className="py-2 px-2">Total</th>
              <th className="py-2 px-2">Correct</th>
              <th className="py-2 px-2">Wrong</th>
              <th className="py-2 px-2">Skipped</th>
              <th className="py-2 pl-2">Accuracy</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono tabular-nums">
            {subjectRows.map(([sid, b]) => (
              <tr key={sid}>
                <td className="py-2 pr-4 font-sans font-medium text-slate-900 dark:text-slate-100">
                  {SUBJECT_BY_ID[sid]?.name || sid}
                </td>
                <td className="py-2 px-2">{b.total}</td>
                <td className="py-2 px-2 text-emerald-600">{b.correct}</td>
                <td className="py-2 px-2 text-rose-600">{b.wrong}</td>
                <td className="py-2 px-2">{b.unattempted}</td>
                <td className="py-2 pl-2 font-semibold">{b.accuracy}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Full Answer Key & Explanations Review */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display font-semibold text-lg text-slate-900 dark:text-white">
            Question-by-Question Review ({filteredReview.length})
          </h2>
          <div className="flex flex-wrap gap-2 text-xs">
            {(
              [
                ['all', 'All'],
                ['wrong', 'Incorrect'],
                ['correct', 'Correct'],
                ['unattempted', 'Skipped'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setFilter(k)}
                className={`px-3 py-1.5 rounded-lg border font-medium ${
                  filter === k
                    ? 'border-[#1D4ED8] bg-blue-50 dark:bg-blue-950/60 text-[#1D4ED8] dark:text-blue-400'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredReview.map(({ q, num, chosen }) => {
            const isCorrect = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3"
              >
                <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                  <span>
                    Q{num} · {SUBJECT_BY_ID[q.subjectId]?.shortName} · {q.concept}
                  </span>
                  {chosen === undefined ? (
                    <span className="text-slate-500">Unattempted</span>
                  ) : isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-rose-600 font-semibold">
                      <XCircle className="w-3.5 h-3.5" /> Incorrect
                    </span>
                  )}
                </div>

                <p className="text-sm font-medium text-slate-900 dark:text-white">{q.statement}</p>
                {q.codeSnippet && <CodeBlock code={q.codeSnippet} language={q.codeLanguage} />}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {q.options.map((opt, idx) => {
                    const isRight = idx === q.correctIndex;
                    const isPicked = idx === chosen;
                    return (
                      <div
                        key={idx}
                        className={`p-2.5 rounded-lg border ${
                          isRight
                            ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30'
                            : isPicked
                            ? 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/30'
                            : 'border-slate-200 dark:border-slate-800'
                        }`}
                      >
                        <span className="font-mono font-semibold mr-1.5">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        {opt}
                      </div>
                    );
                  })}
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-[#0A1222] p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                  <span className="font-semibold">Explanation: </span>
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
