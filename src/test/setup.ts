import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => {
  cleanup();
  localStorage.clear();
  window.location.hash = '';
});

// jsdom does not implement scrolling.
window.scrollTo = () => {};

// Minimal speech synthesis stub so listening items render their normal controls.
class Utterance {
  onend: (() => void) | null = null;
  onerror: (() => void) | null = null;
  lang = '';
  rate = 1;
  constructor(public text: string) {}
}
Object.assign(window, {
  SpeechSynthesisUtterance: Utterance,
  speechSynthesis: { speak: () => {}, cancel: () => {} },
});
