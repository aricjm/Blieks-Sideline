import { mkdir, writeFile } from 'node:fs/promises';

const sources = {
  'nebraska-wrestling': 'https://huskers.com/sports/wrestling/schedule',
  'iowa-wrestling': 'https://hawkeyesports.com/sports/wrestling/schedule'
};
const months = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const now = new Date();
const seasonStart = now.getUTCMonth() >= 6 ? now.getUTCFullYear() : now.getUTCFullYear() - 1;
const text = html => html.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

const results = {};
for (const [key, url] of Object.entries(sources)) {
  const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  const html = await response.text();
  const items = html.split(/<div class="schedule-event-item(?:\s[^"]*)?"[^>]*>/).slice(1);
  if (!items.length) throw new Error(`${url}: no schedule events found; the page markup may have changed`);
  let found = 0;
  for (const item of items) {
    const date = item.match(/schedule-event-date__(?:label|day)"[^>]*>([A-Z][a-z]{2})[a-z]*\.?\s+(\d{1,2})</);
    const result = text(item.match(/schedule-event-item-result__label">(.*?)<\/div>/s)?.[1] || '')
      .match(/\b(Win|Loss|Tie)\b\s+(-?\d+)-(-?\d+)/);
    if (!date || !result || !months[date[1]]) continue;
    const month = months[date[1]];
    const year = month >= 7 ? seasonStart : seasonStart + 1;
    const [a, b] = [Number(result[2]), Number(result[3])];
    // The site's score order is not guaranteed, so order by outcome.
    const [us, them] = result[1] === 'Win' ? [Math.max(a, b), Math.min(a, b)]
      : result[1] === 'Loss' ? [Math.min(a, b), Math.max(a, b)] : [a, b];
    const id = `${key}:${year}-${String(month).padStart(2, '0')}-${String(date[2]).padStart(2, '0')}`;
    results[id] = [String(us), String(them)];
    found++;
  }
  console.log(`${key}: ${found} results from ${items.length} events`);
}
if (!Object.keys(results).length) throw new Error('No wrestling results found');
await mkdir('data', { recursive: true });
await writeFile('data/wrestling-results.json', `${JSON.stringify(results, null, 2)}\n`);
