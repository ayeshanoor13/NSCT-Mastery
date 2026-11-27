import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, ClipboardCheck, GraduationCap, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SYLLABUS_SUBJECTS, TOTAL_SYLLABUS_TOPICS } from '../data/syllabus';

export function LandingPage() {
  const { navigate, allQuestions, allResources, firebaseUser } = useApp();

  return (
    <div className="space-y-20 pb-8">
      {/* Hero Section */}
      <section className="pt-4 sm:pt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#1D4ED8] dark:text-blue-400">
            HEC National Skills Competency Test Preparation
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
            Master Every Concept. Practice Every Challenge. Excel in NSCT.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            Structured study notes, step-by-step code traces, conceptual diagrams, and a weighted
            100-question CBT mock exam built around the official 10-competency HEC NSCT syllabus
            for Pakistani BS CS, SE, IT, AI, and Data Science undergraduates.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => navigate({ page: firebaseUser ? 'dashboard' : 'register' })}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white font-semibold text-sm transition-colors"
            >
              <span>{firebaseUser ? 'Open Student Dashboard' : 'Start Free Preparation'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'syllabus' })}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1A2E] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-slate-100 font-semibold text-sm transition-colors"
            >
              <Layers className="w-4 h-4" />
              <span>Explore 149 Official Topics</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'mock-exam' })}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-lg text-slate-700 dark:text-slate-300 hover:text-[#1D4ED8] dark:hover:text-blue-400 font-semibold text-sm transition-colors"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Launch 100Q Mock Exam</span>
            </button>
          </div>

          <div className="pt-4 grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800 max-w-xl">
            <div>
              <div className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                {SYLLABUS_SUBJECTS.length}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Official Subjects</div>
            </div>
            <div>
              <div className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                {TOTAL_SYLLABUS_TOPICS}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Syllabus Topics</div>
            </div>
            <div>
              <div className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                {allQuestions.length}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Curated MCQs</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] shadow-sm">
            <img
              src="/src/assets/images/hero_cs_studio_1795764881950.jpg"
              alt="Pakistani computing undergraduate studying algorithms and system design"
              referrerPolicy="no-referrer"
              className="w-full h-72 sm:h-80 object-cover"
            />
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
              <span>10 Competencies · Weighted 100Q CBT Blueprint</span>
              <span className="font-mono tabular-nums font-medium text-slate-900 dark:text-slate-200">
                120 min
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Official 10-Subject Weightage Blueprint */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Official HEC NSCT Weightage Blueprint
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Click any subject to inspect its full topic tree, study notes, resources, and targeted MCQs.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'syllabus' })}
            className="text-sm font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline whitespace-nowrap"
          >
            View Complete Syllabus Tree →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {SYLLABUS_SUBJECTS.map((subj) => (
            <button
              key={subj.id}
              type="button"
              onClick={() => navigate({ page: 'subject', subjectId: subj.id })}
              className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] p-4 hover:border-blue-400 dark:hover:border-blue-600 transition-colors flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                  <span>{subj.code}</span>
                  <span className="font-semibold text-[#1D4ED8] dark:text-blue-400 tabular-nums">
                    {subj.weightage}% · {subj.mockQuestionCount} Qs
                  </span>
                </div>
                <h3 className="font-display font-semibold text-sm text-slate-900 dark:text-white mt-2 leading-snug">
                  {subj.name}
                </h3>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums pt-2 border-t border-slate-100 dark:border-slate-800">
                {subj.topics.length} Topics
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* CBT Mock Simulator Preview */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1A2E] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 bg-slate-100 dark:bg-[#0A1222]">
          <img
            src="/src/assets/images/exam_hall_preview_1795764883521.jpg"
            alt="Computer-based NSCT mock examination simulator workstation"
            referrerPolicy="no-referrer"
            className="w-full h-64 lg:h-full object-cover"
          />
        </div>
        <div className="lg:col-span-7 p-6 sm:p-10 space-y-5 flex flex-col justify-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Practice Simulator Configuration
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Realistic 100-Question CBT Mock Examination
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Simulate timed 120-minute NSCT test conditions with weighted sampling across all 10
            competency areas, a 100-question palette (Attempted, Unattempted, Marked for Review),
            automatic submission when time expires, and detailed post-exam analytics.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700 dark:text-slate-300">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Strict timed mode (no spoilers during exam)</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>All-4-option explanations after submission</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Automatic Mistake Notebook capture</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{allResources.length} curated videos & docs linked</span>
            </li>
          </ul>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate({ page: 'mock-exam' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-sm font-semibold transition-colors"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Start 100Q Mock Exam</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'practice', preset: 'standard' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-semibold transition-colors"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Practice by Topic or Difficulty</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'resources' })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-[#1D4ED8] dark:hover:text-blue-400"
            >
              <BookOpen className="w-4 h-4" />
              <span>Browse Study Library</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
