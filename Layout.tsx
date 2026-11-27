import React, { useState } from 'react';
import {
  BarChart3,
  BookMarked,
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  HelpCircle,
  Home,
  Layers,
  LogOut,
  Menu,
  Moon,
  NotebookPen,
  RefreshCw,
  Shield,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { AppRoute } from '../types/nsct';

const WORKSPACE_PAGES = new Set([
  'dashboard',
  'syllabus',
  'subject',
  'topic',
  'resources',
  'practice',
  'results',
  'analytics',
  'revision',
  'bookmarks',
  'mistakes',
  'profile',
  'admin',
]);

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    route,
    navigate,
    firebaseUser,
    isAdmin,
    userProfile,
    theme,
    toggleTheme,
    logout,
    toastMessage,
    analytics,
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isMockExamFullscreen = route.page === 'mock-exam';
  const showSidebar = WORKSPACE_PAGES.has(route.page);

  if (isMockExamFullscreen) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#070D19] text-slate-900 dark:text-slate-100">
        {children}
      </div>
    );
  }

  const sidebarItems: { label: string; route: AppRoute; icon: React.ReactNode; badge?: string }[] = [
    { label: 'Dashboard', route: { page: 'dashboard' }, icon: <Home className="w-4 h-4" /> },
    { label: 'Complete Syllabus', route: { page: 'syllabus' }, icon: <Layers className="w-4 h-4" /> },
    { label: 'Study Resources', route: { page: 'resources' }, icon: <BookOpen className="w-4 h-4" /> },
    { label: 'MCQ Practice', route: { page: 'practice', preset: 'standard' }, icon: <ClipboardCheck className="w-4 h-4" /> },
    { label: 'Mock Exam (100Q)', route: { page: 'mock-exam' }, icon: <GraduationCap className="w-4 h-4" /> },
    { label: 'Analytics', route: { page: 'analytics' }, icon: <BarChart3 className="w-4 h-4" /> },
    { label: 'Revision Center', route: { page: 'revision' }, icon: <RefreshCw className="w-4 h-4" /> },
    { label: 'Mistake Notebook', route: { page: 'mistakes' }, icon: <NotebookPen className="w-4 h-4" />, badge: analytics.dueMistakesCount > 0 ? String(analytics.dueMistakesCount) : undefined },
    { label: 'Bookmarks', route: { page: 'bookmarks' }, icon: <BookMarked className="w-4 h-4" /> },
    { label: 'Profile & Settings', route: { page: 'profile' }, icon: <User className="w-4 h-4" /> },
  ];

  if (isAdmin) {
    sidebarItems.push({
      label: 'Admin Panel',
      route: { page: 'admin' },
      icon: <Shield className="w-4 h-4" />,
    });
  }

  const isActive = (itemRoute: AppRoute) => {
    if (itemRoute.page === route.page) return true;
    if (itemRoute.page === 'syllabus' && (route.page === 'subject' || route.page === 'topic')) {
      return true;
    }
    return false;
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#070D19] text-slate-900 dark:text-slate-100">
      {/* 3-Zone Single-Row Top Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800/90 bg-white/95 dark:bg-[#0B1222]/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigate({ page: 'landing' })}
            className="flex items-center gap-2.5 text-left shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-[#1D4ED8] flex items-center justify-center text-white font-bold text-sm tracking-tight">
              NM
            </div>
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
              NSCT Mastery
            </span>
          </button>

          {/* Zone 2: 5 concise top-level navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => navigate({ page: 'syllabus' })}
              className={`whitespace-nowrap transition-colors ${
                route.page === 'syllabus' || route.page === 'subject' || route.page === 'topic'
                  ? 'text-[#1D4ED8] dark:text-blue-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Syllabus
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'practice', preset: 'standard' })}
              className={`whitespace-nowrap transition-colors ${
                route.page === 'practice'
                  ? 'text-[#1D4ED8] dark:text-blue-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Practice
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'mock-exam' })}
              className="whitespace-nowrap text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Mock Exam
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'resources' })}
              className={`whitespace-nowrap transition-colors ${
                route.page === 'resources'
                  ? 'text-[#1D4ED8] dark:text-blue-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Resources
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'about' })}
              className={`whitespace-nowrap transition-colors ${
                route.page === 'about'
                  ? 'text-[#1D4ED8] dark:text-blue-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              About NSCT
            </button>
          </nav>

          {/* Zone 3: Theme Toggle + 1 Primary Action CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Light/Dark theme"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {firebaseUser ? (
              <button
                type="button"
                onClick={() => navigate({ page: 'dashboard' })}
                className="px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-sm font-medium whitespace-nowrap transition-colors"
              >
                Dashboard
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate({ page: 'login' })}
                className="px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-sm font-medium whitespace-nowrap transition-colors"
              >
                Sign In
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1222] px-4 py-4 space-y-2">
            {sidebarItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  navigate(item.route);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium ${
                  isActive(item.route)
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-[#1D4ED8] dark:text-blue-400'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {item.icon}
                  <span>{item.label}</span>
                </span>
                {item.badge && (
                  <span className="font-mono text-xs tabular-nums text-amber-600 dark:text-amber-400">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  navigate({ page: 'about' });
                  setMobileMenuOpen(false);
                }}
                className="flex-1 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-lg"
              >
                About NSCT
              </button>
              <button
                type="button"
                onClick={() => {
                  navigate({ page: 'contact' });
                  setMobileMenuOpen(false);
                }}
                className="flex-1 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-lg"
              >
                Feedback
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Layout */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 flex gap-8">
        {showSidebar && (
          <aside className="hidden lg:block w-60 shrink-0 py-8">
            <div className="sticky top-24 space-y-6">
              {firebaseUser && userProfile ? (
                <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                    {userProfile.displayName}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    {userProfile.degreeProgram}
                  </div>
                </div>
              ) : (
                <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Guest Study Mode (Local Browser)
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'login' })}
                    className="mt-1.5 text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline"
                  >
                    Sign in to sync across devices →
                  </button>
                </div>
              )}

              <nav className="space-y-1">
                {sidebarItems.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => navigate(item.route)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive(item.route)
                        ? 'bg-blue-50 dark:bg-blue-950/60 text-[#1D4ED8] dark:text-blue-400 font-semibold'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                    {item.badge && (
                      <span className="font-mono text-xs tabular-nums text-amber-600 dark:text-amber-400">
                        {item.badge}
                      </span>
                    )}
                  </button>
                ))}
              </nav>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-1 text-sm">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'contact' })}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Contact & Errata</span>
                </button>
                {firebaseUser && (
                  <button
                    type="button"
                    onClick={() => void logout()}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                )}
              </div>
            </div>
          </aside>
        )}

        <main className="flex-1 min-w-0 py-8">{children}</main>
      </div>

      {/* Quiet Footer with Mandatory Independence Disclaimer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1222] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="font-display font-bold text-slate-900 dark:text-white">
                NSCT Mastery
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Master Every Concept. Practice Every Challenge. Excel in NSCT.
              </p>
            </div>
            <div className="flex flex-wrap gap-5 text-xs font-medium text-slate-600 dark:text-slate-400">
              <button type="button" onClick={() => navigate({ page: 'syllabus' })} className="hover:text-slate-900 dark:hover:text-white">
                Syllabus (149 Topics)
              </button>
              <button type="button" onClick={() => navigate({ page: 'mock-exam' })} className="hover:text-slate-900 dark:hover:text-white">
                100Q Mock Exam
              </button>
              <button type="button" onClick={() => navigate({ page: 'about' })} className="hover:text-slate-900 dark:hover:text-white">
                About NSCT
              </button>
              <button type="button" onClick={() => navigate({ page: 'contact' })} className="hover:text-slate-900 dark:hover:text-white">
                Contact & Feedback
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-3 border-t border-slate-100 dark:border-slate-800/80">
            NSCT Mastery is an independent educational preparation platform. It is not affiliated
            with, endorsed by, or operated by the Higher Education Commission (HEC), PSEB, P@SHA,
            or Virtual University of Pakistan. Official NSCT guidelines remain accessible at{' '}
            <a
              href="https://nsct.hec.gov.pk/"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-slate-800 dark:hover:text-slate-200"
            >
              nsct.hec.gov.pk
            </a>
            .
          </p>
        </div>
      </footer>

      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-4 py-2.5 text-sm font-medium shadow-lg">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
