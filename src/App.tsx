import { useEffect } from 'react';
import { Layout } from './components/Layout';
import { Notice } from './components/common';
import { AboutPage } from './pages/AboutPage';
import { DashboardPage } from './pages/DashboardPage';
import { ExamSetupPage } from './pages/ExamSetupPage';
import { HomePage } from './pages/HomePage';
import { PapersPage } from './pages/PapersPage';
import { ResultsPage } from './pages/ResultsPage';
import { TestPage } from './pages/TestPage';
import { href, useRoute } from './router';

const TITLES: Record<string, string> = {
  exam: 'Set up practice',
  test: 'Test in progress',
  results: 'Results',
  dashboard: 'Progress',
  papers: 'Paper library',
  about: 'About & licensing',
};

export function App() {
  const { segments, query } = useRoute();
  const [section, param = ''] = segments;

  useEffect(() => {
    const t = section ? TITLES[section] : undefined;
    document.title = t ? `${t} · Exam Practice Lab` : 'Exam Practice Lab';
  }, [section]);

  let page;
  switch (section) {
    case undefined:
      page = <HomePage />;
      break;
    case 'exam':
      page = <ExamSetupPage key={`${param}?${query.toString()}`} examId={param} query={query} />;
      break;
    case 'test':
      page = <TestPage />;
      break;
    case 'results':
      page = <ResultsPage key={param} attemptId={param} />;
      break;
    case 'dashboard':
      page = <DashboardPage />;
      break;
    case 'papers':
      page = <PapersPage />;
      break;
    case 'about':
      page = <AboutPage />;
      break;
    default:
      page = (
        <Notice tone="error" title="Page not found">
          <p>
            <a href={href('/')}>Go to the exam list</a>
          </p>
        </Notice>
      );
  }

  return (
    <Layout routeKey={segments.join('/')} section={section}>
      {page}
    </Layout>
  );
}
