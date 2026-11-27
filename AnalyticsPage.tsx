import React from 'react';
import { useApp } from '../context/AppContext';
import {
  DifficultyAccuracyChart,
  ScoreTrendLine,
  SubjectAccuracyBars,
} from '../components/Charts';

export function AnalyticsPage() {
  const { analytics, practiceSessions, mockExams, navigate } = useApp();

  const trendPoints = [
    ...mockExams
      .filter((m) => m.status === 'completed')
      .slice(0, 8)
      .reverse()
      .map((m, i) => ({ label: `Mock #${i + 1}`, score: m.percentage })),
    ...practiceSessions
      .slice(0, 8)
      .reverse()
      .map((p, i) => ({
        label: `P#${i + 1}`,
        score: p.totalQuestions ? Math.round((p.correctCount / p.totalQuestions) * 100) : 0,
      })),
  ].slice(-10);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Performance Analytics
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Real-time accuracy diagnostics across the 10 NSCT competencies, difficulty levels 1–5, and response timing.
        </p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Overall MCQ Accuracy</div>
          <div className="font-mono text-2xl font-bold tabular-nums mt-1 text-slate-900 dark:text-white">
            {analytics.totalQuestionsSolved > 0 ? `${analytics.overallAccuracy}%` : '—'}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Questions Solved</div>
          <div className="font-mono text-2xl font-bold tabular-nums mt-1 text-slate-900 dark:text-white">
            {analytics.totalQuestionsSolved}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Avg Time / Question</div>
          <div className="font-mono text-2xl font-bold tabular-nums mt-1 text-slate-900 dark:text-white">
            {analytics.avgTimePerQuestionSec > 0 ? `${analytics.avgTimePerQuestionSec}s` : '—'}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Syllabus Mastery</div>
          <div className="font-mono text-2xl font-bold tabular-nums mt-1 text-slate-900 dark:text-white">
            {analytics.overallCompletionPct}%
          </div>
        </div>
      </div>

      {/* Subject & Difficulty Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-4">
          <h2 className="font-display font-semibold text-base text-slate-900 dark:text-white">
            Subject-Wise Accuracy Breakdown
          </h2>
          <SubjectAccuracyBars
            items={analytics.subjectStats.map((s) => ({
              label: s.shortName,
              accuracy: s.accuracy,
              answered: s.questionsAnswered,
              weightage: s.weightage,
            }))}
          />
        </div>

        <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-4">
          <h2 className="font-display font-semibold text-base text-slate-900 dark:text-white">
            Accuracy by Difficulty Level (1–5)
          </h2>
          <DifficultyAccuracyChart items={analytics.difficultyStats} />
        </div>
      </div>

      {/* Trend Line */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3">
        <h2 className="font-display font-semibold text-base text-slate-900 dark:text-white">
          Score Progression Over Recent Sessions & Mock Exams
        </h2>
        <ScoreTrendLine points={trendPoints} />
      </div>

      {/* Actionable Recommendations */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3">
        <h2 className="font-display font-semibold text-base text-slate-900 dark:text-white">
          Data-Driven Study Recommendations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {analytics.recommendations.map((rec) => (
            <button
              key={rec.title}
              type="button"
              onClick={() => navigate(rec.route)}
              className="text-left rounded-lg border border-slate-200 dark:border-slate-800 p-4 hover:border-blue-400 transition-colors"
            >
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                {rec.title}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">{rec.reason}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
