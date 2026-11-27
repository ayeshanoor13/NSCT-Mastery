import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AppShell } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPages';
import { DashboardPage } from './pages/DashboardPage';
import { SubjectDetailPage, SyllabusPage, TopicStudyPage } from './pages/SyllabusPages';
import { ResourcesLibraryPage } from './pages/ResourcesLibraryPage';
import { PracticePage } from './pages/PracticePage';
import { MockExamPage } from './pages/MockExamPage';
import { ExamResultsPage } from './pages/ExamResultsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { BookmarksPage, MistakesPage, RevisionCenterPage } from './pages/RevisionPages';
import { AboutPage, AdminPage, ContactPage, ProfilePage } from './pages/MiscPages';

function RouteView() {
  const { route } = useApp();

  switch (route.page) {
    case 'landing':
      return <LandingPage />;
    case 'login':
      return <AuthPage mode="login" />;
    case 'register':
      return <AuthPage mode="register" />;
    case 'dashboard':
      return <DashboardPage />;
    case 'syllabus':
      return <SyllabusPage />;
    case 'subject':
      return <SubjectDetailPage subjectId={route.subjectId} />;
    case 'topic':
      return <TopicStudyPage topicId={route.topicId} />;
    case 'resources':
      return <ResourcesLibraryPage />;
    case 'practice':
      return <PracticePage />;
    case 'mock-exam':
      return <MockExamPage />;
    case 'results':
      return <ExamResultsPage examId={route.examId} />;
    case 'analytics':
      return <AnalyticsPage />;
    case 'revision':
      return <RevisionCenterPage />;
    case 'bookmarks':
      return <BookmarksPage />;
    case 'mistakes':
      return <MistakesPage />;
    case 'profile':
      return <ProfilePage />;
    case 'about':
      return <AboutPage />;
    case 'contact':
      return <ContactPage />;
    case 'admin':
      return <AdminPage />;
    default:
      return <LandingPage />;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell>
          <RouteView />
        </AppShell>
      </AppProvider>
    </ErrorBoundary>
  );
}
