import { mkdir, writeFile } from 'node:fs/promises';
import { setTimeout as sleep } from 'node:timers/promises';

const ncaa = 'https://ncaa-api.henrygd.me';
const espn = 'https://site.api.espn.com/apis/site/v2/sports/volleyball/womens-college-volleyball';
const featured = new Map([['nebraska', '158'], ['iowa', '2294']]);
const now = new Date();
const defaultYear = now.getUTCFullYear() - (now.getUTCMonth() < 7 ? 1 : 0);
const year = Number(process.env.VOLLEYBALL_SEASON || defaultYear);
const onlyDate = process.argv[2];
if (!Number.isInteger(year) || year < 2000 || year > 2100 || (onlyDate && !/^\d{4}-\d{2}-\d{2}$/.test(onlyDate))) {
  throw new Error('Invalid volleyball season or date');
}

let lastNcaaRequest = 0;
async function getJson(url, isNcaa = false) {
  if (isNcaa) {
    const delay = 400 - (Date.now() - lastNcaaRequest);
    if (delay > 0) await sleep(delay);
    lastNcaaRequest = Date.now();
  }
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response.json();
}
function normalizeName(name) {
  return String(name || '').toLowerCase().replace(/\bst(?:ate)?\.?\b/g, 'state')
    .replace(/[^a-z0-9]/g, '');
}
function matchesTeam(espnTeam, ncaaTeam) {
  const names = [espnTeam?.shortDisplayName, espnTeam?.location, espnTeam?.abbreviation].map(normalizeName).filter(Boolean);
  return [ncaaTeam?.names?.short, ncaaTeam?.names?.char6].map(normalizeName).some(name => name && names.includes(name));
}
function matchesGame(event, game) {
  if (Date.parse(event.date) !== Number(game.startTimeEpoch) * 1000) return false;
  const competitors = event.competitions?.[0]?.competitors || [];
  return ['home', 'away'].every(side => {
    const competitor = competitors.find(item => item.homeAway === side);
    const team = game[side];
    const id = featured.get(team?.names?.seo);
    return competitor && (id ? String(competitor.team?.id) === id : matchesTeam(competitor.team, team));
  });
}
const schedule = onlyDate ? null : await getJson(`${ncaa}/schedule-alt/volleyball-women/d1/${year}`, true);
if (schedule && !Array.isArray(schedule.data?.schedules?.games)) throw new Error('Invalid NCAA schedule');
const today = new Date().toISOString().slice(0, 10);
const dates = onlyDate ? [onlyDate] : schedule.data.schedules.games.map(item => {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(item.contestDate);
  if (!match) throw new Error(`Invalid NCAA schedule date: ${item.contestDate}`);
  return `${match[3]}-${match[1]}-${match[2]}`;
}).filter(date => date <= today);
const games = {};
for (const date of dates) {
  const scoreboard = await getJson(`${ncaa}/scoreboard/volleyball-women/d1/${date.replaceAll('-', '/')}/all-conf`, true);
  if (!Array.isArray(scoreboard.games)) throw new Error(`Invalid NCAA scoreboard for ${date}`);
  const relevant = scoreboard.games.map(item => item.game).filter(game =>
    game && ['home', 'away'].some(side => featured.has(game[side]?.names?.seo)) && game.gameState !== 'pre'
  );
  if (!relevant.length) continue;
  const espnScoreboard = await getJson(`${espn}/scoreboard?dates=${date.replaceAll('-', '')}&limit=1000`);
  if (!Array.isArray(espnScoreboard.events)) throw new Error(`Invalid ESPN scoreboard for ${date}`);
  for (const game of relevant) {
    const matches = espnScoreboard.events.filter(event => matchesGame(event, game));
    if (matches.length !== 1) {
      console.warn(`No unique ESPN match for NCAA game ${game.gameID} on ${date}`);
      continue;
    }
    const box = await getJson(`${ncaa}/game/${encodeURIComponent(game.gameID)}/boxscore`, true);
    if (!Array.isArray(box.teams) || !Array.isArray(box.teamBoxscore)) throw new Error(`Invalid NCAA box score for ${game.gameID}`);
    const teams = box.teams.map(team => ({
      isHome: team.isHome,
      name: team.nameShort || team.nameFull,
      players: (box.teamBoxscore.find(item => String(item.teamId) === String(team.teamId))?.playerStats || [])
        .filter(player => player.participated !== false)
        .map(player => ({
          name: [player.firstName, player.lastName].filter(Boolean).join(' '),
          position: player.position, sets: player.gamesPlayed, kills: player.kills,
          errors: player.attackErrors, attempts: player.attackAttempts, hitting: player.hittingPercentage,
          assists: player.assists, aces: player.serviceAces, digs: player.digs,
          blocks: player.totalBlocks, points: player.points
        }))
    }));
    if (teams.some(team => team.players.length)) games[String(matches[0].id)] = { ncaaId: String(game.gameID), teams };
  }
}
const output = JSON.stringify({ generatedAt: new Date().toISOString(), season: year, games });
for (const directory of ['data', 'dist/data']) {
  await mkdir(directory, { recursive: true });
  await writeFile(`${directory}/volleyball-boxscores.json`, output + '\n');
}
console.log(`Generated ${Object.keys(games).length} volleyball box scores for ${year}.`);
