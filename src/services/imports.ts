import { useSyncExternalStore } from 'react';
import { ALL_PASSAGES, getBlueprint, setImportedContent } from '../content/catalog';
import { parsePaperPackage, type ImportedPaper, type ParseResult } from '../domain/papers/package';

// Imported papers live only in this browser. The raw package is stored and re-validated
// on every load, so a stricter validator or a changed blueprint never serves bad content.
export const PAPERS_KEY = 'exam-practice-lab:papers:v1';
export const MAX_PAPER_BYTES = 5 * 1024 * 1024;

interface Stored {
  importedAt: number;
  pkg: unknown;
}

export interface LibraryPaper extends ImportedPaper {
  importedAt: number;
}

const deps = { getBlueprint, catalogPassageIds: new Set(ALL_PASSAGES.map((p) => p.id)) };

let stored: Stored[] = read();
let papers: LibraryPaper[] = hydrate(stored);
const listeners = new Set<() => void>();

function read(): Stored[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(PAPERS_KEY) ?? '[]');
    return Array.isArray(parsed)
      ? parsed.filter((s): s is Stored => !!s && typeof s === 'object' && 'pkg' in s)
      : [];
  } catch {
    return [];
  }
}

function hydrate(items: Stored[]): LibraryPaper[] {
  const out: LibraryPaper[] = [];
  for (const s of items) {
    const r = parsePaperPackage(s.pkg, deps);
    if (r.paper && !out.some((p) => p.formId === r.paper!.formId)) {
      out.push({ ...r.paper, importedAt: s.importedAt });
    }
  }
  setImportedContent(out);
  return out;
}

function commit(next: Stored[]): boolean {
  try {
    localStorage.setItem(PAPERS_KEY, JSON.stringify(next));
  } catch {
    return false;
  }
  stored = next;
  papers = hydrate(next);
  listeners.forEach((l) => l());
  return true;
}

export function getPapers() {
  return papers;
}

export function usePapers(): LibraryPaper[] {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    getPapers,
    getPapers,
  );
}

/** Validates and stores a paper package given as JSON text. */
export function importPaperText(text: string, now = Date.now()): ParseResult {
  if (new Blob([text]).size > MAX_PAPER_BYTES) {
    return { errors: ['The file is larger than 5 MB.'], warnings: [] };
  }
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { errors: ['The file is not valid JSON.'], warnings: [] };
  }
  const result = parsePaperPackage(raw, deps);
  if (!result.paper) return result;
  const id = result.paper.formId;
  const next = [
    ...stored.filter((s) => parsePaperPackage(s.pkg, deps).paper?.formId !== id),
    { importedAt: now, pkg: raw },
  ];
  if (!commit(next))
    return {
      errors: ['Browser storage is full or blocked, so the paper could not be saved.'],
      warnings: [],
    };
  if (stored.length !== next.length) result.warnings.push('A paper with the same id was replaced.');
  return result;
}

export function removePaper(formId: string) {
  commit(stored.filter((s) => parsePaperPackage(s.pkg, deps).paper?.formId !== formId));
}

/** Re-reads storage, as a page refresh would. Used by tests. */
export function reloadPapers() {
  stored = read();
  papers = hydrate(stored);
  listeners.forEach((l) => l());
}
