import { mkdir, writeFile } from 'node:fs/promises';

const leagues = {
  nfl: 'football',
  'college-football': 'football',
  'mens-college-basketball': 'basketball',
  'womens-college-basketball': 'basketball',
  wnba: 'basketball',
  nba: 'basketball',
  mlb: 'baseball',
  nhl: 'hockey'
};
const directory = {};
async function getJson(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response.json();
}
for (const [league, sport] of Object.entries(leagues)) {
  const url = `https://site.api.espn.com/apis/site/v2/sports/${sport}/${league}/teams?limit=1000`;
  const data = await getJson(url);
  const entries = data.sports?.[0]?.leagues?.[0]?.teams;
  if (!Array.isArray(entries) || !entries.length) throw new Error(`Invalid ESPN team directory for ${league}`);
  const teams = entries.map(entry => entry.team).filter(team => team && /^\d+$/.test(String(team.id)) && team.displayName)
    .map(team => ({ id: String(team.id), name: team.displayName,
      color: /^[0-9a-f]{6}$/i.test(team.color || '') ? `#${team.color}` : '#e41c38' }))
    .sort((a, b) => a.name.localeCompare(b.name));
  if (!teams.length) throw new Error(`No valid ESPN teams for ${league}`);
  directory[league] = teams;
  console.log(`${league}: ${teams.length} teams`);
}
const golfUrl = 'https://site.api.espn.com/apis/site/v2/sports/golf/pga/scoreboard';
const currentYear = new Date().getUTCFullYear();
const tournaments = new Map();
for (const year of [currentYear - 1, currentYear]) {
  const data = await getJson(`${golfUrl}?dates=${year}0101-${year}1231&limit=1000`);
  if (!Array.isArray(data.events)) throw new Error(`Invalid PGA schedule for ${year}`);
  for (const event of data.events) {
    if (event.status?.type?.state !== 'post' || !event.status.type.completed) continue;
    if (!/^\d+$/.test(String(event.id)) || !/^\d{4}-\d{2}-\d{2}/.test(event.endDate || '')) {
      throw new Error(`Invalid PGA tournament in ${year}`);
    }
    tournaments.set(String(event.id), event.endDate.slice(0, 10).replaceAll('-', ''));
  }
}
if (!tournaments.size) throw new Error('No completed PGA tournaments found');
const golfers = new Map();
const pending = [...tournaments];
async function collectGolfers() {
  while (pending.length) {
    const [id, date] = pending.pop();
    const data = await getJson(`${golfUrl}?dates=${date}`);
    const event = data.events?.find(item => String(item.id) === id);
    const competitors = event?.competitions?.[0]?.competitors;
    if (!Array.isArray(competitors) || !competitors.length) throw new Error(`Missing PGA field for tournament ${id}`);
    for (const competitor of competitors) {
      const name = competitor.athlete?.displayName || competitor.athlete?.fullName;
      if (competitor.type === 'athlete' && /^\d+$/.test(String(competitor.id)) && name) {
        golfers.set(String(competitor.id), { id: String(competitor.id), name, color: '#e41c38' });
      }
    }
  }
}
await Promise.all(Array.from({ length: 4 }, collectGolfers));
if (!golfers.size) throw new Error('No PGA golfers found');
directory.pga = [...golfers.values()].sort((a, b) => a.name.localeCompare(b.name));
console.log(`pga: ${directory.pga.length} golfers from ${tournaments.size} tournaments`);
const output = JSON.stringify({ generatedAt: new Date().toISOString(), leagues: directory }) + '\n';
for (const path of ['data', 'dist/data']) {
  await mkdir(path, { recursive: true });
  await writeFile(`${path}/favorite-teams.json`, output);
}
