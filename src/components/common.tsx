import type { ReactNode } from 'react';
import type { GradeStatus } from '../domain/scoring/score';
import type { ContentSource, LicenseStatus } from '../domain/types';
import { LICENSE_LABELS, STATUS_LABELS } from '../utils/labels';

export function LicenseBadge({ status }: { status: LicenseStatus }) {
  const info = LICENSE_LABELS[status];
  return (
    <span className={`badge badge-license badge-${status}`} title={info.description}>
      {info.label}
    </span>
  );
}

export function StatusBadge({ status }: { status: GradeStatus }) {
  const info = STATUS_LABELS[status];
  return (
    <span className={`badge badge-status status-${status}`}>
      <span aria-hidden="true">{info.icon}</span> {info.label}
    </span>
  );
}

export function SourceInfo({ source, license }: { source: ContentSource; license: LicenseStatus }) {
  return (
    <p className="source-info">
      <LicenseBadge status={license} /> <span className="muted">Source:</span>{' '}
      {source.url ? (
        <a href={source.url} target="_blank" rel="noreferrer">
          {source.title}
        </a>
      ) : (
        source.title
      )}{' '}
      <span className="muted">
        · {source.publisher}
        {source.license ? ` · ${source.license}` : ''}
        {source.accessedOn ? ` · accessed ${source.accessedOn}` : ''}
      </span>
      {source.notes && <span className="source-notes">{source.notes}</span>}
    </p>
  );
}

export function Notice({
  tone = 'info',
  title,
  children,
}: {
  tone?: 'info' | 'warning' | 'success' | 'error';
  title?: string;
  children: ReactNode;
}) {
  const icon = { info: 'ℹ', warning: '⚠', success: '✓', error: '✗' }[tone];
  return (
    <div className={`notice notice-${tone}`} role={tone === 'error' ? 'alert' : undefined}>
      <span className="notice-icon" aria-hidden="true">
        {icon}
      </span>
      <div>
        {title && <strong className="notice-title">{title}</strong>}
        {children}
      </div>
    </div>
  );
}

export function Disclaimer() {
  return (
    <p className="disclaimer">
      <strong>Independent educational tool.</strong> Not affiliated with, endorsed by or sponsored
      by ETS, IELTS, the British Council, IDP, Cambridge University Press &amp; Assessment or any
      exam owner. TOEFL, TOEIC, GRE and IELTS are trademarks of their respective owners. Practice
      questions here are original unless labelled otherwise, and practice results are not official
      scores.
    </p>
  );
}

export function Meter({ percent, label }: { percent: number | null; label: string }) {
  const p = percent ?? 0;
  return (
    <div
      className="meter"
      role="img"
      aria-label={`${label}: ${percent === null ? 'no data' : `${p}%`}`}
    >
      <div className="meter-fill" style={{ width: `${Math.max(0, Math.min(100, p))}%` }} />
    </div>
  );
}
