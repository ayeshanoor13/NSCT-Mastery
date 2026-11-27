import React, { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, PlayCircle, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUBJECT_BY_ID, SYLLABUS_SUBJECTS, TOPIC_BY_ID } from '../data/syllabus';

export function ResourcesLibraryPage() {
  const { allResources, navigate } = useApp();
  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'video' | 'documentation'>('all');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allResources.filter((r) => {
      if (subjectFilter !== 'all' && r.subjectId !== subjectFilter) return false;
      if (typeFilter !== 'all' && r.resourceType !== typeFilter) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.provider.toLowerCase().includes(q) ||
        (TOPIC_BY_ID[r.topicId]?.title.toLowerCase().includes(q) ?? false)
      );
    });
  }, [allResources, search, subjectFilter, typeFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Study Resources Library ({allResources.length} Curated Links)
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Verified lectures (Neso Academy, Abdul Bari, Gate Smashers, MIT OCW, 3Blue1Brown, StatQuest) and official documentation mapped topic-by-topic.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search resource title, provider, or topic..."
            className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1A2E] text-sm"
          />
        </div>
        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1A2E] px-3 py-2.5 text-sm"
        >
          <option value="all">All 10 Subjects</option>
          {SYLLABUS_SUBJECTS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as 'all' | 'video' | 'documentation')}
          className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1A2E] px-3 py-2.5 text-sm"
        >
          <option value="all">All Formats (Video & Docs)</option>
          <option value="video">Video Lectures</option>
          <option value="documentation">Written References / Docs</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.slice(0, 80).map((res) => {
          const subj = SUBJECT_BY_ID[res.subjectId];
          const top = TOPIC_BY_ID[res.topicId];
          return (
            <div
              key={res.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4 flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  {res.resourceType === 'video' ? (
                    <PlayCircle className="w-4 h-4 text-rose-600 mt-0.5 shrink-0" />
                  ) : (
                    <BookOpen className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400 mt-0.5 shrink-0" />
                  )}
                  <div>
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-sm text-slate-900 dark:text-white hover:text-[#1D4ED8] dark:hover:text-blue-400 inline-flex items-center gap-1.5"
                    >
                      <span>{res.title}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {res.provider} · {res.difficulty} · {subj?.shortName}
                    </div>
                  </div>
                </div>
              </div>
              {top && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-500 dark:text-slate-400 truncate pr-2">
                    Topic: {top.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'topic', topicId: top.id })}
                    className="font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline whitespace-nowrap"
                  >
                    Study Notes →
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {filtered.length > 80 && (
        <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
          Showing top 80 of {filtered.length} matching resources. Narrow your search or subject filter to see specific items.
        </p>
      )}
    </div>
  );
}
