// Generates the activity card shown in the profile README (light and dark SVG).
// Usage: GITHUB_TOKEN=... GITHUB_LOGIN=... node scripts/activity-card.mjs
import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const API_URL = 'https://api.github.com/graphql';
const QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}`;

export const THEMES = {
  light: { text: '#1f2328', muted: '#59636e', line: '#d1d9e0', bar: '#257de0' },
  dark: { text: '#f0f6fc', muted: '#9198a1', line: '#3d444d', bar: '#338ced' },
};

const CARD = { width: 840, height: 250 };
const PLOT = { top: 104, bottom: 216, left: 0, right: 840 };
const BAR_GAP = 3;
const BAR_RADIUS = 3;
const MIN_BAR_HEIGHT = 2;
const MIN_WEEKS_BETWEEN_LABELS = 3;
const STATS_LEFT = 330;
const STATS_SPACING = 170;

const LOCALE = 'pt-BR';

const formatNumber = (value) => value.toLocaleString(LOCALE);
const formatDate = (iso, options) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString(LOCALE, { ...options, timeZone: 'UTC' });

const sum = (values) => values.reduce((total, value) => total + value, 0);

function longestStreakOf(days) {
  return days.reduce(
    ({ best, current }, { contributionCount }) => {
      const next = contributionCount > 0 ? current + 1 : 0;
      return { best: Math.max(best, next), current: next };
    },
    { best: 0, current: 0 },
  ).best;
}

export function summarize({ totalContributions, weeks }) {
  if (!weeks?.length) throw new Error('Contribution calendar has no weeks');

  const days = weeks.flatMap((week) => week.contributionDays);
  const weekly = weeks.map(({ contributionDays }) => ({
    start: contributionDays[0].date,
    count: sum(contributionDays.map((day) => day.contributionCount)),
  }));

  return {
    total: totalContributions,
    weeks: weekly,
    activeDays: days.filter((day) => day.contributionCount > 0).length,
    longestStreak: longestStreakOf(days),
    busiestWeek: weekly.reduce((best, week) => (week.count > best.count ? week : best)),
  };
}

function renderBars(weeks, peak, slot) {
  const plotHeight = PLOT.bottom - PLOT.top;
  const width = slot - BAR_GAP;

  return weeks
    .map(({ count }, index) => {
      if (count === 0) return '';
      const height = Math.max(MIN_BAR_HEIGHT, (count / peak) * plotHeight);
      const radius = Math.min(BAR_RADIUS, height);
      const x = PLOT.left + index * slot;
      const y = PLOT.bottom - height;
      const path =
        `M${x.toFixed(1)} ${PLOT.bottom}V${(y + radius).toFixed(1)}q0 ${-radius} ${radius} ${-radius}` +
        `h${(width - 2 * radius).toFixed(1)}q${radius} 0 ${radius} ${radius}V${PLOT.bottom}z`;
      return `<path class="bar" d="${path}"/>`;
    })
    .join('');
}

function renderMonthLabels(weeks, slot) {
  const monthOf = (week) => week.start.slice(0, 7);
  const firstWeeks = weeks
    .map((week, index) => ({ week, index }))
    .filter(({ week, index }) => index === 0 || monthOf(week) !== monthOf(weeks[index - 1]));

  return firstWeeks
    .filter(({ index }, position) => {
      const next = firstWeeks[position + 1]?.index ?? weeks.length;
      return next - index >= MIN_WEEKS_BETWEEN_LABELS;
    })
    .map(({ week, index }) => {
      const x = (PLOT.left + index * slot).toFixed(1);
      return `<text class="muted" x="${x}" y="${PLOT.bottom + 20}">${formatDate(week.start, { month: 'short' }).replace('.', '')}</text>`;
    })
    .join('');
}

function renderStats({ activeDays, longestStreak, busiestWeek }) {
  const stats = [
    { value: formatNumber(activeDays), label: 'dias com atividade' },
    { value: `${formatNumber(longestStreak)} dias`, label: 'maior sequência' },
    { value: formatNumber(busiestWeek.count), label: 'na semana mais intensa' },
  ];
  return stats
    .map(({ value, label }, index) => {
      const x = STATS_LEFT + index * STATS_SPACING;
      return `<text class="stat" x="${x}" y="36">${value}</text><text class="muted" x="${x}" y="58">${label}</text>`;
    })
    .join('');
}

export function renderCard(summary, theme) {
  const { total, weeks, busiestWeek } = summary;
  const slot = (PLOT.right - PLOT.left) / weeks.length;
  const peak = Math.max(1, busiestWeek.count);
  const label =
    `${formatNumber(total)} contribuições no GitHub no último ano, públicas e privadas. ` +
    `Semana mais intensa: ${formatNumber(busiestWeek.count)}, a partir de ${formatDate(busiestWeek.start, { month: 'long', day: 'numeric' })}.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${CARD.width}" height="${CARD.height}" viewBox="0 0 ${CARD.width} ${CARD.height}" role="img" aria-label="${label}">
<style>
text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans",Helvetica,Arial,sans-serif;fill:${theme.text}}
.total{font-size:40px;font-weight:600}
.stat{font-size:20px;font-weight:600}
.muted{font-size:13px;fill:${theme.muted}}
.bar{fill:${theme.bar}}
</style>
<text class="total" x="0" y="38">${formatNumber(total)}</text>
<text class="muted" x="0" y="60">contribuições no último ano, por semana</text>
${renderStats(summary)}
${renderBars(weeks, peak, slot)}
<line x1="${PLOT.left}" x2="${PLOT.right}" y1="${PLOT.bottom}" y2="${PLOT.bottom}" stroke="${theme.line}"/>
${renderMonthLabels(weeks, slot)}
</svg>
`;
}

async function fetchCalendar(login, token) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: QUERY, variables: { login } }),
  });
  if (!response.ok) throw new Error(`GitHub API responded ${response.status}`);

  const { data, errors } = await response.json();
  if (errors?.length) throw new Error(`GitHub API error: ${errors.map((e) => e.message).join('; ')}`);
  if (!data?.user) throw new Error(`GitHub user not found: ${login}`);
  return data.user.contributionsCollection.contributionCalendar;
}

async function main() {
  const { GITHUB_TOKEN: token, GITHUB_LOGIN: login } = process.env;
  if (!token || !login) throw new Error('Set GITHUB_TOKEN and GITHUB_LOGIN');

  const summary = summarize(await fetchCalendar(login, token));
  await Promise.all(
    Object.entries(THEMES).map(([name, theme]) =>
      writeFile(new URL(`../assets/activity-${name}.svg`, import.meta.url), renderCard(summary, theme)),
    ),
  );
  console.log(`Card updated: ${summary.total} contributions`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
