import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summarize, renderCard, THEMES } from './activity-card.mjs';

const day = (date, contributionCount) => ({ date, contributionCount });

const calendar = {
  totalContributions: 1234,
  weeks: [
    { contributionDays: [day('2026-01-04', 0), day('2026-01-05', 3), day('2026-01-06', 2)] },
    { contributionDays: [day('2026-01-11', 5), day('2026-01-12', 0), day('2026-01-13', 1)] },
  ],
};

test('summarizes weekly totals, active days and busiest week', () => {
  const summary = summarize(calendar);

  assert.equal(summary.total, 1234);
  assert.deepEqual(summary.weeks, [
    { start: '2026-01-04', count: 5 },
    { start: '2026-01-11', count: 6 },
  ]);
  assert.equal(summary.activeDays, 4);
  assert.equal(summary.busiestWeek.count, 6);
});

test('longest streak crosses the week boundary and stops at an empty day', () => {
  assert.equal(summarize(calendar).longestStreak, 3);
});

test('handles a year without contributions', () => {
  const empty = { totalContributions: 0, weeks: [{ contributionDays: [day('2026-01-04', 0)] }] };

  const svg = renderCard(summarize(empty), THEMES.light);

  assert.equal(summarize(empty).longestStreak, 0);
  assert.doesNotMatch(svg, /NaN|Infinity/);
});

test('rejects a calendar without weeks', () => {
  assert.throws(() => summarize({ totalContributions: 0, weeks: [] }), /no weeks/);
});

test('renders an accessible SVG with the total and one bar per active week', () => {
  const svg = renderCard(summarize(calendar), THEMES.dark);

  assert.match(svg, /role="img"/);
  assert.match(svg, /1\.234/);
  assert.match(svg, /contribuições no último ano/);
  assert.match(svg, /a partir de 11 de janeiro/);
  assert.equal(svg.match(/class="bar"/g).length, 2);
});
