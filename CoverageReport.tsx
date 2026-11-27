import React, { useMemo, useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronRight, Clock } from 'lucide-react';
import { SYLLABUS_SUBJECTS } from '../data/syllabus';
import { inferQuestionType, type McqQuestion } from '../types/nsct';

export interface TopicCoverageRow {
  topicId: string;
  order: number;
  title: string;
  hasComprehensiveNotes: boolean;
  conceptual: number;
  application: number;
  advanced: number;
  expert: number;
  total: number;
  status: 'completed' | 'in_progress' | 'pending';
}

export const TOPIC_TARGETS = {
  conceptual: 20,
  application: 15,
  advanced: 10,
  expert: 5,
  total: 50,
};

export function CoverageReport({
  allQuestions,
  onSelectTopic,
}: {
  allQuestions: McqQuestion[];
  onSelectTopic?: (topicId: string) => void;
}) {
  const [expandedSubject, setExpandedSubject] = useState<string | null>('problem-solving');

  const report = useMemo(() => {
    const byTopic = new Map<string, McqQuestion[]>();
    for (const q of allQuestions) {
      const list = byTopic.get(q.topicId) || [];
      list.push(q);
      byTopic.set(q.topicId, list);
    }

    let completedTopicsTotal = 0;
    let inProgressTopicsTotal = 0;
    let pendingTopicsTotal = 0;

    const subjects = SYLLABUS_SUBJECTS.map((s) => {
      const topics: TopicCoverageRow[] = s.topics.map((t) => {
        const qs = byTopic.get(t.id) || [];
        let conceptual = 0;
        let application = 0;
        let advanced = 0;
        let expert = 0;
        for (const q of qs) {
          const qt = inferQuestionType(q);
          if (qt === 'conceptual') conceptual += 1;
          else if (qt === 'application') application += 1;
          else if (qt === 'advanced') advanced += 1;
          else if (qt === 'expert') expert += 1;
        }
        const sc = t.studyContent;
        const hasComprehensiveNotes = Boolean(
          sc.summary &&
            sc.definitions.length >= 1 &&
            sc.coreConcepts.length >= 2 &&
            sc.practicalExample?.description &&
            sc.examKeyPoints.length >= 1
        );
        const total = qs.length;
        const meetsAllThresholds =
          hasComprehensiveNotes &&
          conceptual >= TOPIC_TARGETS.conceptual &&
          application >= TOPIC_TARGETS.application &&
          advanced >= TOPIC_TARGETS.advanced &&
          expert >= TOPIC_TARGETS.expert;

        const status: TopicCoverageRow['status'] = meetsAllThresholds
          ? 'completed'
          : total > 0
          ? 'in_progress'
          : 'pending';

        if (status === 'completed') completedTopicsTotal += 1;
        else if (status === 'in_progress') inProgressTopicsTotal += 1;
        else pendingTopicsTotal += 1;

        return {
          topicId: t.id,
          order: t.order,
          title: t.title,
          hasComprehensiveNotes,
          conceptual,
          application,
          advanced,
          expert,
          total,
          status,
        };
      });

      const subTotals = topics.reduce(
        (acc, t) => ({
          conceptual: acc.conceptual + t.conceptual,
          application: acc.application + t.application,
          advanced: acc.advanced + t.advanced,
          expert: acc.expert + t.expert,
          total: acc.total + t.total,
          completed: acc.completed + (t.status === 'completed' ? 1 : 0),
        }),
        { conceptual: 0, application: 0, advanced: 0, expert: 0, total: 0, completed: 0 }
      );

      return {
        subjectId: s.id,
        name: s.name,
        shortName: s.shortName,
        topicCount: s.topics.length,
        topics,
        ...subTotals,
      };
    });

    return {
      subjects,
      completedTopicsTotal,
      inProgressTopicsTotal,
      pendingTopicsTotal,
      totalTopics: completedTopicsTotal + inProgressTopicsTotal + pendingTopicsTotal,
    };
  }, [allQuestions]);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="font-display font-semibold text-base text-slate-900 dark:text-white">
            Syllabus Coverage Report (Target: 50 MCQs / Topic = 20 Conceptual · 15 Application · 10 Advanced · 5 Expert)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono tabular-nums">
            Completed Topics: {report.completedTopicsTotal}/{report.totalTopics} · In Progress:{' '}
            {report.inProgressTopicsTotal} · Pending: {report.pendingTopicsTotal} · Total Bank:{' '}
            {allQuestions.length} MCQs
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
              <th className="py-2 pr-3">Subject / Topic</th>
              <th className="py-2 px-2">Notes</th>
              <th className="py-2 px-2">Conceptual</th>
              <th className="py-2 px-2">Application</th>
              <th className="py-2 px-2">Advanced</th>
              <th className="py-2 px-2">Expert</th>
              <th className="py-2 px-2">Total MCQs</th>
              <th className="py-2 pl-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono tabular-nums">
            {report.subjects.map((sub) => {
              const isOpen = expandedSubject === sub.subjectId;
              return (
                <React.Fragment key={sub.subjectId}>
                  <tr
                    className="bg-slate-50/70 dark:bg-[#0A1222]/60 cursor-pointer hover:bg-slate-100/70 dark:hover:bg-slate-800/40"
                    onClick={() =>
                      setExpandedSubject(isOpen ? null : sub.subjectId)
                    }
                  >
                    <td className="py-2.5 pr-3 font-sans font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                      {isOpen ? (
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      )}
                      <span>
                        {sub.shortName} ({sub.completed}/{sub.topicCount} topics complete)
                      </span>
                    </td>
                    <td className="py-2.5 px-2 text-emerald-600">{sub.topicCount}/{sub.topicCount}</td>
                    <td className="py-2.5 px-2">{sub.conceptual}</td>
                    <td className="py-2.5 px-2">{sub.application}</td>
                    <td className="py-2.5 px-2">{sub.advanced}</td>
                    <td className="py-2.5 px-2">{sub.expert}</td>
                    <td className="py-2.5 px-2 font-semibold text-[#1D4ED8] dark:text-blue-400">
                      {sub.total} / {sub.topicCount * 50}
                    </td>
                    <td className="py-2.5 pl-2 font-sans">
                      {sub.completed === sub.topicCount ? (
                        <span className="text-emerald-600 font-semibold">Completed</span>
                      ) : sub.total > 0 ? (
                        <span className="text-amber-600 font-semibold">In Progress</span>
                      ) : (
                        <span className="text-slate-500">Pending</span>
                      )}
                    </td>
                  </tr>

                  {isOpen &&
                    sub.topics.map((t) => (
                      <tr key={t.topicId} className="hover:bg-slate-50 dark:hover:bg-slate-800/20">
                        <td className="py-2 pr-3 pl-6 font-sans text-slate-700 dark:text-slate-300">
                          {onSelectTopic ? (
                            <button
                              type="button"
                              onClick={() => onSelectTopic(t.topicId)}
                              className="hover:text-[#1D4ED8] hover:underline text-left"
                            >
                              {String(t.order).padStart(2, '0')}. {t.title}
                            </button>
                          ) : (
                            <span>
                              {String(t.order).padStart(2, '0')}. {t.title}
                            </span>
                          )}
                        </td>
                        <td className="py-2 px-2">
                          {t.hasComprehensiveNotes ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Clock className="w-3.5 h-3.5 text-amber-500" />
                          )}
                        </td>
                        <td className="py-2 px-2">
                          {t.conceptual}/{TOPIC_TARGETS.conceptual}
                        </td>
                        <td className="py-2 px-2">
                          {t.application}/{TOPIC_TARGETS.application}
                        </td>
                        <td className="py-2 px-2">
                          {t.advanced}/{TOPIC_TARGETS.advanced}
                        </td>
                        <td className="py-2 px-2">
                          {t.expert}/{TOPIC_TARGETS.expert}
                        </td>
                        <td className="py-2 px-2 font-semibold">
                          {t.total}/{TOPIC_TARGETS.total}
                        </td>
                        <td className="py-2 pl-2 font-sans">
                          {t.status === 'completed' ? (
                            <span className="text-emerald-600 font-semibold">Completed</span>
                          ) : t.status === 'in_progress' ? (
                            <span className="text-amber-600">In Progress</span>
                          ) : (
                            <span className="text-slate-400">Pending</span>
                          )}
                        </td>
                      </tr>
                    ))}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
