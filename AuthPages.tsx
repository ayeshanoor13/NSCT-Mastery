import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { DegreeProgram } from '../types/nsct';

const DEGREE_OPTIONS: DegreeProgram[] = [
  'BS Computer Science',
  'BS Software Engineering',
  'BS Information Technology',
  'BS Artificial Intelligence',
  'BS Data Science',
  'Other Computing',
];

export function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const { firebaseUser, userProfile, signInWithGoogle, updateProfile, navigate } = useApp();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [displayName, setDisplayName] = useState(userProfile?.displayName || '');
  const [university, setUniversity] = useState(userProfile?.university || '');
  const [degreeProgram, setDegreeProgram] = useState<DegreeProgram>(
    userProfile?.degreeProgram || 'BS Computer Science'
  );
  const [semester, setSemester] = useState(userProfile?.semester || '7th / Final Year');
  const [targetExamDate, setTargetExamDate] = useState(userProfile?.targetExamDate || '');

  const handleGoogleAuth = async () => {
    setError(null);
    setBusy(true);
    try {
      await signInWithGoogle();
      if (mode === 'login') {
        navigate({ page: 'dashboard' });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in with Google.');
    } finally {
      setBusy(false);
    }
  };

  const handleCompleteOnboarding = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await updateProfile({
        displayName: displayName.trim() || userProfile?.displayName || 'NSCT Student',
        university: university.trim() || undefined,
        degreeProgram,
        semester: semester.trim() || undefined,
        targetExamDate: targetExamDate || undefined,
      });
      navigate({ page: 'dashboard' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save academic profile.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto py-10">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] dark:text-blue-400">
            {mode === 'login' ? 'Student Sign In' : 'Student Registration & Setup'}
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {firebaseUser
              ? 'Complete Your Academic Profile'
              : mode === 'login'
              ? 'Sign in to NSCT Mastery'
              : 'Create Your Study Workspace'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
            {firebaseUser
              ? 'Your Google account is connected. Confirm your degree details so analytics and revision tools sync cleanly.'
              : 'Authenticate securely with Google to persist topic progress, mock exam transcripts, bookmarks, and your Mistake Notebook across devices.'}
          </p>
        </div>

        {error && (
          <div className="rounded-lg border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 p-3 text-xs text-rose-700 dark:text-rose-300">
            {error}
          </div>
        )}

        {!firebaseUser ? (
          <div className="space-y-4">
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleGoogleAuth()}
              className="w-full py-3 px-4 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{busy ? 'Connecting Google Account...' : 'Continue with Google'}</span>
            </button>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>
                {mode === 'login' ? 'New to NSCT Mastery?' : 'Already have an account?'}
              </span>
              <button
                type="button"
                onClick={() => navigate({ page: mode === 'login' ? 'register' : 'login' })}
                className="font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline"
              >
                {mode === 'login' ? 'Register profile →' : 'Sign in instead →'}
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate({ page: 'syllabus' })}
              className="w-full py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Browse Syllabus & Practice in Guest Mode First
            </button>
          </div>
        ) : (
          <form onSubmit={(e) => void handleCompleteOnboarding(e)} className="space-y-4">
            <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 px-3 py-2 rounded-lg">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Signed in as {firebaseUser.email}</span>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={displayName || userProfile?.displayName || ''}
                onChange={(e) => setDisplayName(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Computing Degree Program
              </label>
              <select
                value={degreeProgram}
                onChange={(e) => setDegreeProgram(e.target.value as DegreeProgram)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
              >
                {DEGREE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  University (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g., NUST, FAST, UET, PU"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Current Semester
                </label>
                <input
                  type="text"
                  placeholder="e.g., 7th Semester"
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Target NSCT Exam Date (Optional)
              </label>
              <input
                type="date"
                value={targetExamDate}
                onChange={(e) => setTargetExamDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="w-full py-2.5 px-4 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>{busy ? 'Saving Profile...' : 'Go to Student Dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
