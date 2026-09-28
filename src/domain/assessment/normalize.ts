export interface TextMatchOptions {
  caseSensitive: boolean;
  ignorePunctuation: boolean;
}

const QUOTES: Record<string, string> = { '‘': "'", '’': "'", '“': '"', '”': '"' };

/** Normalizes free-text answers so equivalent typing variants compare equal. */
export function normalizeText(value: string, opts: TextMatchOptions): string {
  let s = value.normalize('NFKC').replace(/[‘’“”]/g, (c) => QUOTES[c] ?? c);
  if (opts.ignorePunctuation) s = s.replace(/[\p{P}\p{S}]/gu, ' ');
  s = s.replace(/\s+/g, ' ').trim();
  return opts.caseSensitive ? s : s.toLowerCase();
}

export function textMatches(response: string, accepted: string[], opts: TextMatchOptions): boolean {
  const r = normalizeText(response, opts);
  if (!r) return false;
  return accepted.some((a) => normalizeText(a, opts) === r);
}

/** Parses "1,000", "-3.5", "1/2", " 2 / 4 " and "$35.70"; returns null if not a number. */
export function parseNumber(value: string): number | null {
  const s = value.replace(/[,$\s]/g, '');
  if (!s) return null;
  const frac = /^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/.exec(s);
  if (frac) {
    const den = Number(frac[2]);
    return den === 0 ? null : Number(frac[1]) / den;
  }
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return null;
  return Number(s);
}

export function numberMatches(response: string, accepted: string[], tolerance: number): boolean {
  const r = parseNumber(response);
  if (r === null) return false;
  return accepted.some((a) => {
    const n = parseNumber(a);
    return n !== null && Math.abs(n - r) <= tolerance;
  });
}

export function countWords(text: string): number {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
}
