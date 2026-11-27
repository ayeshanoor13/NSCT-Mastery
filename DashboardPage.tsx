import React from 'react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Flame,
  GraduationCap,
  NotebookPen,
  Target,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUBJECT_BY_ID } from '../data/syllabus';

function formatHours(seconds: number): string {
  const mins = Math.round(seconds / 60);
  if (mins < 60) return `${mins}m`;
  const hrs = (mins / 60).toFixed(1);
  return `${hrs}h`;
}

export function DashboardPage() {
  const {
    userProfile,
    firebaseUser,
    analytics,
    practiceSessions,
    mockExams,
    bookmarks,
    mistakes,
    navigate,
  } = useApp();

  const completedMockExams = mockExams.filter((m) => m.status === 'completed');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {userProfile ? `Welcome back, ${userProfile.displayName}` : 'Student Study Dashboard'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {userProfile
              ? `${userProfile.degreeProgram}${userProfile.university ? ` · ${userProfile.university}` : ''}${userProfile.semester ? ` · ${userProfile.semester}` : ''}`
              : 'Live progress from your local session. Sign in with Google anytime to save to cloud.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => navigate({ page: 'practice', preset: 'standard' })}
            className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1A2E] text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            Quick Practice
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'mock-exam' })}
            className="px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-sm font-semibold transition-colors"
          >
            Start 100Q Mock Exam
          </button>
        </div>
      </div>

      {/* Real KPI Row (Strictly real data, 0 on fresh account) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Syllabus Completed</span>
            <BookOpen className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400" />
          </div>
          <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
            {analytics.completedTopicsCount}{' '}
            <span className="text-sm font-normal text-slate-500">/ {analytics.totalTopicsCount}</span>
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {analytics.overallCompletionPct}% of official blueprint
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Overall Accuracy</span>
            <Target className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
            {analytics.totalQuestionsSolved > 0 ? `${analytics.overallAccuracy}%` : '—'}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {analytics.totalQuestionsSolved} questions solved
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Study Streak & Time</span>
            <Flame className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
            {firebaseUser && userProfile ? `${userProfile.studyStreakDays}d` : '0d'}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {formatHours(analytics.totalStudySeconds)} logged study time
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Revision Queue</span>
            <NotebookPen className="w-4 h-4 text-rose-600" />
          </div>
          <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
            {mistakes.filter((m) => m.masteryStatus !== 'mastered').length}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {bookmarks.length} bookmarked · {analytics.dueMistakesCount} due today
          </div>
        </div>
      </div>

      {/* Recommendations + Weak/Strong */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-base text-slate-900 dark:text-white">
              Recommended Next Study Actions
            </h2>
            <button
              type="button"
              onClick={() => navigate({ page: 'analytics' })}
              className="text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline"
            >
              Full Analytics →
            </button>
          </div>
          <div className="space-y-3">
            {analytics.recommendations.map((rec) => (
              <button
                key={rec.title}
                type="button"
                onClick={() => navigate(rec.route)}
                className="w-full text-left rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 hover:border-blue-400 dark:hover:border-blue-600 transition-colors flex items-center justify-between gap-4"
              >
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {rec.title}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    {rec.reason}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-4">
          <h2 className="font-display font-semibold text-base text-slate-900 dark:text-white">
            Strengths & Areas to Improve
          </h2>
          {analytics.totalQuestionsSolved === 0 ? (
            <div className="py-6 text-sm text-slate-500 dark:text-slate-400 space-y-3">
              <p>
                No solved questions recorded yet. Solve at least 3 questions in any subject to
                unlock automatic strength and weak-area detection.
              </p>
              <button
                type="button"
                onClick={() => navigate({ page: 'practice', preset: 'standard' })}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline"
              >
                Start a 10-question diagnostic set →
              </button>
            </div>
          ) : (
            <div className="space-y-4 text-sm">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1.5">
                  Strong Subjects (&ge; 70% Accuracy)
                </div>
                {analytics.strongSubjects.length > 0 ? (
                  <div className="space-y-1">
                    {analytics.strongSubjects.map((sid) => {
                      const stat = analytics.subjectStats.find((s) => s.subjectId === sid);
                      return (
                        <div key={sid} className="flex justify-between text-xs py-1 border-b border-slate-100 dark:border-slate-800">
                          <span>{SUBJECT_BY_ID[sid]?.name}</span>
                          <span className="font-mono font-semibold text-emerald-600 tabular-nums">
                            {stat?.accuracy}%
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    None above 70% with at least 3 solved questions yet.
                  </p>
                )}
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1.5">
                  Weak Areas (&lt; 65% Accuracy)
                </div>
                {analytics.weakSubjects.length > 0 ? (
                  <div className="space-y-1">
                    {analytics.weakSubjects.map((sid) => {
                      const stat = analytics.subjectStats.find((s) => s.subjectId === sid);
                      return (
                        <div key={sid} className="flex justify-between text-xs py-1 border-b border-slate-100 dark:border-slate-800">
                          <span>{SUBJECT_BY_ID[sid]?.name}</span>
                          <span className="font-mono font-semibold text-amber-600 tabular-nums">
                            {stat?.accuracy}%
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    No weak subjects detected across attempted areas.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 10-Subject Progress Matrix */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-semibold text-base text-slate-900 dark:text-white">
            Subject-by-Subject Syllabus & MCQ Progress
          </h2>
          <button
            type="button"
            onClick={() => navigate({ page: 'syllabus' })}
            className="text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline"
          >
            Open Syllabus →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {analytics.subjectStats.map((s) => {
            const pct = s.topicsTotal > 0 ? Math.round((s.topicsCompleted / s.topicsTotal) * 100) : 0;
            return (
              <button
                key={s.subjectId}
                type="button"
                onClick={() => navigate({ page: 'subject', subjectId: s.subjectId })}
                className="text-left rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 hover:border-blue-400 dark:hover:border-blue-600 transition-colors space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                    {s.name}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {s.weightage}% weight
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-[#1D4ED8] dark:bg-blue-500 rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  <span>
                    {s.topicsCompleted}/{s.topicsTotal} topics ({pct}%)
                  </span>
                  <span>
                    {s.questionsAnswered > 0 ? `${s.accuracy}% MCQ acc.` : '0 MCQs solved'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3">
          <div className="flex items-center gap-2 font-display font-semibold text-base text-slate-900 dark:text-white">
            <ClipboardCheck className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400" />
            <span>Recent Practice Sessions</span>
          </div>
          {practiceSessions.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 py-4">
              No practice sessions completed yet.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {practiceSessions.slice(0, 5).map((ps) => {
                const acc = ps.totalQuestions
                  ? Math.round((ps.correctCount / ps.totalQuestions) * 100)
                  : 0;
                return (
                  <div key={ps.id} className="py-2.5 flex items-center justify-between">
                    <div>
                      <div className="font-medium text-slate-800 dark:text-slate-200 capitalize">
                        {ps.mode} Practice
                        {ps.subjectId && SUBJECT_BY_ID[ps.subjectId]
                          ? ` · ${SUBJECT_BY_ID[ps.subjectId].shortName}`
                          : ''}
                      </div>
                      <div className="text-slate-500 dark:text-slate-400">
                        {ps.createdAtIso ? ps.createdAtIso.slice(0, 10) : 'Recent'}
                      </div>
                    </div>
                    <div className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white">
                      {ps.correctCount}/{ps.totalQuestions} ({acc}%)
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3">
          <div className="flex items-center gap-2 font-display font-semibold text-base text-slate-900 dark:text-white">
            <GraduationCap className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400" />
            <span>Mock Examination History</span>
          </div>
          {completedMockExams.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 py-4">
              No full-length mock examinations submitted yet.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {completedMockExams.slice(0, 5).map((exam) => (
                <button
                  key={exam.id}
                  type="button"
                  onClick={() => navigate({ page: 'results', examId: exam.id })}
                  className="w-full py-2.5 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800/40 rounded px-1"
                >
                  <div>
                    <div className="font-medium text-slate-800 dark:text-slate-200">
                      {exam.totalQuestions}-Question Mock Exam
                    </div>
                    <div className="text-slate-500 dark:text-slate-400">
                      {exam.performanceTier || 'Completed'} ·{' '}
                      {exam.completedAt ? exam.completedAt.slice(0, 10) : ''}
                    </div>
                  </div>
                  <div className="font-mono tabular-nums font-semibold text-[#1D4ED8] dark:text-blue-400">
                    {exam.percentage}% →
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
