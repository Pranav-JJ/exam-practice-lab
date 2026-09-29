import { useEffect, useRef, type ReactNode } from 'react';
import { href } from '../router';
import { Disclaimer } from './common';

const NAV = [
  { path: '/', label: 'Exams', match: (s?: string) => !s || s === 'exam' },
  { path: '/papers', label: 'Paper library', match: (s?: string) => s === 'papers' },
  { path: '/dashboard', label: 'Progress', match: (s?: string) => s === 'dashboard' },
  { path: '/about', label: 'About & licensing', match: (s?: string) => s === 'about' },
];

export function Layout({
  routeKey,
  section,
  children,
}: {
  routeKey: string;
  section?: string;
  children: ReactNode;
}) {
  const mainRef = useRef<HTMLElement>(null);
  const first = useRef(true);

  // Move focus to the main region on navigation so screen-reader and keyboard users start at the new page.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    mainRef.current?.focus();
    window.scrollTo?.(0, 0);
  }, [routeKey]);

  return (
    <div className="app">
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          mainRef.current?.focus();
        }}
      >
        Skip to main content
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href={href('/')}>
            <span className="brand-mark" aria-hidden="true">
              ✓
            </span>{' '}
            Exam Practice Lab
          </a>
          <nav aria-label="Main">
            <ul className="nav">
              {NAV.map((n) => (
                <li key={n.path}>
                  <a href={href(n.path)} aria-current={n.match(section) ? 'page' : undefined}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main id="main" ref={mainRef} tabIndex={-1} className="container main">
        {children}
      </main>
      <footer className="site-footer">
        <div className="container">
          <Disclaimer />
          <p className="small muted">
            Your answers and progress are stored only in this browser (localStorage). Nothing is
            uploaded. <a href={href('/about')}>Content &amp; licensing policy</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
