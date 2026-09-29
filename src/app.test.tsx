import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { EXAMS, getQuestion } from './content/catalog';
import { currentQuestionId } from './domain/assessment/attempt';
import type { Question } from './domain/types';
import { PAPER_TEMPLATE } from './content/shared/paperTemplate';
import { reloadPapers } from './services/imports';
import { dispatch, getData, reloadFromStorage, startAttempt } from './services/store';

const dispatchAnswer = (questionId: string, response: string | string[]) =>
  dispatch({ type: 'answer', questionId, response });

function go(path: string) {
  act(() => {
    window.location.hash = path;
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });
}

function renderAt(path: string) {
  window.location.hash = path;
  return render(<App />);
}

/** Answers the current question correctly through the UI, using its answer key. */
function answerCorrectly(q: Question) {
  const text = (id: string) => q.options!.find((o) => o.id === id)!.text;
  switch (q.questionType) {
    case 'single-choice':
    case 'true-false':
      fireEvent.click(screen.getByRole('radio', { name: text(q.correctAnswer as string) }));
      break;
    case 'multiple-choice':
      for (const id of q.correctAnswer as string[])
        fireEvent.click(screen.getByRole('checkbox', { name: text(id) }));
      break;
    case 'fill-blank':
    case 'numeric':
      fireEvent.change(screen.getByLabelText(/^Your answer/), {
        target: { value: q.acceptedAnswers![0] },
      });
      break;
    case 'ordering': {
      const target = q.correctAnswer as string[];
      target.forEach((id, i) => {
        const order =
          (getData().active!.items[q.id]!.response as string[] | undefined) ??
          q.options!.map((o) => o.id);
        for (let j = order.indexOf(id); j > i; j--) {
          fireEvent.click(screen.getByRole('button', { name: `Move “${text(id)}” up` }));
        }
      });
      if (!getData().active!.items[q.id]!.response) {
        fireEvent.click(screen.getByRole('button', { name: 'Use this order as my answer' }));
      }
      break;
    }
    case 'matching':
      q.matchItems!.forEach((m, i) => {
        fireEvent.change(screen.getByLabelText(m.text), {
          target: { value: (q.correctAnswer as string[])[i] },
        });
      });
      break;
    case 'writing':
    case 'speaking':
      fireEvent.change(screen.getByRole('textbox'), { target: { value: 'My practice response.' } });
      break;
  }
}

function currentQuestion(): Question {
  return getQuestion(currentQuestionId(getData().active!))!;
}

beforeEach(() => {
  localStorage.clear();
  reloadFromStorage();
  vi.spyOn(window, 'confirm').mockReturnValue(true);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('home and navigation', () => {
  it('lists all four exams with a disclaimer', () => {
    renderAt('#/');
    for (const name of ['TOEFL', 'TOEIC', 'IELTS', 'GRE']) {
      expect(screen.getByRole('link', { name })).toBeInTheDocument();
    }
    expect(screen.getAllByText(/Independent educational tool/)[0]).toBeInTheDocument();
  });

  it('shows blueprint source and version on the setup page, and blocks unverified versions', () => {
    renderAt('#/exam/toefl');
    expect(screen.getByText(/Format checked against official sources/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /TOEFL iBT Test Content/ })).toHaveAttribute(
      'href',
      expect.stringContaining('ets.org'),
    );
    fireEvent.click(screen.getByRole('radio', { name: /July 2023/ }));
    expect(screen.getByText('Configuration required: format not verified')).toBeInTheDocument();
    expect(screen.getByText('No published questions match these settings.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Start practice' })).toBeDisabled();
  });

  it('shows a not-found state for unknown routes and exams', () => {
    renderAt('#/nowhere');
    expect(screen.getByText('Page not found')).toBeInTheDocument();
    go('#/exam/unknown');
    expect(screen.getByText('Exam not found')).toBeInTheDocument();
  });
});

describe.each(EXAMS.map((e) => e.id))('complete practice flow: %s', (examId) => {
  it('answers every question, submits and sees graded results', async () => {
    renderAt(`#/exam/${examId}`);
    fireEvent.change(screen.getByLabelText('Number of questions'), { target: { value: '99' } });
    fireEvent.click(screen.getByRole('button', { name: 'Start practice' }));
    expect(window.location.hash).toBe('#/test');
    await screen.findByRole('heading', { level: 1, name: /Question 1/ });

    const ids = getData().active!.segments[0]!.questionIds;
    ids.forEach((_, i) => {
      const q = currentQuestion();
      expect(
        screen.getByRole('heading', { level: 1, name: new RegExp(`Question ${i + 1}`) }),
      ).toBeInTheDocument();
      answerCorrectly(q);
      if (i < ids.length - 1) fireEvent.click(screen.getByRole('button', { name: 'Next →' }));
    });
    fireEvent.click(screen.getAllByRole('button', { name: 'Submit test' })[0]!);

    expect(await screen.findByRole('heading', { name: /Results:/ })).toBeInTheDocument();
    expect(screen.getByText('Practice performance, not an official score')).toBeInTheDocument();
    const record = getData().history.at(-1)!;
    expect(
      record.summary.counts.incorrect +
        record.summary.counts.skipped +
        record.summary.counts.partial,
    ).toBe(0);
    expect(screen.getByText('100% correct')).toBeInTheDocument();
    // Rubric tasks get self-review, never an automated score.
    if (record.summary.counts.selfReview) {
      expect(screen.getAllByText(/Practice self-review only/).length).toBeGreaterThan(0);
    }
    expect(screen.getAllByText('Original practice').length).toBeGreaterThan(0);
    // Answers every practice question through the UI, so it needs more than the default timeout.
  }, 120_000);
});

describe('test-taking behavior', () => {
  const base = {
    examId: 'toeic',
    blueprintId: 'toeic-lr',
    mode: 'practice' as const,
    feedback: 'end' as const,
    timer: { kind: 'blueprint' as const },
    sectionIds: ['reading'],
    filters: {},
    count: null,
    questionIds: ['toeic-r-inc-1', 'toeic-r-inc-2', 'toeic-r-inc-3'],
    seed: 1,
  };

  it('navigates, flags and clears with the navigator', () => {
    startAttempt(base);
    renderAt('#/test');
    fireEvent.click(screen.getByRole('radio', { name: 'once' }));
    fireEvent.click(screen.getByRole('button', { name: /Flag/ }));
    expect(screen.getByText('⚑ Flagged for review')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Question 3, not answered' }));
    expect(screen.getByRole('heading', { level: 1, name: /Question 3/ })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Question 1, answered, flagged' }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '← Previous' }));
    fireEvent.click(screen.getByRole('button', { name: '← Previous' }));
    fireEvent.click(screen.getByRole('button', { name: 'Clear answer' }));
    expect(screen.getByRole('radio', { name: 'once' })).not.toBeChecked();
  });

  it('resumes an active attempt with answers and flags after a page refresh', () => {
    startAttempt(base);
    const first = renderAt('#/test');
    fireEvent.click(screen.getByRole('radio', { name: 'once' }));
    fireEvent.click(screen.getByRole('button', { name: /Flag/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Next →' }));
    first.unmount();

    reloadFromStorage();
    renderAt('#/');
    expect(screen.getByText('You have an unfinished test')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Resume test' })).toHaveAttribute('href', '#/test');
    go('#/test');
    expect(screen.getByRole('heading', { level: 1, name: /Question 2/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Question 1, answered, flagged' }));
    expect(screen.getByRole('radio', { name: 'once' })).toBeChecked();
  });

  it('auto-submits when the timer reaches zero', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval', 'Date'] });
    startAttempt({ ...base, timer: { kind: 'custom', minutes: 1 } });
    renderAt('#/test');
    expect(screen.getByRole('timer')).toHaveTextContent('1:00');
    act(() => vi.advanceTimersByTime(30_000));
    expect(screen.getByRole('timer')).toHaveTextContent('0:30');
    act(() => vi.advanceTimersByTime(31_000));
    expect(await screen.findByText('Time ran out')).toBeInTheDocument();
    expect(getData().history.at(-1)!.attempt.endReason).toBe('time-expired');
  });

  it('expires a mock test whose time ran out while the page was closed', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval', 'Date'] });
    startAttempt({ ...base, mode: 'mock', questionIds: ['toeic-r-inc-1'] });
    vi.setSystemTime(Date.now() + 10 * 60_000);
    reloadFromStorage();
    renderAt('#/test');
    expect(await screen.findByText('Time ran out')).toBeInTheDocument();
  });

  it('gives immediate feedback and locks the answer when requested', () => {
    startAttempt({ ...base, feedback: 'immediate' });
    renderAt('#/test');
    const check = screen.getByRole('button', { name: 'Check answer' });
    expect(check).toBeDisabled();
    fireEvent.click(screen.getByRole('radio', { name: 'during' }));
    fireEvent.click(check);
    const feedback = screen.getByRole('status');
    expect(within(feedback).getByText(/Incorrect/)).toBeInTheDocument();
    expect(within(feedback).getByText(/A clause/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: /^once/ }));
    expect(getData().active!.items['toeic-r-inc-1']!.response).toBe('b');
  });

  it('runs mock-test sections in order', async () => {
    startAttempt({ ...base, mode: 'mock', questionIds: ['toeic-l-qr-1', 'toeic-r-inc-1'] });
    renderAt('#/test');
    expect(screen.getByText(/Section 1 of 2/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Show transcript' })).not.toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: 'Finish section' })[0]!);
    expect(screen.getByText(/Section 2 of 2/)).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: 'Submit test' })[0]!);
    expect(
      await screen.findByRole('heading', { name: /Results: TOEIC mock test/ }),
    ).toBeInTheDocument();
  });

  it('supports keyboard-only answering and navigation', async () => {
    const user = userEvent.setup();
    startAttempt(base);
    renderAt('#/test');
    const radio = screen.getByRole('radio', { name: 'once' });
    for (let i = 0; i < 40 && document.activeElement !== radio; i++) await user.tab();
    expect(radio).toHaveFocus();
    await user.keyboard(' ');
    expect(radio).toBeChecked();
    const next = screen.getByRole('button', { name: 'Next →' });
    for (let i = 0; i < 40 && document.activeElement !== next; i++) await user.tab();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('heading', { level: 1, name: /Question 2/ })).toBeInTheDocument();
  });
});

describe('results, bookmarks and dashboard', () => {
  it('reviews mistakes, bookmarks a question, records self-review and resets progress', async () => {
    startAttempt({
      examId: 'ielts',
      blueprintId: 'ielts-academic',
      mode: 'practice',
      feedback: 'end',
      timer: { kind: 'off' },
      sectionIds: [],
      filters: {},
      count: null,
      questionIds: ['ielts-r-tfng-1', 'ielts-r-tfng-2', 'ielts-w-task2-1'],
      seed: 1,
    });
    renderAt('#/test');
    fireEvent.click(screen.getByRole('radio', { name: 'FALSE' }));
    fireEvent.click(screen.getAllByRole('button', { name: 'Submit test' })[0]!);

    expect((await screen.findAllByText('0 / 2')).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole('button', { name: 'Incorrect & skipped' }));
    expect(screen.getAllByRole('heading', { level: 3, name: /^Question \d/ })).toHaveLength(2);
    fireEvent.click(screen.getAllByRole('button', { name: '☆ Bookmark' })[0]!);
    expect(getData().bookmarks).toEqual(['ielts-r-tfng-1']);

    fireEvent.click(screen.getByRole('button', { name: 'Self-review tasks' }));
    fireEvent.click(screen.getAllByRole('radio', { name: /3 · Solid/ })[0]!);
    expect(Object.values(getData().history[0]!.attempt.selfReview)[0]!.scores).toEqual({ tr: 3 });

    go('#/dashboard');
    expect(screen.getByRole('heading', { name: 'Recent attempts' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Bookmarked questions' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Practice 2 IELTS' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Reset all progress' }));
    expect(screen.getByText('No attempts yet')).toBeInTheDocument();
    expect(getData().bookmarks).toEqual([]);
  });

  it('shows no missed-question action after a perfect score', async () => {
    startAttempt({
      examId: 'gre',
      blueprintId: 'gre-general-2023',
      mode: 'practice',
      feedback: 'end',
      timer: { kind: 'off' },
      sectionIds: [],
      filters: {},
      count: null,
      questionIds: ['gre-q-mc-1', 'gre-q-ne-1'],
      seed: 1,
    });
    renderAt('#/test');
    fireEvent.click(screen.getByRole('radio', { name: '13' }));
    fireEvent.click(screen.getByRole('button', { name: 'Next →' }));
    fireEvent.change(screen.getByLabelText(/^Your answer/), { target: { value: '35.7' } });
    fireEvent.click(screen.getAllByRole('button', { name: 'Submit test' })[0]!);
    expect(await screen.findByText('100% correct')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /missed/ })).not.toBeInTheDocument();
  });
});

describe('mock tests with official timing', () => {
  it('lists full-length mocks and official practice links on the exam page', () => {
    renderAt('#/exam/gre');
    expect(
      screen.getByRole('heading', { name: 'Mock tests with official timing' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'GRE General Full-Length Mock Test 1' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'POWERPREP free practice tests' })).toHaveAttribute(
      'href',
      expect.stringContaining('ets.org'),
    );
  });

  it('runs a full-length mock with the exact official time for each part', async () => {
    renderAt('#/exam/gre');
    fireEvent.click(
      screen.getByRole('button', { name: 'Start GRE General Full-Length Mock Test 1 (timed)' }),
    );
    await screen.findByRole('heading', { level: 1, name: /Question 1/ });
    const a = getData().active!;
    expect(a.segments.map((s) => [s.questionIds.length, s.timer.limitMs! / 60_000])).toEqual([
      [1, 30],
      [12, 18],
      [12, 21],
      [15, 23],
      [15, 26],
    ]);
    expect(screen.getByRole('timer')).toHaveTextContent('30:00');
    expect(screen.getByText(/Section 1 of 5/)).toBeInTheDocument();
  });

  it('keeps full-length mock questions out of random practice', () => {
    startAttempt({
      examId: 'gre',
      blueprintId: 'gre-general-2023',
      mode: 'practice',
      feedback: 'end',
      timer: { kind: 'off' },
      sectionIds: [],
      filters: {},
      count: null,
      seed: 3,
    });
    const ids = getData().active!.segments.flatMap((s) => s.questionIds);
    expect(ids.some((id) => getQuestion(id)?.reservedForForm)).toBe(false);
  });

  it('shows an unofficial IELTS band estimate after a complete listening section', async () => {
    startAttempt({
      examId: 'ielts',
      blueprintId: 'ielts-academic',
      mode: 'mock',
      feedback: 'end',
      timer: { kind: 'blueprint' },
      sectionIds: [],
      filters: {},
      count: null,
      formId: 'ielts-academic-ft1',
      seed: 1,
      label: 'IELTS Academic Full-Length Mock Test 1',
    });
    const listening = getData().active!.segments[0]!.questionIds;
    expect(listening).toHaveLength(40);
    // Answer 31 of 40 correctly using the answer key.
    listening.slice(0, 31).forEach((id) => {
      const q = getQuestion(id)!;
      const key = q.acceptedAnswers?.[0] ?? q.correctAnswer!;
      act(() => {
        dispatchAnswer(id, key);
      });
    });
    renderAt('#/test');
    for (let i = 0; i < 4; i++) {
      const finish = screen.queryAllByRole('button', { name: 'Finish section' })[0];
      if (finish) fireEvent.click(finish);
    }
    fireEvent.click(screen.getAllByRole('button', { name: 'Submit test' })[0]!);
    expect(await screen.findByRole('heading', { name: 'Score estimate' })).toBeInTheDocument();
    expect(screen.getByText('about 7 – 7.5')).toBeInTheDocument();
    expect(screen.getByText('IELTS Listening band (unofficial estimate)')).toBeInTheDocument();
  });

  it('explains why no estimate is shown for exams without a published conversion', async () => {
    startAttempt({
      examId: 'gre',
      blueprintId: 'gre-general-2023',
      mode: 'mock',
      feedback: 'end',
      timer: { kind: 'blueprint' },
      sectionIds: [],
      filters: {},
      count: null,
      formId: 'gre-general-ft1',
      seed: 1,
    });
    renderAt('#/test');
    for (let i = 0; i < 4; i++)
      fireEvent.click(screen.getAllByRole('button', { name: 'Finish section' })[0]!);
    fireEvent.click(screen.getAllByRole('button', { name: 'Submit test' })[0]!);
    expect(await screen.findByText(/does not publish a conversion/)).toBeInTheDocument();
  });
});

describe('paper library', () => {
  afterEach(() => {
    localStorage.clear();
    reloadPapers();
  });

  it('searches built-in and official papers by text, exam and year', () => {
    renderAt('#/papers');
    fireEvent.change(screen.getByLabelText('Search papers'), { target: { value: 'toefl' } });
    expect(
      screen.getByRole('heading', { name: 'TOEFL iBT Full-Length Mock Test 1' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'GRE General Full-Length Mock Test 1' }),
    ).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Year'), { target: { value: '2026' } });
    expect(screen.getAllByRole('link', { name: /Open on ETS/ })).toHaveLength(2);
    expect(
      screen.queryByRole('heading', { name: 'TOEFL iBT Full-Length Mock Test 1' }),
    ).not.toBeInTheDocument();
  });

  it('imports a paper, finds it, solves it with grading and survives a reload', async () => {
    renderAt('#/papers');
    fireEvent.change(screen.getByLabelText('Or paste the JSON'), {
      target: { value: JSON.stringify(PAPER_TEMPLATE) },
    });
    const importBtn = screen.getByRole('button', { name: 'Import paper' });
    expect(importBtn).toBeDisabled();
    fireEvent.click(screen.getByRole('checkbox', { name: /I have the right to use this paper/ }));
    fireEvent.click(importBtn);
    expect(screen.getByText('Imported “My GRE Quant Drill”')).toBeInTheDocument();

    act(() => reloadPapers());
    fireEvent.change(screen.getByLabelText('Where to solve'), { target: { value: 'imported' } });
    expect(screen.getByRole('heading', { name: 'My GRE Quant Drill' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Solve My GRE Quant Drill (timed)' }));
    await screen.findByRole('heading', { level: 1, name: /Question 1/ });
    expect(screen.getByRole('timer')).toHaveTextContent('5:00');
    fireEvent.click(screen.getByRole('radio', { name: '6' }));
    fireEvent.click(screen.getAllByRole('button', { name: 'Submit test' })[0]!);
    expect((await screen.findAllByText('1 / 3')).length).toBeGreaterThan(0);
  });

  it('shows validation errors for an invalid paper', () => {
    renderAt('#/papers');
    fireEvent.change(screen.getByLabelText('Or paste the JSON'), {
      target: { value: '{"format":"nope"}' },
    });
    fireEvent.click(screen.getByRole('checkbox', { name: /I have the right/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Import paper' }));
    expect(screen.getByText('The paper could not be imported')).toBeInTheDocument();
  });
});
