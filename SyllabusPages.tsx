import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  ExternalLink,
  PlayCircle,
  Search,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  ALL_TOPICS,
  SUBJECT_BY_ID,
  SYLLABUS_SUBJECTS,
  TOPIC_BY_ID,
} from '../data/syllabus';
import { CodeBlock } from '../components/CodeBlock';
import { CoverageReport } from '../components/CoverageReport';
import { TopicDiagram } from '../components/TopicDiagram';

export function SyllabusPage() {
  const { navigate, topicProgress, allQuestions, allResources } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>({
    'problem-solving': true,
  });
  const [showCoverage, setShowCoverage] = useState(false);

  const completedSet = useMemo(
    () => new Set(topicProgress.filter((t) => t.completed).map((t) => t.topicId)),
    [topicProgress]
  );

  const qLower = searchQuery.trim().toLowerCase();

  const filteredSubjects = useMemo(() => {
    return SYLLABUS_SUBJECTS.filter((s) => subjectFilter === 'all' || s.id === subjectFilter)
      .map((s) => {
        if (!qLower) return s;
        const matchedTopics = s.topics.filter(
          (t) =>
            t.title.toLowerCase().includes(qLower) ||
            t.subtopics.some((st) => st.toLowerCase().includes(qLower)) ||
            t.studyContent.summary.toLowerCase().includes(qLower)
        );
        if (s.name.toLowerCase().includes(qLower)) return s;
        return { ...s, topics: matchedTopics };
      })
      .filter((s) => s.topics.length > 0);
  }, [subjectFilter, qLower]);

  const toggleExpand = (id: string) => {
    setExpandedSubjects((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Complete HEC NSCT Syllabus ({ALL_TOPICS.length} Topics)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Official 10-subject competency blueprint with interactive study notes, examples, and completion tracking.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCoverage((v) => !v)}
          className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
        >
          {showCoverage ? 'Hide Content Coverage Tracker' : 'View Content Coverage Tracker'}
        </button>
      </div>

      {/* Honest Content Coverage Tracker */}
      {showCoverage && (
        <CoverageReport
          allQuestions={allQuestions}
          onSelectTopic={(tid) => navigate({ page: 'topic', topicId: tid })}
        />
      )}

      {/* Search & Subject Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search any NSCT subject, topic, algorithm, or subtopic..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1A2E] text-sm"
          />
        </div>
        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1A2E] px-3.5 py-2.5 text-sm"
        >
          <option value="all">All 10 Subjects</option>
          {SYLLABUS_SUBJECTS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.shortName} ({s.weightage}%)
            </option>
          ))}
        </select>
      </div>

      {/* Expandable Tree */}
      <div className="space-y-3">
        {filteredSubjects.map((subj) => {
          const isOpen = Boolean(expandedSubjects[subj.id] || qLower || subjectFilter !== 'all');
          const doneCount = subj.topics.filter((t) => completedSet.has(t.id)).length;
          return (
            <div
              key={subj.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] overflow-hidden"
            >
              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => toggleExpand(subj.id)}
                  className="flex items-start gap-3 text-left flex-1"
                >
                  {isOpen ? (
                    <ChevronDown className="w-5 h-5 text-slate-400 mt-0.5 shrink-0" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-slate-400 mt-0.5 shrink-0" />
                  )}
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                      <span>{subj.code}</span>
                      <span>·</span>
                      <span className="text-[#1D4ED8] dark:text-blue-400 font-semibold">
                        {subj.weightage}% Weight ({subj.mockQuestionCount} Qs)
                      </span>
                      <span>·</span>
                      <span className="tabular-nums">
                        {doneCount}/{subj.topics.length} completed
                      </span>
                    </div>
                    <h2 className="font-display font-semibold text-base sm:text-lg text-slate-900 dark:text-white mt-0.5">
                      {subj.name}
                    </h2>
                  </div>
                </button>

                <div className="flex items-center gap-2 pl-8 sm:pl-0">
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'subject', subjectId: subj.id })}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                  >
                    Subject Details
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'practice', subjectId: subj.id })}
                    className="px-3 py-1.5 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-xs font-semibold whitespace-nowrap"
                  >
                    Practice Subject
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="border-t border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/80">
                  {subj.topics.map((topic) => {
                    const isDone = completedSet.has(topic.id);
                    return (
                      <div
                        key={topic.id}
                        className="px-4 sm:px-6 py-3 flex items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/30"
                      >
                        <button
                          type="button"
                          onClick={() => navigate({ page: 'topic', topicId: topic.id })}
                          className="flex items-start gap-3 text-left flex-1 min-w-0"
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-300 dark:text-slate-600 mt-0.5 shrink-0" />
                          )}
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                              <span className="font-mono text-xs text-slate-400 mr-2">
                                {String(topic.order).padStart(2, '0')}
                              </span>
                              {topic.title}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                              {topic.subtopics.join(' · ')}
                            </div>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => navigate({ page: 'topic', topicId: topic.id })}
                          className="text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                        >
                          Study Notes →
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SubjectDetailPage({ subjectId }: { subjectId: string }) {
  const { navigate, topicProgress, toggleTopicCompletion, allQuestions } = useApp();
  const subject = SUBJECT_BY_ID[subjectId];
  if (!subject) {
    return (
      <div className="py-12 text-center space-y-3">
        <p className="text-slate-500">Subject not found.</p>
        <button
          type="button"
          onClick={() => navigate({ page: 'syllabus' })}
          className="text-sm font-semibold text-[#1D4ED8] hover:underline"
        >
          Back to Syllabus
        </button>
      </div>
    );
  }

  const completedSet = new Set(topicProgress.filter((t) => t.completed).map((t) => t.topicId));
  const doneCount = subject.topics.filter((t) => completedSet.has(t.id)).length;
  const pct = Math.round((doneCount / subject.topics.length) * 100);
  const subjectQuestions = allQuestions.filter((q) => q.subjectId === subject.id);

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => navigate({ page: 'syllabus' })}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>All 10 Subjects</span>
      </button>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-[#1D4ED8] dark:text-blue-400 font-semibold">
              {subject.code} · {subject.weightage}% Exam Weightage · {subject.mockQuestionCount} Mock Exam Questions
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
              {subject.name}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-3xl">
              {subject.description}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'practice', subjectId: subject.id })}
            className="px-4 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-sm font-semibold whitespace-nowrap shrink-0"
          >
            Practice {subjectQuestions.length} MCQs
          </button>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-[#0A1222] border border-slate-200 dark:border-slate-800 p-3.5 text-xs text-slate-700 dark:text-slate-300">
          <span className="font-semibold">NSCT Exam Focus: </span>
          {subject.focusNote}
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400">
            <span>
              Completion: {doneCount} / {subject.topics.length} topics
            </span>
            <span>{pct}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-[#1D4ED8] dark:bg-blue-500 rounded-full" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {subject.topics.map((topic) => {
          const isDone = completedSet.has(topic.id);
          const qCount = subjectQuestions.filter((q) => q.topicId === topic.id).length;
          return (
            <div
              key={topic.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => void toggleTopicCompletion(subject.id, topic.id)}
                  aria-label="Toggle topic completion"
                  className="mt-0.5 shrink-0"
                >
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600 hover:text-blue-500" />
                  )}
                </button>
                <div>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'topic', topicId: topic.id })}
                    className="text-left font-display font-semibold text-base text-slate-900 dark:text-white hover:text-[#1D4ED8] dark:hover:text-blue-400"
                  >
                    {String(topic.order).padStart(2, '0')}. {topic.title}
                  </button>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {topic.subtopics.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 pl-8 sm:pl-0 shrink-0">
                {qCount > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      navigate({ page: 'practice', subjectId: subject.id, topicId: topic.id })
                    }
                    className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                  >
                    {qCount} MCQs
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => navigate({ page: 'topic', topicId: topic.id })}
                  className="px-3.5 py-1.5 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-xs font-semibold whitespace-nowrap"
                >
                  Open Notes
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function TopicStudyPage({ topicId }: { topicId: string }) {
  const {
    navigate,
    topicProgress,
    toggleTopicCompletion,
    allQuestions,
    allResources,
  } = useApp();

  const topic = TOPIC_BY_ID[topicId];
  if (!topic) {
    return (
      <div className="py-12 text-center">
        <p className="text-slate-500">Topic not found.</p>
      </div>
    );
  }

  const subject = SUBJECT_BY_ID[topic.subjectId];
  const isCompleted = topicProgress.some((t) => t.topicId === topic.id && t.completed);
  const topicResources = allResources.filter((r) => r.topicId === topic.id);
  const topicQuestions = allQuestions.filter((q) => q.topicId === topic.id);
  const subjectTopics = subject?.topics || [];
  const currentIdx = subjectTopics.findIndex((t) => t.id === topic.id);
  const prevTopic = currentIdx > 0 ? subjectTopics[currentIdx - 1] : null;
  const nextTopic =
    currentIdx >= 0 && currentIdx < subjectTopics.length - 1
      ? subjectTopics[currentIdx + 1]
      : null;

  const sc = topic.studyContent;

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <button type="button" onClick={() => navigate({ page: 'syllabus' })} className="hover:underline">
          Syllabus
        </button>
        <span>/</span>
        <button
          type="button"
          onClick={() => navigate({ page: 'subject', subjectId: topic.subjectId })}
          className="hover:underline"
        >
          {subject?.shortName}
        </button>
        <span>/</span>
        <span className="text-slate-900 dark:text-slate-200 font-medium">
          Topic {topic.order}
        </span>
      </div>

      {/* Topic Header */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-[#1D4ED8] dark:text-blue-400 font-semibold">
              {subject?.name} · Topic {String(topic.order).padStart(2, '0')}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
              {topic.title}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
              Subtopics: {topic.subtopics.join(' · ')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => void toggleTopicCompletion(topic.subjectId, topic.id, 180)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold shrink-0 transition-colors ${
              isCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'Completed' : 'Mark as Completed'}</span>
          </button>
        </div>

        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          {sc.summary}
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={() =>
              navigate({
                page: 'practice',
                subjectId: topic.subjectId,
                topicId: topicQuestions.length > 0 ? topic.id : undefined,
              })
            }
            className="px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-xs font-semibold"
          >
            {topicQuestions.length > 0
              ? `Practice ${topicQuestions.length} Topic MCQ${topicQuestions.length > 1 ? 's' : ''}`
              : `Practice ${subject?.shortName} MCQs`}
          </button>
        </div>
      </div>

      {/* Definitions & Core Concepts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3">
          <h2 className="font-display font-semibold text-base text-slate-900 dark:text-white">
            Key Definitions
          </h2>
          <dl className="space-y-3 text-sm">
            {sc.definitions.map((d) => (
              <div key={d.term}>
                <dt className="font-semibold text-slate-900 dark:text-slate-100">{d.term}</dt>
                <dd className="text-slate-600 dark:text-slate-300 mt-0.5 text-xs leading-relaxed">
                  {d.definition}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3">
          <h2 className="font-display font-semibold text-base text-slate-900 dark:text-white">
            Core & Advanced Concepts
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-4">
            {sc.coreConcepts.map((c) => (
              <li key={c} className="leading-relaxed">{c}</li>
            ))}
            {sc.advancedConcepts.map((c) => (
              <li key={c} className="leading-relaxed text-slate-900 dark:text-slate-100 font-medium">
                {c}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Diagram */}
      <TopicDiagram type={sc.diagramType} />

      {/* Practical Example */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-2">
        <h2 className="font-display font-semibold text-base text-slate-900 dark:text-white">
          Practical Worked Example: {sc.practicalExample.title}
        </h2>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {sc.practicalExample.description}
        </p>
        {sc.practicalExample.code && (
          <CodeBlock code={sc.practicalExample.code} language={sc.practicalExample.language} />
        )}
      </section>

      {/* Comparison Table if present */}
      {sc.comparisonTable && (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 overflow-x-auto">
          <h2 className="font-display font-semibold text-base text-slate-900 dark:text-white mb-3">
            {sc.comparisonTable.title}
          </h2>
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                {sc.comparisonTable.headers.map((h) => (
                  <th key={h} className="py-2 pr-4 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {sc.comparisonTable.rows.map((row, idx) => (
                <tr key={idx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="py-2 pr-4 text-slate-700 dark:text-slate-300">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* Formulas, Misconceptions & Key Exam Takeaways */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3">
          <h2 className="font-display font-semibold text-base text-slate-900 dark:text-white">
            Formulas & Important Rules
          </h2>
          <ul className="space-y-2 text-xs font-mono text-slate-800 dark:text-slate-200">
            {sc.formulasAndDetails.map((f) => (
              <li key={f} className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#0A1222] border border-slate-200 dark:border-slate-800">
                {f}
              </li>
            ))}
          </ul>
          <h3 className="font-display font-semibold text-sm text-slate-900 dark:text-white pt-2">
            High-Yield Exam Takeaways
          </h3>
          <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4">
            {sc.examKeyPoints.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3">
          <h2 className="font-display font-semibold text-base text-slate-900 dark:text-white">
            Common Misconceptions & Traps
          </h2>
          <ul className="space-y-2 text-xs text-rose-800 dark:text-rose-300 list-disc pl-4">
            {sc.commonMisconceptions.map((m) => (
              <li key={m} className="leading-relaxed">{m}</li>
            ))}
          </ul>

          <h3 className="font-display font-semibold text-sm text-slate-900 dark:text-white pt-2">
            Recommended Study Order Guide
          </h3>
          <dl className="space-y-1.5 text-xs">
            <div><span className="font-semibold">Study first:</span> {sc.studyOrder.studyFirst}</div>
            <div><span className="font-semibold">Dependencies:</span> {sc.studyOrder.dependencies}</div>
            <div><span className="font-semibold">Memorize:</span> {sc.studyOrder.memorize}</div>
            <div><span className="font-semibold">Understand practically:</span> {sc.studyOrder.understandPractically}</div>
            <div><span className="font-semibold">Frequently confused:</span> {sc.studyOrder.frequentlyConfused}</div>
            <div><span className="font-semibold">Numerical practice:</span> {sc.studyOrder.numericalPractice}</div>
          </dl>
        </section>
      </div>

      {/* Curated Study Resources */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-3">
        <h2 className="font-display font-semibold text-base text-slate-900 dark:text-white">
          Verified Study Resources for This Topic
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {topicResources.map((res) => (
            <a
              key={res.id}
              href={res.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 hover:border-blue-400 dark:hover:border-blue-600 transition-colors flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-2.5">
                {res.resourceType === 'video' ? (
                  <PlayCircle className="w-4 h-4 text-rose-600 mt-0.5 shrink-0" />
                ) : (
                  <BookOpen className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400 mt-0.5 shrink-0" />
                )}
                <div>
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {res.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {res.provider} · {res.difficulty}
                  </div>
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-1" />
            </a>
          ))}
        </div>
      </section>

      {/* Previous / Next Topic Footer */}
      <div className="flex items-center justify-between pt-2">
        {prevTopic ? (
          <button
            type="button"
            onClick={() => navigate({ page: 'topic', topicId: prevTopic.id })}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#1D4ED8]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{prevTopic.title}</span>
          </button>
        ) : (
          <span />
        )}
        {nextTopic && (
          <button
            type="button"
            onClick={() => navigate({ page: 'topic', topicId: nextTopic.id })}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline"
          >
            <span>Next: {nextTopic.title}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
