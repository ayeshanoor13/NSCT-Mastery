import React, { useEffect, useState } from 'react';
import { Database, ExternalLink, Moon, Plus, Shield, Sun, Trash2, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CoverageReport } from '../components/CoverageReport';
import { SUBJECT_BY_ID, SYLLABUS_SUBJECTS } from '../data/syllabus';
import {
  deleteCustomQuestionDoc,
  deleteCustomResourceDoc,
  getFirestoreQuestionBankCount,
  saveCustomQuestionDoc,
  saveCustomResourceDoc,
  saveExamConfigDoc,
  subscribeFeedbackList,
  submitFeedbackDoc,
  syncQuestionsToFirestoreBank,
} from '../services/firestoreService';
import type { DegreeProgram, DifficultyLevel, McqQuestion } from '../types/nsct';

export function ProfilePage() {
  const { userProfile, firebaseUser, theme, toggleTheme, updateProfile, navigate } = useApp();
  const [displayName, setDisplayName] = useState(userProfile?.displayName || '');
  const [university, setUniversity] = useState(userProfile?.university || '');
  const [degreeProgram, setDegreeProgram] = useState<DegreeProgram>(
    userProfile?.degreeProgram || 'BS Computer Science'
  );
  const [semester, setSemester] = useState(userProfile?.semester || '');
  const [targetExamDate, setTargetExamDate] = useState(userProfile?.targetExamDate || '');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!userProfile) return;
    setDisplayName(userProfile.displayName || '');
    setUniversity(userProfile.university || '');
    setDegreeProgram(userProfile.degreeProgram || 'BS Computer Science');
    setSemester(userProfile.semester || '');
    setTargetExamDate(userProfile.targetExamDate || '');
  }, [userProfile]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({
        displayName: displayName.trim() || 'NSCT Student',
        university: university.trim() || undefined,
        degreeProgram,
        semester: semester.trim() || undefined,
        targetExamDate: targetExamDate || undefined,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Profile & Settings
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Customize your academic details and switch between Light and Dark Mode.
        </p>
      </div>

      {/* Theme Card */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 flex items-center justify-between gap-4">
        <div>
          <div className="font-semibold text-sm text-slate-900 dark:text-white">
            Appearance Theme
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Currently using {theme === 'dark' ? 'Dark Mode' : 'Light Mode'} (synced to your profile).
          </div>
        </div>
        <button
          type="button"
          onClick={toggleTheme}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          <span>Switch to {theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
      </div>

      {!firebaseUser ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-6 space-y-3">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            You are browsing in Guest Mode. Sign in with Google to save your university, degree program, and cloud progress.
          </p>
          <button
            type="button"
            onClick={() => navigate({ page: 'login' })}
            className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold"
          >
            Sign In with Google
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => void handleSave(e)}
          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-6 space-y-4"
        >
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={firebaseUser.email || ''}
              disabled
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 px-3 py-2 text-sm text-slate-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Display Name
            </label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Degree Program
            </label>
            <select
              value={degreeProgram}
              onChange={(e) => setDegreeProgram(e.target.value as DegreeProgram)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
            >
              {(
                [
                  'BS Computer Science',
                  'BS Software Engineering',
                  'BS Information Technology',
                  'BS Artificial Intelligence',
                  'BS Data Science',
                  'Other Computing',
                ] as DegreeProgram[]
              ).map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                University
              </label>
              <input
                type="text"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Semester
              </label>
              <input
                type="text"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Target NSCT Date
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
            disabled={saving}
            className="px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-sm font-semibold"
          >
            {saving ? 'Saving...' : 'Save Profile Settings'}
          </button>
        </form>
      )}
    </div>
  );
}

export function AboutPage() {
  const { navigate } = useApp();

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          About the HEC National Skills Competency Test (NSCT)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
          The National Skills Competency Test (NSCT) assesses practical and theoretical computing
          readiness across Pakistani final-year undergraduate computing programs (BS CS, BS SE,
          BS IT, BS AI, and BS Data Science) across 10 standardized competency domains.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-6 space-y-4">
        <h2 className="font-display font-semibold text-lg text-slate-900 dark:text-white">
          Official HEC References
        </h2>
        <ul className="space-y-2 text-sm">
          <li>
            <a
              href="https://nsct.hec.gov.pk/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#1D4ED8] dark:text-blue-400 hover:underline"
            >
              <span>Official NSCT Portal — nsct.hec.gov.pk</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </li>
          <li>
            <a
              href="https://nsct.hec.gov.pk/AreasOfCompetencies"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#1D4ED8] dark:text-blue-400 hover:underline"
            >
              <span>Areas of Competencies — nsct.hec.gov.pk/AreasOfCompetencies</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </li>
          <li>
            <a
              href="https://nsct.hec.gov.pk/Area%20of%20Competencies%20-%20National%20Skill%20Competency%20Test.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#1D4ED8] dark:text-blue-400 hover:underline"
            >
              <span>Official NSCT Competency Breakdown PDF</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </li>
        </ul>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-6 overflow-x-auto">
        <h2 className="font-display font-semibold text-lg text-slate-900 dark:text-white mb-3">
          Official 10-Subject Weightage Blueprint
        </h2>
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
              <th className="py-2 pr-4">Competency Domain</th>
              <th className="py-2 px-3">Weightage</th>
              <th className="py-2 px-3">Topics</th>
              <th className="py-2 pl-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {SYLLABUS_SUBJECTS.map((s) => (
              <tr key={s.id}>
                <td className="py-2.5 pr-4 font-medium text-slate-900 dark:text-white">{s.name}</td>
                <td className="py-2.5 px-3 font-mono tabular-nums">{s.weightage}%</td>
                <td className="py-2.5 px-3 font-mono tabular-nums">{s.topics.length}</td>
                <td className="py-2.5 pl-3">
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'subject', subjectId: s.id })}
                    className="text-[#1D4ED8] dark:text-blue-400 font-semibold hover:underline"
                  >
                    Study →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#0A1222] p-5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
        <strong>Independent Platform Notice:</strong> NSCT Mastery is an independent educational
        preparation platform. It is not affiliated with, endorsed by, or operated by the Higher
        Education Commission (HEC), PSEB, P@SHA, or Virtual University of Pakistan. All MCQs and
        mock tests are original practice items written for skill mastery and exam readiness.
      </div>
    </div>
  );
}

export function ContactPage() {
  const { firebaseUser, userProfile, showToast, navigate } = useApp();
  const [name, setName] = useState(userProfile?.displayName || '');
  const [email, setEmail] = useState(firebaseUser?.email || '');
  const [category, setCategory] = useState('Question Errata / Correction');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) {
      showToast('Please sign in first to submit verified feedback.');
      navigate({ page: 'login' });
      return;
    }
    setSending(true);
    try {
      await submitFeedbackDoc({
        uid: firebaseUser.uid,
        name: name.trim() || userProfile?.displayName || 'Student',
        email: email.trim() || firebaseUser.email || '',
        category,
        message: message.trim(),
      });
      setSent(true);
      setMessage('');
      showToast('Feedback submitted. Thank you!');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Contact & Content Feedback
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Report a question erratum, broken external link, or suggest new practice topics.
        </p>
      </div>

      <form
        onSubmit={(e) => void handleSubmit(e)}
        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-6 space-y-4"
      >
        {sent && (
          <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 p-3 text-xs text-emerald-700 dark:text-emerald-300">
            Your feedback has been recorded for review.
          </div>
        )}

        <div>
          <label className="block text-xs font-medium mb-1">Your Name</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
          >
            <option>Question Errata / Correction</option>
            <option>Resource Link Issue</option>
            <option>Feature Suggestion</option>
            <option>General Inquiry</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Message</label>
          <textarea
            rows={4}
            required
            minLength={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Include question ID or topic title if reporting an erratum..."
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={sending}
          className="px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-sm font-semibold"
        >
          {sending ? 'Submitting...' : 'Send Feedback'}
        </button>
      </form>
    </div>
  );
}

export function AdminPage() {
  const {
    isAdmin,
    firebaseUser,
    allQuestions,
    allResources,
    examConfig,
    showToast,
    navigate,
  } = useApp();

  const [tab, setTab] = useState<'coverage' | 'questions' | 'import' | 'resources' | 'blueprint' | 'feedback'>(
    'coverage'
  );
  const [dbQuestionCount, setDbQuestionCount] = useState<number | null>(null);
  const [syncingDb, setSyncingDb] = useState(false);
  const [syncProgressText, setSyncProgressText] = useState<string>('');
  const [feedbackList, setFeedbackList] = useState<
    { id: string; name: string; email: string; category: string; message: string; createdAtIso: string }[]
  >([]);

  // New question state
  const [subjectId, setSubjectId] = useState(SYLLABUS_SUBJECTS[0].id);
  const [topicId, setTopicId] = useState(SYLLABUS_SUBJECTS[0].topics[0].id);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(3);
  const [concept, setConcept] = useState('');
  const [statement, setStatement] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctIndex, setCorrectIndex] = useState<0 | 1 | 2 | 3>(0);
  const [explanation, setExplanation] = useState('');

  // Resource state
  const [resTitle, setResTitle] = useState('');
  const [resProvider, setResProvider] = useState('');
  const [resType, setResType] = useState<'video' | 'documentation'>('documentation');
  const [resDifficulty, setResDifficulty] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [resUrl, setResUrl] = useState('');

  // Bulk JSON import state
  const [bulkText, setBulkText] = useState('');

  // Blueprint config state
  const [totalQuestions, setTotalQuestions] = useState(examConfig.totalQuestions);
  const [durationMinutes, setDurationMinutes] = useState(examConfig.durationMinutes);
  const [weights, setWeights] = useState<Record<string, number>>(examConfig.weights);

  useEffect(() => {
    if (!isAdmin) return;
    const unsub = subscribeFeedbackList(setFeedbackList);
    void getFirestoreQuestionBankCount().then(setDbQuestionCount);
    return () => unsub();
  }, [isAdmin]);

  if (!firebaseUser || !isAdmin) {
    return (
      <div className="max-w-lg mx-auto py-12 text-center space-y-4">
        <Shield className="w-8 h-8 text-slate-400 mx-auto" />
        <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Administrator Access Restricted
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          This workspace is restricted to verified platform administrators. Student accounts cannot modify curriculum records or exam blueprints.
        </p>
        <button
          type="button"
          onClick={() => navigate({ page: 'dashboard' })}
          className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold"
        >
          Return to Student Dashboard
        </button>
      </div>
    );
  }

  const customQuestions = allQuestions.filter((q) => q.isCustom);
  const customResources = allResources.filter((r) => r.isCustom);
  const subjectTopics = SUBJECT_BY_ID[subjectId]?.topics || [];

  const handleCreateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedStmt = statement.trim();
    const isDuplicate = allQuestions.some(
      (q) => q.statement.trim().toLowerCase() === trimmedStmt.toLowerCase()
    );
    if (isDuplicate) {
      showToast('Duplicate question rejected: identical statement already exists.');
      return;
    }
    const opts: [string, string, string, string] = [
      optA.trim(),
      optB.trim(),
      optC.trim(),
      optD.trim(),
    ];
    if (opts.some((o) => !o) || trimmedStmt.length < 10 || explanation.trim().length < 10) {
      showToast('Complete all 4 options, statement (>=10 chars), and explanation (>=10 chars).');
      return;
    }
    const wrongExps: [string, string, string, string] = [
      correctIndex === 0 ? 'Correct answer.' : 'Incorrect option.',
      correctIndex === 1 ? 'Correct answer.' : 'Incorrect option.',
      correctIndex === 2 ? 'Correct answer.' : 'Incorrect option.',
      correctIndex === 3 ? 'Correct answer.' : 'Incorrect option.',
    ];
    await saveCustomQuestionDoc(firebaseUser.uid, {
      subjectId,
      topicId,
      difficulty,
      concept: concept.trim() || 'Core Concept',
      statement: trimmedStmt,
      options: opts,
      correctIndex,
      explanation: explanation.trim(),
      wrongOptionExplanations: wrongExps,
    });
    setStatement('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    setExplanation('');
    showToast('Custom MCQ published to bank.');
  };

  const handleBulkImport = async () => {
    try {
      const parsed = JSON.parse(bulkText) as Partial<McqQuestion>[];
      if (!Array.isArray(parsed)) throw new Error('JSON must be an array of question objects.');
      let added = 0;
      for (const item of parsed) {
        if (!item.subjectId || !item.topicId || !item.statement || !item.options || item.options.length !== 4 || !item.explanation) {
          continue;
        }
        const dup = allQuestions.some(
          (q) => q.statement.trim().toLowerCase() === item.statement!.trim().toLowerCase()
        );
        if (dup) continue;
        await saveCustomQuestionDoc(firebaseUser.uid, {
          subjectId: item.subjectId,
          topicId: item.topicId,
          difficulty: (item.difficulty as DifficultyLevel) || 3,
          concept: item.concept || 'Imported Concept',
          statement: item.statement,
          options: item.options as [string, string, string, string],
          correctIndex: (item.correctIndex as 0 | 1 | 2 | 3) ?? 0,
          explanation: item.explanation,
          wrongOptionExplanations: (item.wrongOptionExplanations as [string, string, string, string]) || [
            'Option A review',
            'Option B review',
            'Option C review',
            'Option D review',
          ],
        });
        added += 1;
      }
      showToast(`Imported ${added} valid non-duplicate MCQ(s).`);
      setBulkText('');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Invalid JSON payload.');
    }
  };

  const handleAddResource = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveCustomResourceDoc(firebaseUser.uid, {
      subjectId,
      topicId,
      title: resTitle.trim(),
      provider: resProvider.trim(),
      resourceType: resType,
      difficulty: resDifficulty,
      url: resUrl.trim(),
    });
    setResTitle('');
    setResProvider('');
    setResUrl('');
    showToast('Study resource added.');
  };

  const handleSaveBlueprint = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveExamConfigDoc(firebaseUser.uid, {
      totalQuestions,
      durationMinutes,
      weights,
    });
    showToast('Mock exam blueprint updated.');
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] dark:text-blue-400">
          Administrator Console
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
          Curriculum & Question Bank Manager
        </h1>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono tabular-nums">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4">
          <div className="font-sans text-xs text-slate-500">Total MCQs</div>
          <div className="text-2xl font-bold mt-1">{allQuestions.length}</div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4">
          <div className="font-sans text-xs text-slate-500">Custom Admin MCQs</div>
          <div className="text-2xl font-bold mt-1">{customQuestions.length}</div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4">
          <div className="font-sans text-xs text-slate-500">Study Resources</div>
          <div className="text-2xl font-bold mt-1">{allResources.length}</div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4">
          <div className="font-sans text-xs text-slate-500">User Feedback</div>
          <div className="text-2xl font-bold mt-1">{feedbackList.length}</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 text-xs font-semibold">
        {(
          [
            ['coverage', 'DB Sync & Coverage Report'],
            ['questions', 'Add / Manage MCQs'],
            ['import', 'Bulk JSON Import'],
            ['resources', 'Manage Resources'],
            ['blueprint', 'Mock Exam Blueprint'],
            ['feedback', 'Feedback Inbox'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-3.5 py-2 rounded-lg ${
              tab === id
                ? 'bg-[#1D4ED8] text-white'
                : 'border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'coverage' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] dark:text-blue-400">
                Firestore Persistence (`questionBank` collection)
              </div>
              <div className="text-sm text-slate-700 dark:text-slate-300 mt-1 font-mono tabular-nums">
                Curriculum MCQs: {allQuestions.length} · Synced in Firestore:{' '}
                {dbQuestionCount === null ? 'Checking...' : dbQuestionCount}
              </div>
              {syncProgressText && (
                <div className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                  {syncProgressText}
                </div>
              )}
            </div>
            <button
              type="button"
              disabled={syncingDb}
              onClick={async () => {
                setSyncingDb(true);
                setSyncProgressText('Preparing batch sync...');
                try {
                  const res = await syncQuestionsToFirestoreBank(
                    firebaseUser.uid,
                    allQuestions,
                    (done, total) => setSyncProgressText(`Synced ${done} / ${total} new MCQs...`)
                  );
                  setDbQuestionCount(res.totalInDb);
                  setSyncProgressText(
                    `Sync complete: ${res.newlySynced} inserted, ${res.skippedExisting} already in Firestore (${res.totalInDb} total).`
                  );
                  showToast(`Synced ${res.newlySynced} MCQs to Firestore.`);
                } finally {
                  setSyncingDb(false);
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 disabled:opacity-60 text-white text-xs font-semibold shrink-0"
            >
              <Database className="w-4 h-4" />
              <span>{syncingDb ? 'Syncing to Firestore...' : 'Sync Curriculum Bank to Firestore'}</span>
            </button>
          </div>

          <CoverageReport
            allQuestions={allQuestions}
            onSelectTopic={(tid) => navigate({ page: 'topic', topicId: tid })}
          />
        </div>
      )}

      {tab === 'questions' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => void handleCreateQuestion(e)}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-4"
          >
            <h2 className="font-display font-semibold text-base">Add Verified MCQ</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={subjectId}
                onChange={(e) => {
                  const sid = e.target.value;
                  setSubjectId(sid);
                  setTopicId(SUBJECT_BY_ID[sid]?.topics[0]?.id || '');
                }}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-xs"
              >
                {SYLLABUS_SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
              <select
                value={topicId}
                onChange={(e) => setTopicId(e.target.value)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-xs"
              >
                {subjectTopics.map((t) => (
                  <option key={t.id} value={t.id}>{t.title}</option>
                ))}
              </select>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(Number(e.target.value) as DifficultyLevel)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-xs"
              >
                {[1, 2, 3, 4, 5].map((d) => (
                  <option key={d} value={d}>Difficulty Level {d}</option>
                ))}
              </select>
            </div>
            <input
              type="text"
              placeholder="Concept Tag (e.g., Dijkstra Complexity)"
              value={concept}
              onChange={(e) => setConcept(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
            />
            <textarea
              rows={2}
              placeholder="Question statement..."
              value={statement}
              onChange={(e) => setStatement(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input type="text" placeholder="Option A" value={optA} onChange={(e) => setOptA(e.target.value)} required className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-xs" />
              <input type="text" placeholder="Option B" value={optB} onChange={(e) => setOptB(e.target.value)} required className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-xs" />
              <input type="text" placeholder="Option C" value={optC} onChange={(e) => setOptC(e.target.value)} required className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-xs" />
              <input type="text" placeholder="Option D" value={optD} onChange={(e) => setOptD(e.target.value)} required className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-xs" />
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span>Correct Option:</span>
              <select
                value={correctIndex}
                onChange={(e) => setCorrectIndex(Number(e.target.value) as 0 | 1 | 2 | 3)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-1.5"
              >
                <option value={0}>A</option>
                <option value={1}>B</option>
                <option value={2}>C</option>
                <option value={3}>D</option>
              </select>
            </div>
            <textarea
              rows={2}
              placeholder="Detailed explanation..."
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold"
            >
              <Plus className="w-4 h-4" />
              <span>Save MCQ</span>
            </button>
          </form>

          {customQuestions.length > 0 && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3">
              <h3 className="font-semibold text-sm">Custom Cloud MCQs ({customQuestions.length})</h3>
              {customQuestions.map((cq) => (
                <div key={cq.id} className="flex items-start justify-between gap-4 border-t border-slate-100 dark:border-slate-800 pt-3 text-xs">
                  <div>
                    <div className="font-medium text-slate-900 dark:text-white">{cq.statement}</div>
                    <div className="text-slate-500 mt-0.5">{SUBJECT_BY_ID[cq.subjectId]?.shortName} · L{cq.difficulty}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void deleteCustomQuestionDoc(cq.id)}
                    className="text-rose-600 hover:underline shrink-0"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'import' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3">
          <h2 className="font-display font-semibold text-base">Bulk Import MCQs (JSON Array)</h2>
          <p className="text-xs text-slate-500">
            Paste a JSON array of objects with <code>subjectId</code>, <code>topicId</code>, <code>difficulty</code>, <code>concept</code>, <code>statement</code>, <code>options</code> (4 strings), <code>correctIndex</code>, and <code>explanation</code>. Duplicates are automatically skipped.
          </p>
          <textarea
            rows={8}
            value={bulkText}
            onChange={(e) => setBulkText(e.target.value)}
            placeholder='[{"subjectId":"databases","topicId":"db-01","difficulty":2,"concept":"ACID","statement":"...","options":["A","B","C","D"],"correctIndex":0,"explanation":"..."}]'
            className="w-full font-mono text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] p-3"
          />
          <button
            type="button"
            onClick={() => void handleBulkImport()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold"
          >
            <Upload className="w-4 h-4" />
            <span>Validate & Import</span>
          </button>
        </div>
      )}

      {tab === 'resources' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => void handleAddResource(e)}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3"
          >
            <h2 className="font-display font-semibold text-base">Add Study Resource</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input type="text" placeholder="Resource Title" value={resTitle} onChange={(e) => setResTitle(e.target.value)} required className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-xs" />
              <input type="text" placeholder="Provider (e.g., MIT OCW, MDN)" value={resProvider} onChange={(e) => setResProvider(e.target.value)} required className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-xs" />
              <select value={resType} onChange={(e) => setResType(e.target.value as 'video' | 'documentation')} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-xs">
                <option value="documentation">Documentation / Article</option>
                <option value="video">Video Lecture</option>
              </select>
              <select value={resDifficulty} onChange={(e) => setResDifficulty(e.target.value as 'Beginner' | 'Intermediate' | 'Advanced')} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-xs">
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <input type="url" placeholder="https://..." value={resUrl} onChange={(e) => setResUrl(e.target.value)} required className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2 text-xs" />
            <button type="submit" className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold">
              Add Resource
            </button>
          </form>

          {customResources.length > 0 && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-2 text-xs">
              {customResources.map((cr) => (
                <div key={cr.id} className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                  <span>{cr.title} ({cr.provider})</span>
                  <button type="button" onClick={() => void deleteCustomResourceDoc(cr.id)} className="text-rose-600">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'blueprint' && (
        <form
          onSubmit={(e) => void handleSaveBlueprint(e)}
          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-4"
        >
          <h2 className="font-display font-semibold text-base">Mock Exam Blueprint Config</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-medium mb-1">Total Questions</label>
              <input
                type="number"
                min={10}
                max={200}
                value={totalQuestions}
                onChange={(e) => setTotalQuestions(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Duration (Minutes)</label>
              <input
                type="number"
                min={10}
                max={300}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-3 py-2"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {SYLLABUS_SUBJECTS.map((s) => (
              <div key={s.id} className="flex items-center justify-between gap-2">
                <span>{s.shortName}</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={weights[s.id] ?? s.mockQuestionCount}
                  onChange={(e) =>
                    setWeights((prev) => ({ ...prev, [s.id]: Number(e.target.value) }))
                  }
                  className="w-20 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0A1222] px-2 py-1 font-mono tabular-nums"
                />
              </div>
            ))}
          </div>
          <button type="submit" className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold">
            Save Blueprint Configuration
          </button>
        </form>
      )}

      {tab === 'feedback' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3">
          <h2 className="font-display font-semibold text-base">Student Feedback & Errata Reports</h2>
          {feedbackList.length === 0 ? (
            <p className="text-xs text-slate-500">No feedback submissions yet.</p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {feedbackList.map((fb) => (
                <div key={fb.id} className="py-3 space-y-1">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    {fb.category} · {fb.name} ({fb.email})
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">{fb.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
