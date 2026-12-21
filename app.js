const ESPN = 'https://site.api.espn.com/apis/site/v2/sports';
const OPENTW = 'https://opentw-api.vehbi.me';
const WRESTLING_TOURNAMENTS = {
  'iowa-wrestling:2027-01-02': { id: '1602521132', type: 'open', query: '2027 Soldier Salute' },
  'iowa-wrestling:2027-03-06': { id: '1025140132', type: 'predefined', query: '2027 Big Ten Wrestling Championships' },
  'nebraska-wrestling:2027-03-06': { id: '1025140132', type: 'predefined', query: '2027 Big Ten Wrestling Championships' }
};
const TEAMS = [
  { key: 'nebraska-football', sport: 'football', league: 'college-football', teamId: '158', shortLeague: 'NCAAF', color: '#e41c38', periods: 4, keys: ['Q1', 'Q2', 'Q3', 'Q4', 'OT'] },
  { key: 'nebraska-mens-basketball', sport: 'basketball', league: 'mens-college-basketball', teamId: '158', shortLeague: 'NCAAM', color: '#e41c38', periods: 2, keys: ['1', '2', 'OT'] },
  { key: 'nebraska-womens-basketball', sport: 'basketball', league: 'womens-college-basketball', teamId: '158', shortLeague: 'NCAAW', color: '#e41c38', periods: 2, keys: ['1', '2', 'OT'] },
  { key: 'nebraska-volleyball', sport: 'volleyball', league: 'womens-college-volleyball', teamId: '158', shortLeague: 'VB', color: '#e41c38', periods: 5, keys: ['1', '2', '3', '4', '5'] },
  { key: 'iowa-football', sport: 'football', league: 'college-football', teamId: '2294', shortLeague: 'NCAAF', color: '#ffcd00', periods: 4, keys: ['Q1', 'Q2', 'Q3', 'Q4', 'OT'] },
  { key: 'iowa-mens-basketball', sport: 'basketball', league: 'mens-college-basketball', teamId: '2294', shortLeague: 'NCAAM', color: '#ffcd00', periods: 2, keys: ['1', '2', 'OT'] },
  { key: 'iowa-womens-basketball', sport: 'basketball', league: 'womens-college-basketball', teamId: '2294', shortLeague: 'NCAAW', color: '#ffcd00', periods: 2, keys: ['1', '2', 'OT'] },
  { key: 'iowa-volleyball', sport: 'volleyball', league: 'womens-college-volleyball', teamId: '2294', shortLeague: 'VB', color: '#ffcd00', periods: 5, keys: ['1', '2', '3', '4', '5'] },
  { key: 'steelers-football', sport: 'football', league: 'nfl', teamId: '23', shortLeague: 'NFL', color: '#ffb612', periods: 4, keys: ['Q1', 'Q2', 'Q3', 'Q4', 'OT'] }
];
const FAVORITE_LEAGUES = {
  nfl: { sport: 'football', shortLeague: 'NFL', periods: 4, keys: ['Q1', 'Q2', 'Q3', 'Q4', 'OT'] },
  'college-football': { sport: 'football', shortLeague: 'NCAAF', periods: 4, keys: ['Q1', 'Q2', 'Q3', 'Q4', 'OT'] },
  'mens-college-basketball': { sport: 'basketball', shortLeague: 'NCAAM', periods: 2, keys: ['1', '2', 'OT'] },
  'womens-college-basketball': { sport: 'basketball', shortLeague: 'NCAAW', periods: 4, keys: ['Q1', 'Q2', 'Q3', 'Q4', 'OT'] },
  wnba: { sport: 'basketball', shortLeague: 'WNBA', periods: 4, keys: ['Q1', 'Q2', 'Q3', 'Q4', 'OT'] },
  nba: { sport: 'basketball', shortLeague: 'NBA', periods: 4, keys: ['Q1', 'Q2', 'Q3', 'Q4', 'OT'] },
  mlb: { sport: 'baseball', shortLeague: 'MLB', periods: 9, keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9'] },
  nhl: { sport: 'hockey', shortLeague: 'NHL', periods: 3, keys: ['1', '2', '3', 'OT'] },
  pga: { sport: 'golf', shortLeague: 'PGA' }
};
const FAVORITES_STORAGE = 'blieks-sideline-favorites';
const WRESTLING_EVENTS = [
  { key: 'nebraska-wrestling', teamId: '158', teamName: 'Nebraska Cornhuskers', opponent: 'Wyoming', date: '2026-11-08T19:00:00-06:00', venue: 'Devaney Center', location: 'Lincoln, NE', homeAway: 'home', score: ['28', '9'], complete: true },
  { key: 'nebraska-wrestling', teamId: '158', teamName: 'Nebraska Cornhuskers', opponent: 'Oklahoma State', date: '2026-11-13T19:00:00-06:00', venue: 'Gallagher-Iba Arena', location: 'Stillwater, OK', homeAway: 'away', score: ['6', '27'], complete: true },
  { key: 'nebraska-wrestling', teamId: '158', teamName: 'Nebraska Cornhuskers', opponent: 'Penn', date: '2026-11-21T18:30:00-05:00', venue: 'The Palestra', location: 'Philadelphia, PA', homeAway: 'away', score: ['36', '0'], complete: true },
  { key: 'nebraska-wrestling', teamId: '158', teamName: 'Nebraska Cornhuskers', opponent: 'Keystone Classic', date: '2026-11-22T12:00:00-05:00', venue: 'The Palestra', location: 'Philadelphia, PA', homeAway: 'neutral', tournament: true },
  { key: 'nebraska-wrestling', teamId: '158', teamName: 'Nebraska Cornhuskers', opponent: 'Cliff Keen Las Vegas Invitational', date: '2026-12-04T10:00:00-08:00', venue: 'Paradise Event Center', location: 'Las Vegas, NV', homeAway: 'neutral', tournament: true },
  { key: 'nebraska-wrestling', teamId: '158', teamName: 'Nebraska Cornhuskers', opponent: 'Campbell', date: '2026-12-19T18:00:00-06:00', venue: 'Devaney Center', location: 'Lincoln, NE', homeAway: 'home', score: ['42', '7'], complete: true },
  { key: 'nebraska-wrestling', teamId: '158', teamName: 'Nebraska Cornhuskers', opponent: 'Virginia', date: '2026-12-20T13:30:00-06:00', venue: 'Devaney Center', location: 'Lincoln, NE', homeAway: 'home', score: ['37', '5'], complete: true },
  { key: 'nebraska-wrestling', teamId: '158', teamName: 'Nebraska Cornhuskers', opponent: 'Purdue', date: '2027-01-03T11:00:00-06:00', venue: 'Holloway Gymnasium', location: 'West Lafayette, IN', homeAway: 'away' },
  { key: 'nebraska-wrestling', teamId: '158', teamName: 'Nebraska Cornhuskers', opponent: 'Rutgers', date: '2027-01-15T19:00:00-06:00', venue: 'Devaney Center', location: 'Lincoln, NE', homeAway: 'home' },
  { key: 'nebraska-wrestling', teamId: '158', teamName: 'Nebraska Cornhuskers', opponent: 'Maryland', date: '2027-01-22T18:00:00-05:00', venue: 'Schanwald Pavilion', location: 'College Park, MD', homeAway: 'away' },
  { key: 'nebraska-wrestling', teamId: '158', teamName: 'Nebraska Cornhuskers', opponent: 'Illinois', date: '2027-01-24T15:00:00-06:00', venue: 'Devaney Center', location: 'Lincoln, NE', homeAway: 'home' },
  { key: 'nebraska-wrestling', teamId: '158', teamName: 'Nebraska Cornhuskers', opponent: 'Indiana', date: '2027-01-29T19:00:00-06:00', venue: 'Devaney Center', location: 'Lincoln, NE', homeAway: 'home' },
  { key: 'nebraska-wrestling', teamId: '158', teamName: 'Nebraska Cornhuskers', opponent: 'Ohio State', date: '2027-01-31T11:00:00-05:00', venue: 'Covelli Center', location: 'Columbus, OH', homeAway: 'away' },
  { key: 'nebraska-wrestling', teamId: '158', teamName: 'Nebraska Cornhuskers', opponent: 'Minnesota', date: '2027-02-06T13:00:00-06:00', venue: 'Devaney Center', location: 'Lincoln, NE', homeAway: 'home' },
  { key: 'nebraska-wrestling', teamId: '158', teamName: 'Nebraska Cornhuskers', opponent: 'Iowa', date: '2027-02-12T19:00:00-06:00', venue: 'Carver-Hawkeye Arena', location: 'Iowa City, IA', homeAway: 'away' },
  { key: 'nebraska-wrestling', teamId: '158', teamName: 'Nebraska Cornhuskers', opponent: 'Arizona State', date: '2027-02-21T17:00:00-06:00', venue: 'Devaney Center', location: 'Lincoln, NE', homeAway: 'home' },
  { key: 'nebraska-wrestling', teamId: '158', teamName: 'Nebraska Cornhuskers', opponent: 'Big Ten Wrestling Championships', date: '2027-03-06T12:00:00-05:00', venue: 'Nationwide Arena', location: 'Columbus, OH', homeAway: 'neutral', tournament: true },
  { key: 'nebraska-wrestling', teamId: '158', teamName: 'Nebraska Cornhuskers', opponent: 'NCAA Wrestling Championships', date: '2027-03-18T12:00:00-05:00', venue: 'Enterprise Center', location: 'St. Louis, MO', homeAway: 'neutral', tournament: true },
  { key: 'iowa-wrestling', teamId: '2294', teamName: 'Iowa Hawkeyes', opponent: 'Bellarmine', date: '2026-11-13T19:00:00-06:00', venue: 'Carver-Hawkeye Arena', location: 'Iowa City, IA', homeAway: 'home', score: ['44', '-1'], complete: true },
  { key: 'iowa-wrestling', teamId: '2294', teamName: 'Iowa Hawkeyes', opponent: 'Luther Open', date: '2026-11-14T10:00:00-06:00', venue: 'Regents Center', location: 'Decorah, IA', homeAway: 'neutral', tournament: true },
  { key: 'iowa-wrestling', teamId: '2294', teamName: 'Iowa Hawkeyes', opponent: 'Iowa State', date: '2026-11-22T13:00:00-06:00', venue: 'Carver-Hawkeye Arena', location: 'Iowa City, IA', homeAway: 'home', score: ['21', '12'], complete: true },
  { key: 'iowa-wrestling', teamId: '2294', teamName: 'Iowa Hawkeyes', opponent: 'Pittsburgh', date: '2026-12-04T21:00:00-05:00', venue: 'Petersen Events Center', location: 'Pittsburgh, PA', homeAway: 'away', score: ['28', '6'], complete: true },
  { key: 'iowa-wrestling', teamId: '2294', teamName: 'Iowa Hawkeyes', opponent: 'Northern Iowa', date: '2026-12-11T19:00:00-06:00', venue: 'UNI-Dome', location: 'Cedar Falls, IA', homeAway: 'away', score: ['26', '6'], complete: true },
  { key: 'iowa-wrestling', teamId: '2294', teamName: 'Iowa Hawkeyes', opponent: 'Soldier Salute', date: '2027-01-02T10:00:00-06:00', venue: 'Xtream Arena', location: 'Coralville, IA', homeAway: 'neutral', tournament: true },
  { key: 'iowa-wrestling', teamId: '2294', teamName: 'Iowa Hawkeyes', opponent: 'Michigan State', date: '2027-01-10T14:00:00-06:00', venue: 'Carver-Hawkeye Arena', location: 'Iowa City, IA', homeAway: 'home' },
  { key: 'iowa-wrestling', teamId: '2294', teamName: 'Iowa Hawkeyes', opponent: 'Illinois', date: '2027-01-15T19:00:00-06:00', venue: 'Huff Hall', location: 'Champaign, IL', homeAway: 'away' },
  { key: 'iowa-wrestling', teamId: '2294', teamName: 'Iowa Hawkeyes', opponent: 'Northwestern', date: '2027-01-22T19:00:00-06:00', venue: 'Carver-Hawkeye Arena', location: 'Iowa City, IA', homeAway: 'home' },
  { key: 'iowa-wrestling', teamId: '2294', teamName: 'Iowa Hawkeyes', opponent: 'Ohio State', date: '2027-01-24T12:00:00-06:00', venue: 'Carver-Hawkeye Arena', location: 'Iowa City, IA', homeAway: 'home' },
  { key: 'iowa-wrestling', teamId: '2294', teamName: 'Iowa Hawkeyes', opponent: 'Wisconsin', date: '2027-01-30T17:00:00-06:00', venue: 'UW Field House', location: 'Madison, WI', homeAway: 'away' },
  { key: 'iowa-wrestling', teamId: '2294', teamName: 'Iowa Hawkeyes', opponent: 'Penn State', date: '2027-02-05T19:00:00-05:00', venue: 'Bryce Jordan Center', location: 'University Park, PA', homeAway: 'away' },
  { key: 'iowa-wrestling', teamId: '2294', teamName: 'Iowa Hawkeyes', opponent: 'Rutgers', date: '2027-02-07T11:00:00-05:00', venue: "Jersey Mike's Arena", location: 'Piscataway, NJ', homeAway: 'away' },
  { key: 'iowa-wrestling', teamId: '2294', teamName: 'Iowa Hawkeyes', opponent: 'Nebraska', date: '2027-02-12T19:00:00-06:00', venue: 'Carver-Hawkeye Arena', location: 'Iowa City, IA', homeAway: 'home' },
  { key: 'iowa-wrestling', teamId: '2294', teamName: 'Iowa Hawkeyes', opponent: 'Oklahoma State', date: '2027-02-21T19:00:00-06:00', venue: 'Carver-Hawkeye Arena', location: 'Iowa City, IA', homeAway: 'home' },
  { key: 'iowa-wrestling', teamId: '2294', teamName: 'Iowa Hawkeyes', opponent: 'Big Ten Championships', date: '2027-03-06T12:00:00-05:00', venue: 'Nationwide Arena', location: 'Columbus, OH', homeAway: 'neutral', tournament: true },
  { key: 'iowa-wrestling', teamId: '2294', teamName: 'Iowa Hawkeyes', opponent: 'NCAA Championships', date: '2027-03-18T12:00:00-05:00', venue: 'Enterprise Center', location: 'St. Louis, MO', homeAway: 'neutral', tournament: true }
];
const ZONES = { ET: 'America/New_York', CT: 'America/Chicago', MT: 'America/Denver', PT: 'America/Los_Angeles' };
const teamIds = new Set(TEAMS.map(team => team.teamId));
const $ = (selector, root = document) => root.querySelector(selector);
const gameList = $('#game-list');
const dateInput = $('#game-date');
let timezone = localStorage.getItem('blieks-sideline-zone') || 'ET';
let requestId = 0;
let pullStart = null;
let refreshTimer;
let selectedDateMode = false;
const rosterStatsCache = new Map();
const standingsCache = new Map();
const visibleTeams = new Set([...TEAMS.map(config => config.key), ...WRESTLING_EVENTS.map(event => event.key)]);
let favoriteStorageError = '';
function readFavorites() {
  try {
    const stored = JSON.parse(localStorage.getItem(FAVORITES_STORAGE) || '[]');
    if (!Array.isArray(stored)) throw new Error('Expected an array of favorite teams');
    const keys = new Set();
    return stored.filter(item => {
      if (!item || !Object.hasOwn(FAVORITE_LEAGUES, item.league) || !/^\d+$/.test(item.id) ||
          typeof item.name !== 'string' || !item.name.trim() || !/^#[0-9a-f]{6}$/i.test(item.color) ||
          typeof item.selected !== 'boolean') throw new Error('Invalid favorite team');
      const key = `${item.league}:${item.id}`;
      if (keys.has(key)) throw new Error('Duplicate favorite team');
      keys.add(key);
      return true;
    });
  } catch (error) {
    console.error('Unable to read saved favorites:', error);
    favoriteStorageError = 'Saved favorites could not be read on this device.';
    return [];
  }
}
let favorites = readFavorites();
function favoriteKey(favorite) { return `favorite:${favorite.league}:${favorite.id}`; }
function favoriteConfig(favorite) {
  return { ...FAVORITE_LEAGUES[favorite.league], league: favorite.league, teamId: favorite.id,
    key: favoriteKey(favorite), color: favorite.color };
}
favorites.forEach(favorite => { if (favorite.selected) visibleTeams.add(favoriteKey(favorite)); });
function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_STORAGE, JSON.stringify(favorites));
    favoriteStorageError = '';
    return true;
  } catch (error) {
    console.error('Unable to save favorites:', error);
    favoriteStorageError = 'Favorites could not be saved on this device.';
    return false;
  }
}
let feedGames = [];
let feedErrors = [];
let feedReady = false;
let feedAllSourcesFailed = false;

function todayString() {
  const now = new Date();
  return localDateKey(now);
}
function safeText(value) { return String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }
function formatDate(date) { return new Intl.DateTimeFormat('en-US', { timeZone: ZONES[timezone], weekday: 'short', month: 'short', day: 'numeric' }).format(date); }
function formatTime(date) { return new Intl.DateTimeFormat('en-US', { timeZone: ZONES[timezone], hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }).format(date); }
function localDateKey(date) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: ZONES[timezone], year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(date);
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}
function formatDateHeading(date) {
  const formatted = new Intl.DateTimeFormat('en-US', { timeZone: ZONES[timezone], weekday: 'long', month: 'long', day: 'numeric' }).format(date);
  return localDateKey(date) === localDateKey(new Date()) ? `TODAY · ${formatted}` : formatted.toUpperCase();
}
function renderGameFeed(games, groupByDate) {
  let previousDate = '';
  return games.map(({ event, config, golfConfigs }) => {
    const date = new Date(event.date || event.competitions?.[0]?.date);
    const key = localDateKey(date);
    const divider = groupByDate && key !== previousDate ? `<div class="date-divider"><span>${safeText(formatDateHeading(date))}</span></div>` : '';
    previousDate = key;
    return `${divider}${config.sport === 'golf' ? renderGolfTournament(event, golfConfigs) : renderGame(event, config)}`;
  }).join('');
}
function renderFilteredFeed(groupByDate) {
  if (!feedReady) return;
  if (!visibleTeams.size) {
    gameList.innerHTML = '<div class="empty-card"><strong>No teams selected</strong><small>Choose a team or sport from the filters above.</small></div>';
    return;
  }
  const seen = new Map();
  for (const { config, event } of feedGames) {
    if (!visibleTeams.has(config.key)) continue;
    const key = `${config.sport}:${config.league}:${event.id}`;
    if (config.sport === 'golf') {
      if (!seen.has(key)) seen.set(key, { event, config, golfConfigs: [] });
      seen.get(key).golfConfigs.push(config);
    } else if (!seen.has(key)) seen.set(key, { event, config });
  }
  const games = [...seen.values()];
  if (games.length) {
    gameList.innerHTML = renderGameFeed(games, groupByDate);
    if (feedErrors.length) gameList.insertAdjacentHTML('beforeend', '<div class="error-card">Some ESPN scoreboards could not be reached. Showing available games.</div>');
  } else if (feedAllSourcesFailed) {
    gameList.innerHTML = '<div class="error-card">Scores could not be loaded from ESPN. Check your connection and pull down to retry.</div>';
  } else {
    gameList.innerHTML = `<div class="empty-card"><strong>No games for the selected teams</strong><small>${selectedDateMode ? 'Pick another day to check the schedule.' : 'Upcoming games for your selected teams will appear here.'}</small></div>`;
    if (feedErrors.length) gameList.insertAdjacentHTML('beforeend', '<div class="error-card">Some ESPN scoreboards could not be reached. Games may be missing.</div>');
  }
}
function updateTeamFilter(details) {
  const checkboxes = [...details.querySelectorAll('input[data-team]')];
  const selectedCount = checkboxes.filter(checkbox => checkbox.checked).length;
  const selectAll = $('.select-all-sports', details);
  selectAll.checked = checkboxes.length > 0 && selectedCount === checkboxes.length;
  selectAll.indeterminate = selectedCount > 0 && selectedCount < checkboxes.length;
  const summary = $('summary', details);
  summary.classList.toggle('active', selectedCount > 0);
  summary.setAttribute('aria-label', `${details.dataset.teamName}, ${selectedCount} of ${checkboxes.length} ${details.dataset.filterKind || 'sports'} selected`);
  $('.filter-count', summary).textContent = `${selectedCount}/${checkboxes.length}`;
}
function isCollegeLeague(league) {
  return league === 'college-football' || league === 'mens-college-basketball' ||
    league === 'womens-college-basketball' || league === 'womens-college-volleyball' || league === 'wrestling';
}
function teamLogo(team, league) {
  if (isCollegeLeague(league) && String(team?.id) === '2294') return './assets/iowa_logo.png';
  return team?.logo || team?.logos?.[0]?.href;
}
function collegeRank(competitor, league) {
  if (!isCollegeLeague(league) || league === 'wrestling') return null;
  const rank = Number(competitor.curatedRank?.current);
  return Number.isInteger(rank) && rank >= 1 && rank <= 25 ? rank : null;
}
function getTeam(event, homeAway) { return event.competitions?.[0]?.competitors?.find(c => c.homeAway === homeAway) || {}; }
function hasFeaturedTeam(event, config) { return event.competitions?.[0]?.competitors?.some(c => String(c.team?.id) === config.teamId); }

async function fetchTeamSchedule(config) {
  const url = `${ESPN}/${config.sport}/${config.league}/teams/${config.teamId}/schedule`;
  const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error(`ESPN returned ${response.status}`);
  const data = await response.json();
  const events = await Promise.all((data.events || []).map(async event => {
    const status = event.status || event.competitions?.[0]?.status;
    return ['in', 'post'].includes(status?.type?.state) ? await withLiveScores(event, config) : event;
  }));
  return events.map(event => {
    const competition = event.competitions?.[0] || {};
    for (const competitor of competition.competitors || []) {
      const team = competitor.team || {};
      team.logo ||= team.logos?.[0]?.href;
    }
    return { event: { ...event, status: event.status || competition.status }, config };
  }).filter(({ event }) => hasFeaturedTeam(event, config));
}
const scoreboardRequests = new Map();
// The team schedule endpoint omits scores and period lines, so overlay them from the scoreboard feed.
async function withLiveScores(event, config) {
  try {
    const day = localDateKey(new Date(event.date || event.competitions?.[0]?.date)).replaceAll('-', '');
    const url = `${ESPN}/${config.sport}/${config.league}/scoreboard?dates=${day}&limit=300`;
    if (!scoreboardRequests.has(url)) {
      scoreboardRequests.set(url, fetch(url, { signal: AbortSignal.timeout(12000) }).then(r => r.ok ? r.json() : null).catch(() => null));
      setTimeout(() => scoreboardRequests.delete(url), 30000);
    }
    const live = (await scoreboardRequests.get(url))?.events?.find(item => String(item.id) === String(event.id));
    if (!live) return event;
    const liveCompetition = live.competitions?.[0] || {};
    const competition = event.competitions?.[0] || {};
    const competitors = (competition.competitors || []).map(competitor => {
      const match = liveCompetition.competitors?.find(c => String(c.id ?? c.team?.id) === String(competitor.id ?? competitor.team?.id));
      return match ? { ...competitor, score: match.score, linescores: match.linescores, statistics: match.statistics || competitor.statistics } : competitor;
    });
    return { ...event, status: live.status || liveCompetition.status || event.status, competitions: [{ ...competition, competitors }, ...(event.competitions || []).slice(1)] };
  } catch {
    return event;
  }
}
async function fetchScoreboard(config, date) {
  return (await fetchTeamSchedule(config)).filter(({ event }) => {
    const gameDate = new Date(event.date || event.competitions?.[0]?.date);
    return hasFeaturedTeam(event, config) && Number.isFinite(gameDate.getTime()) && localDateKey(gameDate) === date;
  });
}
async function fetchUpcomingSchedule(config) {
  return (await fetchTeamSchedule(config)).filter(({ event }) => isLiveOrUpcoming(event));
}
async function fetchGolfScoreboard(configs, date) {
  const query = date ? `?dates=${date.replaceAll('-', '')}` : '';
  const response = await fetch(`${ESPN}/golf/pga/scoreboard${query}`, { signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error(`ESPN PGA scoreboard returned ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data.events)) throw new Error('Invalid ESPN PGA scoreboard');
  const today = new Date().toISOString().slice(0, 10);
  return data.events.flatMap(event => {
    if (!date && event.status?.type?.state === 'post' && (event.endDate || event.date).slice(0, 10) < today) return [];
    const competitors = event.competitions?.[0]?.competitors;
    if (!Array.isArray(competitors)) throw new Error(`Invalid PGA field for ${event.id}`);
    return configs.filter(config => competitors.some(player => String(player.id) === config.teamId))
      .map(config => ({ event, config }));
  });
}
function renderGolfTournament(event, configs) {
  const competition = event.competitions?.[0] || {};
  const ids = new Set(configs.map(config => config.teamId));
  const players = (competition.competitors || []).filter(player => ids.has(String(player.id)));
  const rows = players.map(player => {
    const rounds = Array.from({ length: 4 }, (_, index) => {
      const round = (player.linescores || []).find(item => Number(item.period) === index + 1);
      return `<td>${safeText(round?.value ?? '—')}</td>`;
    }).join('');
    return `<tr><td class="player-name">${safeText(player.athlete?.displayName || player.athlete?.fullName || 'Golfer')}</td>${rounds}<td>${safeText(player.score ?? '—')}</td></tr>`;
  }).join('');
  const state = event.status?.type?.state || competition.status?.type?.state;
  const status = competition.status?.type?.shortDetail || event.status?.type?.description || 'Scheduled';
  const eventId = String(event.id);
  const leaderboard = /^\d+$/.test(eventId)
    ? `<a href="https://www.espn.com/golf/leaderboard?tournamentId=${eventId}" target="_blank" rel="noopener noreferrer">Full leaderboard on ESPN</a>` : '';
  return `<article class="game-card golf-card" data-sport="golf" data-event="${safeText(eventId)}" style="--team-accent:#e41c38"><div class="game-meta"><div class="meta-left"><span class="status ${state === 'in' ? 'live' : ''}">${safeText(status)}</span></div><div class="meta-right"><span class="league-tag">PGA</span></div></div><div class="golf-content"><h3>${safeText(event.name || 'PGA tournament')}</h3><div class="basketball-table-wrap"><table class="basketball-stats-table"><thead><tr><th class="player-heading">GOLFER</th><th>R1</th><th>R2</th><th>R3</th><th>R4</th><th>TO PAR</th></tr></thead><tbody>${rows}</tbody></table></div>${leaderboard}</div></article>`;
}
async function fetchVolleyballScoreboard(date, offset) {
  const day = new Date(`${date}T00:00:00Z`);
  if (!Number.isFinite(day.getTime())) throw new Error('Invalid scoreboard date');
  const dayKey = new Date(day.getTime() + offset * 86400000).toISOString().slice(0, 10).replace(/-/g, '');
  const response = await fetch(`${ESPN}/volleyball/womens-college-volleyball/scoreboard?dates=${dayKey}&limit=1000`, { signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error(`ESPN scoreboard returned ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data.events)) throw new Error('ESPN scoreboard returned invalid events');
  return data.events.flatMap(event => TEAMS.filter(config =>
    config.sport === 'volleyball' && hasFeaturedTeam(event, config) &&
    Number.isFinite(new Date(event.date || event.competitions?.[0]?.date).getTime()) &&
    localDateKey(new Date(event.date || event.competitions?.[0]?.date)) === date
  ).map(config => ({ event, config })));
}
let wrestlingResults = {};
async function loadWrestlingResults() {
  try {
    const response = await fetch('./data/wrestling-results.json', { cache: 'no-cache', signal: AbortSignal.timeout(12000) });
    if (response.ok) wrestlingResults = await response.json();
  } catch { /* keep the previous results */ }
}
function withWrestlingResult(item) {
  const score = wrestlingResults[`${item.key}:${item.date.slice(0, 10)}`];
  return Array.isArray(score) ? { ...item, score, complete: true } : item;
}
function wrestlingEventsForFeed() {
  return WRESTLING_EVENTS.map(withWrestlingResult)
    .filter(item => {
      if (selectedDateMode) return localDateKey(new Date(item.date)) === dateInput.value;
      return isLiveOrUpcoming(createWrestlingEvent(item));
    })
    .map(item => ({
      event: createWrestlingEvent(item),
      config: {
        key: item.key,
        sport: 'wrestling',
        league: 'wrestling',
        teamId: item.teamId,
        shortLeague: 'WRESTLING',
        color: item.key === 'iowa-wrestling' ? '#ffcd00' : '#e41c38',
        periods: 1,
        keys: ['MATCH']
      }
    }));
}
function createWrestlingEvent(item) {
  const state = item.complete ? 'post' : 'pre';
  const tournament = WRESTLING_TOURNAMENTS[`${item.key}:${item.date.slice(0, 10)}`];
  const team = { id: item.teamId, displayName: item.teamName, shortDisplayName: item.teamName, abbreviation: item.teamId === '158' ? 'NEB' : 'IOWA' };
  const opponentId = item.opponent === 'Iowa' ? '2294' : item.opponent === 'Nebraska' ? '158' : '';
  const opponent = { id: opponentId, displayName: item.opponent, shortDisplayName: item.opponent, abbreviation: item.tournament ? 'TMT' : item.opponent.slice(0, 4).toUpperCase() };
  const home = item.homeAway === 'away'
    ? { team: opponent, homeAway: 'away', score: item.complete ? item.score[1] : '' }
    : { team, homeAway: 'home', score: item.complete ? item.score[0] : '' };
  const away = item.homeAway === 'away'
    ? { team, homeAway: 'home', score: item.complete ? item.score[0] : '' }
    : { team: opponent, homeAway: 'away', score: item.complete ? item.score[1] : '' };
  return {
    id: `wrestling-${item.key}-${item.date}`,
    tournament,
    name: `${item.teamName} vs ${item.opponent}`,
    shortName: `${team.abbreviation} vs ${opponent.abbreviation}`,
    date: item.date,
    status: { type: { state, name: item.complete ? 'Final' : 'Scheduled', detail: item.complete ? 'Final' : item.venue } },
    competitions: [{ date: item.date, venue: { fullName: item.venue, address: { city: item.location } }, competitors: [home, away], status: { type: { state, name: item.complete ? 'Final' : 'Scheduled', detail: item.complete ? 'Final' : item.venue } } }]
  };
}
function isLiveOrUpcoming(event) {
  const state = event.status?.type?.state || event.competitions?.[0]?.status?.type?.state;
  const gameDate = new Date(event.date || event.competitions?.[0]?.date);
  if (!Number.isFinite(gameDate.getTime())) return false;
  const isToday = localDateKey(gameDate) === localDateKey(new Date());
  if (state === 'in') return true;
  // Keep completed games from today in the feed alongside today's live/upcoming games.
  if (state === 'post') return isToday;
  if (state && state !== 'pre') return false;
  return gameDate >= new Date() || isToday;
}
async function loadGames() {
  standingsCache.clear();
  const thisRequest = ++requestId;
  $('#refresh-message').textContent = 'Checking ESPN for scores…';
  gameList.setAttribute('aria-busy', 'true');
  if (!gameList.children.length || $('.loading-card', gameList)) {
    gameList.innerHTML = '<div class="loading-card"><span class="refresh-spinner"></span><span>Finding Nebraska, Iowa, and Steelers games…</span></div>';
  }
  const configs = [...TEAMS, ...favorites.map(favoriteConfig)];
  const requests = configs.filter(config => config.sport !== 'golf').map(config => selectedDateMode ? fetchScoreboard(config, dateInput.value) : fetchUpcomingSchedule(config));
  const golfConfigs = configs.filter(config => config.sport === 'golf');
  if (golfConfigs.length) requests.push(fetchGolfScoreboard(golfConfigs, selectedDateMode ? dateInput.value : ''));
  if (selectedDateMode) requests.push(...[0, 1].map(offset => fetchVolleyballScoreboard(dateInput.value, offset)));
  const results = await Promise.allSettled(requests);
  await loadWrestlingResults();
  if (thisRequest !== requestId) return;
  const uniqueGames = new Map();
  for (const game of [
    ...results.flatMap(result => result.status === 'fulfilled' ? result.value : []),
    ...wrestlingEventsForFeed()
  ]) {
    const key = `${game.config.key}:${game.event.id}`;
    if (!uniqueGames.has(key)) uniqueGames.set(key, game);
  }
  const games = [...uniqueGames.values()];
  $('.live-indicator').hidden = !games.some(({ event, config }) => {
    const state = event.status?.type?.state || event.competitions?.[0]?.status?.type?.state;
    return state === 'in' && (config.sport === 'golf' || hasFeaturedTeam(event, config));
  });
  games.sort((a, b) => new Date(a.event.date || a.event.competitions?.[0]?.date) - new Date(b.event.date || b.event.competitions?.[0]?.date));
  const errors = results.filter(r => r.status === 'rejected');
  feedGames = games;
  feedErrors = errors;
  feedAllSourcesFailed = errors.length === results.length;
  feedReady = true;
  renderFilteredFeed(!selectedDateMode);
  $('#updated-time').textContent = new Intl.DateTimeFormat('en-US', { timeZone: ZONES[timezone], hour: 'numeric', minute: '2-digit' }).format(new Date());
  $('#refresh-message').textContent = 'Scores are up to date';
  gameList.setAttribute('aria-busy', 'false');
  if (!selectedDateMode || dateInput.value === todayString()) scheduleRefresh();
}
function scheduleRefresh() {
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(loadGames, 60000);
}
function periodScores(competition, competitor, config) {
  const lines = competitor.linescores || [];
  const periodCount = Math.max(config.periods, lines.length);
  return { periodCount, values: Array.from({ length: periodCount }, (_, index) => lines[index]?.displayValue ?? lines[index]?.value ?? '—') };
}
function displayScore(score) {
  if (score && typeof score === 'object') return score.displayValue ?? score.value ?? '—';
  return score ?? '—';
}
function teamStatistic(competitor, keys) {
  const statistic = competitor.statistics?.find(item => keys.includes(normalizedStatKey(item.name || item.abbreviation)));
  return statistic?.displayValue ?? statistic?.value ?? '—';
}
function renderGame(event, config) {
  const competition = event.competitions?.[0] || {};
  const away = getTeam(event, 'away');
  const home = getTeam(event, 'home');
  const awayScores = periodScores(competition, away, config);
  const homeScores = periodScores(competition, home, config);
  const periods = Math.max(awayScores.periodCount, homeScores.periodCount);
  const summaryHeaders = config.sport === 'baseball' ? ['R', 'H', 'E'] : ['T'];
  const state = event.status?.type?.state || 'pre';
  const label = state === 'in' ? (event.status?.type?.shortDetail || 'LIVE') : state === 'post' ? 'FINAL' : formatTime(new Date(event.date));
  const leagueCode = config.shortLeague;
  const broadcast = [...new Set([
    ...(competition.broadcasts || []).flatMap(b => Array.isArray(b.names) ? b.names : [b.names || b.media?.shortName || b.media?.name || b.name]),
    ...(competition.geoBroadcasts || []).map(b => b.media?.shortName || b.media?.name || b.name)
  ].filter(Boolean))].join(' · ');
  const date = formatDate(new Date(event.date));
  const periodHeaders = Array.from({ length: periods }, (_, i) => config.keys[i] || (config.sport === 'hockey' ? `OT${i - 2}` : config.sport === 'baseball' ? String(i + 1) : `OT${i - config.periods + 1}`));
  const eventId = safeText(event.id);
  const defaultTab = 'players';
  return `<article class="game-card" data-event="${eventId}" data-sport="${config.sport}" data-league="${config.league}" data-team-id="${config.teamId}" data-state="${safeText(state)}" data-home-team="${safeText(home.team?.id || '')}" data-away-team="${safeText(away.team?.id || '')}"${event.tournament ? ` data-tournament-id="${safeText(event.tournament.id)}" data-tournament-type="${safeText(event.tournament.type)}" data-tournament-query="${safeText(event.tournament.query)}"` : ''} style="--team-accent:${config.color}">
    <div class="game-meta"><div class="meta-left"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v3m10-3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13H4V6a1 1 0 0 1 1-1Z"/></svg><span>${safeText(date)}</span><span class="status ${state === 'in' ? 'live' : ''}">${safeText(label)}</span></div><div class="meta-right"><span class="league-tag">${leagueCode}</span>${broadcast ? `<span class="channel">${safeText(broadcast)}</span>` : ''}</div></div>
    <div class="score-wrap ${config.sport === 'baseball' ? 'baseball-score' : ''}"><div class="score-head" style="--periods:${periods};--summary-columns:${summaryHeaders.length}"><span></span>${periodHeaders.map(h => `<span>${safeText(h)}</span>`).join('')}${summaryHeaders.map(h => `<span>${safeText(h)}</span>`).join('')}</div>
      ${renderTeamRow(away, awayScores.values, periods, config, false)}${renderTeamRow(home, homeScores.values, periods, config, true)}
    </div>
    <details class="game-detail"><summary><span class="detail-label"><span class="detail-icon">▤</span> STATS &amp; STANDINGS</span><span class="chevron">⌄</span></summary><div class="stats-content"><div class="stats-tabs"><button class="${defaultTab === 'game' ? 'selected' : ''}" data-tab="game">Game stats</button><button class="${defaultTab === 'players' ? 'selected' : ''}" data-tab="players">Player stats</button><button class="${defaultTab === 'standings' ? 'selected' : ''}" data-tab="standings">Standings</button></div><div class="stats-pane ${defaultTab === 'game' ? 'selected' : ''}" data-pane="game"><p class="empty-stats">Open to load this game’s box score.</p></div><div class="stats-pane ${defaultTab === 'players' ? 'selected' : ''}" data-pane="players"><p class="empty-stats">Player stats will appear when ESPN provides a box score.</p></div><div class="stats-pane ${defaultTab === 'standings' ? 'selected' : ''}" data-pane="standings"><p class="empty-stats">Open to load league standings.</p></div></div></details>
  </article>`;
}
function renderTeam(competitor, config) {
  const team = competitor.team || {};
  const featured = String(team.id) === config.teamId;
  const logoSrc = teamLogo(team, config.league);
  const logo = logoSrc ? `<img src="${safeText(logoSrc)}" alt="" loading="lazy" />` : `<span class="team-monogram">${safeText(team.abbreviation || team.shortDisplayName?.slice(0, 2) || '—')}</span>`;
  const rank = collegeRank(competitor, config.league);
  const rankBadge = rank === null ? '' : `<span class="team-rank" aria-label="Ranked ${rank}">#${rank}</span>`;
  const displayName = team.displayName || team.name || '';
  const teamLabel = team.location || team.shortDisplayName || team.abbreviation || '';
  const mascotFromDisplayName = teamLabel && displayName.toLowerCase().startsWith(teamLabel.toLowerCase())
    ? displayName.slice(teamLabel.length).trim()
    : '';
  const teamName = mascotFromDisplayName || team.nickname || team.name || team.shortDisplayName || displayName || 'Team';
  return `<div class="team-info${featured ? ' featured-team' : ''}">${logo}${rankBadge}<span class="team-name">${safeText(teamName)}<small>${safeText(teamLabel)}</small></span></div>`;
}
function renderTeamRow(competitor, scores, periods, config) {
  const total = displayScore(competitor.score) === '—' ? teamStatistic(competitor, ['runs']) : displayScore(competitor.score);
  const winner = competitor.winner;
  const cells = Array.from({ length: periods }, (_, i) => `<span class="period-score">${safeText(scores[i] ?? '—')}</span>`).join('');
  const baseballSummary = config.sport === 'baseball' ? ['runs', 'hits', 'errors'].map(key => teamStatistic(competitor, [key])) : [];
  const summary = config.sport === 'baseball' ? baseballSummary : [total];
  return `<div class="team-row ${winner ? 'winner' : ''}" style="--periods:${periods};--summary-columns:${summary.length}">${renderTeam(competitor, config)}${cells}${summary.map((value, index) => `<span class="period-score ${index === 0 ? 'total' : 'baseball-total'}">${safeText(value)}</span>`).join('')}</div>`;
}

function statsTable(rows, columns) {
  if (!rows?.length) return '<p class="empty-stats">No detailed stats are available for this game yet.</p>';
  return `<table class="stats-table"><thead><tr><th>TEAM</th>${columns.map(c => `<th>${safeText(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr><td>${safeText(row.name)}</td>${columns.map(c => `<td>${safeText(row.stats?.[c] ?? '—')}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
function normalizedStatLabel(value) { return String(value || '').trim().toLowerCase().replace(/[^a-z0-9]/g, ''); }
function comparisonNumber(value) {
  const text = String(value ?? '').replace(/,/g, '').trim();
  const pair = text.match(/^([+-]?\d+(?:\.\d+)?)-\d+(?:\.\d+)?/);
  if (pair) return Number(pair[1]);
  const number = text.match(/[+-]?\d+(?:\.\d+)?/);
  return number ? Math.abs(Number(number[0])) : 0;
}
function teamStatMap(team) {
  return new Map((team.statistics || []).map(stat => [normalizedStatLabel(stat.label || stat.name), {
    label: stat.label || stat.name || 'Stat',
    display: stat.displayValue ?? stat.value ?? '—',
    numeric: comparisonNumber(stat.displayValue ?? stat.value)
  }]));
}
function renderComparisonTeam(team, side, card) {
  const data = team?.team || {};
  const logoSrc = teamLogo(data, card.dataset.league);
  const logo = logoSrc ? `<img src="${safeText(logoSrc)}" alt="" loading="lazy" />` : '';
  const featured = (teamIds.has(String(data.id)) || (String(data.id) === card.dataset.teamId)) ? ' featured-team' : '';
  return `<div class="comparison-team ${side}${featured}">${logo}<span>${safeText(data.shortDisplayName || data.displayName || data.name || 'Team')}</span></div>`;
}
function renderGameStatComparison(summary, card) {
  const teams = summary.boxscore?.teams || [];
  if (!teams.length) return '<p class="empty-stats">Game stats are not available for this game yet.</p>';
  const away = findTeamPlayerGroup(teams, card.dataset.awayTeam, 0);
  const home = findTeamPlayerGroup(teams, card.dataset.homeTeam, 1);
  const awayStats = teamStatMap(away || {});
  const homeStats = teamStatMap(home || {});
  const teamConfig = [...TEAMS, ...favorites.map(favoriteConfig)].find(config =>
    config.teamId === card.dataset.teamId && config.sport === card.dataset.sport && config.league === card.dataset.league);
  const featuredClass = teamConfig ? ` team-${teamConfig.league}` : '';
  const keys = [...new Set([...awayStats.keys(), ...homeStats.keys()])].filter(Boolean);
  const rows = keys.map(key => {
    const left = awayStats.get(key);
    const right = homeStats.get(key);
    const max = Math.max(left?.numeric || 0, right?.numeric || 0);
    const leftWidth = max ? Math.max(2, (left?.numeric || 0) / max * 100) : 0;
    const rightWidth = max ? Math.max(2, (right?.numeric || 0) / max * 100) : 0;
    const label = left?.label || right?.label || key;
    return `<div class="comparison-row"><div class="comparison-value away-value">${safeText(left?.display ?? '—')}</div><div class="comparison-track away-track"><span style="--bar-width:${leftWidth}%"></span></div><div class="comparison-category">${safeText(label)}</div><div class="comparison-track home-track"><span style="--bar-width:${rightWidth}%"></span></div><div class="comparison-value home-value">${safeText(right?.display ?? '—')}</div></div>`;
  }).join('');
  return `<div class="game-comparison${featuredClass}" style="--team-accent:${teamConfig?.color || 'var(--accent)'}"><div class="comparison-team-headings">${renderComparisonTeam(away, 'away', card)}<span class="comparison-title">TEAM STATS</span>${renderComparisonTeam(home, 'home', card)}</div>${rows || '<p class="empty-stats">No comparable team stats are available.</p>'}</div>`;
}
function extractGameStats(summary, card) {
  return renderGameStatComparison(summary, card);
}
const HOCKEY_COLUMNS = [
  { label: 'TOI', index: 4 }, { label: 'G', index: 9 }, { label: 'A', index: 11 },
  { label: 'SOG', index: 14 }, { label: 'HIT', index: 1 }, { label: 'BLK', index: 0 },
  { label: 'PIM', index: 20 }, { label: '+/-', index: 3 }
];
function renderSportPlayerTable(team, columnGroups, columns, label) {
  const tables = columnGroups.map(group => {
    const groupColumns = typeof columns === 'function' ? columns(group) : columns;
    const rows = (group.athletes || []).map(entry => {
      const athlete = entry.athlete || {};
      const values = groupColumns.map(({ index }) => safeText(entry.stats?.[index] ?? '—'));
      return `<tr><td class="player-name">${safeText(playerDisplayName({ athlete }))}</td>${values.map(value => `<td>${value}</td>`).join('')}</tr>`;
    });
    const headers = groupColumns.map(({ label: column }) => `<th>${safeText(column)}</th>`).join('');
    const body = rows.length ? rows.join('') : `<tr><td colspan="${groupColumns.length + 1}" class="empty-stats">${safeText(label)}</td></tr>`;
    const groupName = group.labels?.includes('H-AB') ? 'Batting' : group.labels?.includes('IP') ? 'Pitching' : group.name;
    return `${groupName ? `<h5>${safeText(groupName)}</h5>` : ''}<div class="basketball-table-wrap"><table class="basketball-stats-table"><thead><tr><th class="player-heading">PLAYER</th>${headers}</tr></thead><tbody>${body}</tbody></table></div>`;
  }).join('');
  return `<section class="basketball-team-stats sport-team-stats"><h4>${safeText(team.displayName || team.name || 'Team')}</h4>${tables}</section>`;
}
const VOLLEYBALL_COLUMNS = [
  ['K', 'kills', 'kills'], ['E', 'attackErrors', 'errors'], ['TA', 'totalAttempts', 'attempts'],
  ['PCT', 'successfulAttackPct', 'hitting'], ['AST', 'assists', 'assists'],
  ['ACE', 'aces', 'aces'], ['DIG', 'digs', 'digs'], ['BLK', 'successfulBlocks', 'blocks'],
  ['PTS', 'totalPointsScored', 'points']
];
let volleyballDataPromise;
async function fetchVolleyballFallback() {
  if (!volleyballDataPromise) {
    volleyballDataPromise = fetch('./data/volleyball-boxscores.json').then(response => {
      if (!response.ok) throw new Error(`NCAA data returned HTTP ${response.status}`);
      return response.json();
    }).then(data => {
      if (!data || !data.games || typeof data.games !== 'object') throw new Error('Invalid NCAA volleyball data');
      return data;
    }).catch(error => {
      volleyballDataPromise = null;
      throw error;
    });
  }
  return volleyballDataPromise;
}
async function extractVolleyballPlayerStats(summary, card) {
  const groups = summary.boxscore?.players || [];
  const sides = [['away', card.dataset.awayTeam], ['home', card.dataset.homeTeam]];
  const findGroup = id => groups.find(group => String(group.team?.id) === id);
  const hasPlayers = group => (group?.statistics || []).some(stat => stat.athletes?.length);
  let fallback;
  let fallbackError = false;
  if (sides.some(([, id]) => !hasPlayers(findGroup(id)))) {
    try { fallback = await fetchVolleyballFallback(); }
    catch (error) {
      console.error('Unable to load NCAA volleyball player stats:', error);
      fallbackError = true;
    }
  }
  const box = fallback?.games?.[card.dataset.event];
  const sections = sides.map(([side, id]) => {
    const group = findGroup(id);
    if (hasPlayers(group)) {
      const stats = group.statistics.filter(stat => stat.athletes?.length);
      return renderSportPlayerTable(group.team || {}, stats, stat => VOLLEYBALL_COLUMNS.map(([label, key]) => ({
        label, index: (stat.keys || stat.labels || []).indexOf(key)
      })), 'Player stats are not available.');
    }
    const team = box?.teams?.find(item => item.isHome === (side === 'home'));
    if (!Array.isArray(team?.players) || !team.players.length) {
      const name = group?.team?.displayName || (side === 'home' ? 'Home team' : 'Away team');
      return `<section class="basketball-team-stats"><h4>${safeText(name)}</h4><p class="empty-stats">${fallbackError ? 'NCAA player stats could not be loaded. Close and reopen to retry.' : 'Player stats are not available for this team.'}</p></section>`;
    }
    const headers = VOLLEYBALL_COLUMNS.map(([label]) => `<th>${safeText(label)}</th>`).join('');
    const rows = team.players.map(player => `<tr><td class="player-name">${safeText(player.name)}</td>${VOLLEYBALL_COLUMNS.map(([, , key]) => `<td>${safeText(player[key] ?? '—')}</td>`).join('')}</tr>`).join('');
    return `<section class="basketball-team-stats"><h4>${safeText(team.name)} · NCAA BOX SCORE</h4><div class="basketball-table-wrap"><table class="basketball-stats-table"><thead><tr><th class="player-heading">PLAYER</th>${headers}</tr></thead><tbody>${rows}</tbody></table></div></section>`;
  });
  return { html: sections.join(''), retry: fallbackError };
}
function extractHockeyPlayerStats(summary) {
  const groups = summary.boxscore?.players || [];
  if (!groups.length) return '<p class="empty-stats">Hockey player stats are not available for this game yet.</p>';
  return groups.map(team => {
    const statistics = team.statistics || [];
    const skaters = statistics.filter(group => group.athletes?.length && !['goalies', 'goaltenders'].includes(group.name?.toLowerCase()));
    const goalies = statistics.filter(group => ['goalies', 'goaltenders'].includes(group.name?.toLowerCase()));
    const skaterTable = renderSportPlayerTable(team.team || {}, skaters, HOCKEY_COLUMNS, 'No skater stats available.');
    const goalieTable = goalies.map(group => renderSportPlayerTable(team.team || {}, [group], [
      { label: 'GA', index: 0 }, { label: 'SA', index: 1 }, { label: 'SV', index: 4 },
      { label: 'SV%', index: 5 }, { label: 'TOI', index: 9 }
    ], 'Goaltender stats are not available yet.')).join('');
    return `${skaterTable}${goalieTable}`;
  }).join('');
}
function extractBaseballPlayerStats(summary) {
  const groups = summary.boxscore?.players || [];
  if (!groups.length) return '<p class="empty-stats">Baseball player stats are not available for this game yet.</p>';
  return groups.map(team => {
    const stats = team.statistics || [];
    const batting = stats.find(group => group.labels?.includes('H-AB'));
    const pitching = stats.find(group => group.labels?.includes('IP'));
    const battingColumns = [{ label: 'H-AB', index: 0 }, { label: 'AB', index: 1 }, { label: 'H', index: 2 }, { label: 'RBI', index: 3 }, { label: 'HR', index: 4 }, { label: 'SB', index: 5 }, { label: 'K', index: 6 }, { label: 'AVG', index: 7 }];
    const pitchingColumns = [{ label: 'IP', index: 0 }, { label: 'H', index: 1 }, { label: 'R', index: 2 }, { label: 'ER', index: 3 }, { label: 'BB', index: 4 }, { label: 'K', index: 5 }, { label: 'HR', index: 6 }, { label: 'ERA', index: 8 }];
    const columns = group => group.labels?.includes('IP') ? pitchingColumns : battingColumns;
    return renderSportPlayerTable(team.team || {}, [batting, pitching].filter(Boolean), columns, 'Batting and pitching stats are not available yet.');
  }).join('');
}
const BASKETBALL_COLUMNS = [
  { label: 'MIN', keys: ['min', 'minutes'] },
  { label: 'PTS', keys: ['pts', 'points'] },
  { label: 'FG', keys: ['fg', 'fieldgoalsmadefieldgoalsattempted', 'fieldgoals'] },
  { label: '3PT', keys: ['3pt', 'threepointfieldgoalsmadethreepointfieldgoalsattempted', 'threepointfieldgoals'] },
  { label: 'FT', keys: ['ft', 'freethrowsmadefreethrowsattempted', 'freethrows'] },
  { label: 'REB', keys: ['reb', 'rebounds', 'totalrebounds'] },
  { label: 'AST', keys: ['ast', 'assists'] },
  { label: 'TO', keys: ['to', 'turnovers'] },
  { label: 'STL', keys: ['stl', 'steals'] },
  { label: 'BLK', keys: ['blk', 'blocks'] },
  { label: 'PF', keys: ['pf', 'fouls', 'personalfouls'] },
  { label: '+/-', keys: ['+/-', 'plusminus', 'plusminuspoints'] }
];

function normalizedStatKey(value) {
  const text = String(value || '').toLowerCase();
  if (text === '+/-' || text === 'plus/minus') return 'plusminus';
  return text.replace(/[^a-z0-9]/g, '');
}
function basketballStatValue(player, column) {
  const statEntries = player.statEntries || [];
  for (const entry of statEntries) {
    const group = entry.statGroup;
    const names = group.names || group.keys || [];
    const labels = group.labels || [];
    const index = names.findIndex((name, i) => {
      const nameKey = normalizedStatKey(name);
      const labelKey = normalizedStatKey(labels[i]);
      return column.keys.some(key => normalizedStatKey(key) === nameKey || normalizedStatKey(key) === labelKey);
    });
    if (index >= 0 && entry.stats?.[index] !== undefined) return entry.stats[index];
  }
  return '—';
}
function basketballPlayers(teamGroup) {
  const players = new Map();
  for (const statGroup of teamGroup?.statistics || []) {
    for (const entry of statGroup.athletes || []) {
      const id = entry.athlete?.id || entry.athlete?.displayName || `${players.size}`;
      const player = players.get(id) || { ...entry, statEntries: [] };
      player.statEntries.push({ statGroup, stats: entry.stats || [] });
      players.set(id, player);
    }
  }
  return [...players.values()];
}
function isStarter(player) {
  const starter = player.starter ?? player.athlete?.starter;
  return starter === true || String(starter).toLowerCase() === 'true';
}
function playerDisplayName(player) {
  const athlete = player.athlete || {};
  const name = athlete.shortName || athlete.displayName || athlete.fullName || player.shortName || player.displayName || player.fullName || 'Player';
  const jersey = athlete.jersey || player.jersey;
  const position = athlete.position?.abbreviation || athlete.position?.displayName || player.position?.abbreviation;
  return `${name}${jersey ? ` #${jersey}` : ''}${position ? ` ${position}` : ''}`;
}
function findTeamPlayerGroup(groups, teamId, fallbackIndex) {
  return groups.find(group => String(group.team?.id) === String(teamId)) || groups[fallbackIndex];
}
function playerTeamTable(label, players) {
  const headers = BASKETBALL_COLUMNS.map(column => `<th>${column.label}</th>`).join('');
  if (!players.length) return `<div class="basketball-table-wrap"><table class="basketball-stats-table"><thead><tr><th class="player-heading">${label}</th>${headers}</tr></thead><tbody><tr><td colspan="${BASKETBALL_COLUMNS.length + 1}" class="empty-stats">No ${label.toLowerCase()} available.</td></tr></tbody></table></div>`;
  const rows = players.map(player => `<tr><td class="player-name">${safeText(playerDisplayName(player))}</td>${BASKETBALL_COLUMNS.map(column => `<td>${safeText(basketballStatValue(player, column))}</td>`).join('')}</tr>`).join('');
  return `<div class="basketball-table-wrap"><table class="basketball-stats-table"><thead><tr><th class="player-heading">${label}</th>${headers}</tr></thead><tbody>${rows}</tbody></table></div>`;
}
function basketballTeamTotals(teamGroup, players, aggregateTeam) {
  const statGroups = teamGroup?.statistics || [];
  const totals = {};
  for (const column of BASKETBALL_COLUMNS) {
    let value = '—';
    const teamStat = (aggregateTeam?.statistics || []).find(stat => {
      const candidates = [stat.label, stat.name, stat.abbreviation];
      return candidates.some(candidate => column.keys.some(key => normalizedStatKey(candidate) === normalizedStatKey(key)));
    });
    if (teamStat) value = teamStat.displayValue ?? teamStat.value ?? value;
    for (const group of statGroups) {
      if (value !== '—') break;
      const names = group.names || group.keys || [];
      const labels = group.labels || [];
      const index = names.findIndex((name, i) => {
        const nameKey = normalizedStatKey(name);
        const labelKey = normalizedStatKey(labels[i]);
        return column.keys.some(key => normalizedStatKey(key) === nameKey || normalizedStatKey(key) === labelKey);
      });
      const teamValue = group.team?.stats?.[index] ?? group.team?.statistics?.[index];
      if (index >= 0 && teamValue !== undefined) { value = teamValue; break; }
    }
    if (value === '—') {
      const playerValues = players.map(player => basketballStatValue(player, column)).filter(item => item !== '—');
      if (playerValues.length && playerValues.every(item => /^\d+-\d+$/.test(String(item)))) {
        const totals = playerValues.map(item => String(item).split('-').map(Number)).reduce((sum, item) => [sum[0] + item[0], sum[1] + item[1]], [0, 0]);
        value = `${totals[0]}-${totals[1]}`;
      } else if (column.label === 'MIN' && playerValues.length && playerValues.every(item => /^\d+:\d{2}$/.test(String(item)))) {
        const seconds = playerValues.reduce((sum, item) => {
          const [minutes, remainder] = String(item).split(':').map(Number);
          return sum + minutes * 60 + remainder;
        }, 0);
        value = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
      } else if (playerValues.length && playerValues.every(item => /^[+-]?\d+(\.\d+)?$/.test(String(item)))) {
        value = String(playerValues.reduce((sum, item) => sum + Number(item), 0));
      }
    }
    totals[column.label] = value;
  }
  return totals;
}
function basketballTeamSection(teamGroup, aggregateTeams) {
  if (!teamGroup) return '';
  const players = basketballPlayers(teamGroup);
  const starters = players.filter(isStarter);
  const bench = players.filter(player => !isStarter(player));
  const aggregateTeam = aggregateTeams?.find(team => String(team.team?.id) === String(teamGroup.team?.id));
  const totals = basketballTeamTotals(teamGroup, players, aggregateTeam);
  return `<section class="basketball-team-stats"><h4>${safeText(teamGroup.team?.displayName || teamGroup.team?.name || 'Team')}</h4>${playerTeamTable('STARTERS', starters)}${playerTeamTable('BENCH', bench)}<div class="basketball-table-wrap"><table class="basketball-stats-table totals-table"><tbody><tr><th scope="row" class="player-heading">TEAM</th>${BASKETBALL_COLUMNS.map(column => `<td>${safeText(totals[column.label])}</td>`).join('')}</tr></tbody></table></div></section>`;
}
function extractBasketballPlayerStats(summary, card) {
  const groups = summary.boxscore?.players || [];
  if (!groups.length) return '<p class="empty-stats">Player stats are not available yet. They usually appear after the game begins.</p>';
  const home = findTeamPlayerGroup(groups, card.dataset.homeTeam, 1);
  const away = findTeamPlayerGroup(groups, card.dataset.awayTeam, 0);
  return [away, home].map(team => basketballTeamSection(team, summary.boxscore?.teams)).join('');
}
const SEASON_AVERAGE_KEYS = {
  MIN: 'avgMinutes', PTS: 'avgPoints', FG: 'avgFieldGoalsMade-avgFieldGoalsAttempted',
  '3PT': 'avgThreePointFieldGoalsMade-avgThreePointFieldGoalsAttempted',
  FT: 'avgFreeThrowsMade-avgFreeThrowsAttempted', REB: 'avgRebounds', AST: 'avgAssists',
  TO: 'avgTurnovers', STL: 'avgSteals', BLK: 'avgBlocks', PF: 'avgFouls'
};
function renderSeasonRosterTeam(team, players) {
  const headers = BASKETBALL_COLUMNS.map(column => `<th>${column.label}</th>`).join('');
  const rows = players.length ? players.map(player => `<tr><td class="player-name">${safeText(playerDisplayName(player))}</td>${BASKETBALL_COLUMNS.map(column => `<td>${safeText(player.averages?.[SEASON_AVERAGE_KEYS[column.label]] ?? '—')}</td>`).join('')}</tr>`).join('') : `<tr><td colspan="${BASKETBALL_COLUMNS.length + 1}" class="empty-stats">Roster averages are not available yet.</td></tr>`;
  return `<section class="basketball-team-stats"><h4>${safeText(team.displayName || team.name || 'Team')} · SEASON PER-GAME AVERAGES</h4><div class="basketball-table-wrap"><table class="basketball-stats-table"><thead><tr><th class="player-heading">ROSTER</th>${headers}</tr></thead><tbody>${rows}</tbody></table></div></section>`;
}
async function fetchRosterSeasonAverages(league, teamId) {
  const cacheKey = `${league}:${teamId}`;
  if (rosterStatsCache.has(cacheKey)) return rosterStatsCache.get(cacheKey);
  const request = (async () => {
    const rosterResponse = await fetch(`${ESPN}/basketball/${league}/teams/${teamId}/roster`);
    if (!rosterResponse.ok) throw new Error(`ESPN roster returned ${rosterResponse.status}`);
    const roster = await rosterResponse.json();
    const seasonYear = roster.season?.year;
    const athletes = roster.athletes || [];
    const players = [];
    for (let start = 0; start < athletes.length; start += 5) {
      const batch = athletes.slice(start, start + 5);
      const results = await Promise.allSettled(batch.map(async athlete => {
        const response = await fetch(`https://site.web.api.espn.com/apis/common/v3/sports/basketball/${league}/athletes/${athlete.id}/stats`);
        if (!response.ok) throw new Error(`ESPN player stats returned ${response.status}`);
        const data = await response.json();
        const averages = data.categories?.find(category => category.name === 'averages');
        const seasonStats = averages?.statistics || [];
        const row = seasonStats.find(item => item.season?.year === seasonYear && String(item.teamId) === String(teamId))
          || seasonStats.find(item => item.season?.year === seasonYear);
        return { ...athlete, averages: Object.fromEntries((averages?.names || []).map((name, index) => [name, row?.stats?.[index] ?? '—'])) };
      }));
      players.push(...results.map((result, index) => result.status === 'fulfilled' ? result.value : ({ ...batch[index], averages: {} })));
    }
    return { team: roster.team || {}, players };
  })();
  rosterStatsCache.set(cacheKey, request);
  try { return await request; }
  catch (error) { rosterStatsCache.delete(cacheKey); throw error; }
}
async function extractUpcomingBasketballRoster(card) {
  const { league, homeTeam, awayTeam } = card.dataset;
  const [home, away] = await Promise.all([
    fetchRosterSeasonAverages(league, homeTeam),
    fetchRosterSeasonAverages(league, awayTeam)
  ]);
  return [away, home].map(roster => renderSeasonRosterTeam(roster.team, roster.players)).join('');
}
const FOOTBALL_CATEGORIES = [
  { name: 'Passing', groups: ['passing'], positions: ['QB'], columns: [
    ['GP', ['gp', 'gamesplayed']], ['C/ATT', ['catt', 'completionspassingattempts']], ['YDS', ['yds', 'passingyards']], ['AVG', ['avg', 'yardsperpassattempt']], ['TD', ['td', 'passingtouchdowns']], ['INT', ['int', 'interceptions']], ['SACKS', ['sacks', 'sacked']], ['QBR', ['qbr', 'adjqbr']], ['RTG', ['rtg', 'passerrating', 'quarterbackrating']]
  ] },
  { name: 'Rushing', groups: ['rushing'], positions: ['RB', 'FB'], columns: [
    ['GP', ['gp', 'gamesplayed']], ['CAR', ['car', 'rushingattempts']], ['YDS', ['yds', 'rushingyards']], ['AVG', ['avg', 'yardsperrushattempt']], ['TD', ['td', 'rushingtouchdowns']], ['LONG', ['long', 'longrushing']]
  ] },
  { name: 'Receiving', groups: ['receiving'], positions: ['WR', 'TE'], columns: [
    ['GP', ['gp', 'gamesplayed']], ['REC', ['rec', 'receptions']], ['YDS', ['yds', 'receivingyards']], ['LONG', ['long', 'longreception']], ['TGTS', ['tgts', 'targets']]
  ] },
  { name: 'Defense', groups: ['defensive', 'interceptions', 'fumbles'], positions: ['DB', 'DE', 'DL', 'LB', 'CB', 'S', 'DT', 'NT', 'OLB', 'ILB', 'MLB', 'EDGE'], columns: [
    ['GP', ['gp', 'gamesplayed']], ['TOT', ['tot', 'totaltackles']], ['SACKS', ['sacks']], ['TFL', ['tfl', 'tacklesforloss']], ['PD', ['pd', 'passesdefended']], ['QB HTS', ['qbhts', 'qbhur', 'hurries', 'quarterbackhurries']], ['TD', ['td', 'defensivetouchdowns']], ['INT', ['int', 'interceptions']], ['FR', ['fr', 'fumblesrecovered']]
  ] },
  { name: 'Kicking', groups: ['kicking'], positions: ['PK', 'K'], columns: [
    ['GP', ['gp', 'gamesplayed']], ['FG', ['fg', 'fieldgoalsmade']], ['PCT', ['pct', 'fieldgoalpct']], ['LONG', ['long', 'longfieldgoal', 'longfieldgoalMade']], ['XP', ['xp', 'extrapointsmade']], ['PTS', ['pts', 'totalkickingpoints']]
  ] }
];
const FOOTBALL_ROSTER_CACHE = new Map();
function footballStatKey(value) { return normalizedStatKey(value); }
function footballValue(group, entry, aliases) {
  if (!group || !entry) return '—';
  const keys = group.keys || group.names || [];
  const labels = group.labels || [];
  const labelIndex = labels.findIndex(label => aliases.includes(footballStatKey(label)));
  const index = keys.findIndex(key => aliases.includes(footballStatKey(key)));
  const statIndex = labelIndex >= 0 ? labelIndex : index;
  return statIndex >= 0 ? (entry.stats?.[statIndex] ?? '—') : '—';
}
function footballTeamTotals(group, aliases) {
  if (!group) return '—';
  const totalsEntry = { stats: group.totals || [] };
  return footballValue(group, totalsEntry, aliases);
}
function footballTeamRows(teamGroup, category) {
  const statGroups = (teamGroup.statistics || []).filter(group => category.groups.includes(group.name));
  const players = new Map();
  for (const group of statGroups) {
    for (const entry of group.athletes || []) {
      const athlete = entry.athlete || {};
      const id = String(athlete.id || athlete.displayName || players.size);
      const row = players.get(id) || { athlete, values: Object.fromEntries(category.columns.map(([label]) => [label, '—'])) };
      category.columns.forEach(([label, aliases]) => {
        if (label === 'GP') { row.values[label] = '1'; return; }
        const value = footballValue(group, entry, aliases);
        if (value !== '—') row.values[label] = value;
      });
      players.set(id, row);
    }
  }
  const totals = Object.fromEntries(category.columns.map(([label, aliases]) => {
    if (label === 'GP') return [label, '1'];
    const sources = statGroups.filter(group => group.athletes?.length || group.totals?.length);
    const source = sources.find(group => footballTeamTotals(group, aliases) !== '—');
    return [label, source ? footballTeamTotals(source, aliases) : '—'];
  }));
  const orderedPlayers = [...players.values()].sort((a, b) => Number(b.values.GP || 0) - Number(a.values.GP || 0));
  return { players: orderedPlayers, totals };
}
function renderFootballCategory(category, data, seasonAverages = false) {
  const headers = category.columns.map(([label]) => `<th>${safeText(label)}</th>`).join('');
  const rows = data.players.length ? data.players.map(({ athlete, values }) => `<tr><td class="player-name">${safeText(playerDisplayName({ athlete }))}</td>${category.columns.map(([label]) => `<td>${safeText(values[label] ?? '—')}</td>`).join('')}</tr>`).join('') : `<tr><td colspan="${category.columns.length + 1}" class="empty-stats">${seasonAverages ? 'No matching players found on this roster.' : 'No player stats available.'}</td></tr>`;
  const totals = `<tr class="football-total-row"><th scope="row" class="player-heading">TEAM</th>${category.columns.map(([label]) => `<td>${safeText(data.totals[label] ?? '—')}</td>`).join('')}</tr>`;
  return `<section class="football-stat-section"><h5>${safeText(category.name)}${seasonAverages ? ' · SEASON PER-GAME' : ''}</h5><div class="basketball-table-wrap"><table class="basketball-stats-table football-stats-table"><thead><tr><th class="player-heading">PLAYER</th>${headers}</tr></thead><tbody>${rows}${totals}</tbody></table></div></section>`;
}
function renderFootballTeam(team, categories, seasonAverages = false) {
  return `<section class="football-team-stats"><h4>${safeText(team.displayName || team.name || 'Team')}</h4>${FOOTBALL_CATEGORIES.map(category => renderFootballCategory(category, categories[category.name], seasonAverages)).join('')}</section>`;
}
function extractFootballPlayerStats(summary, card) {
  const groups = summary.boxscore?.players || [];
  if (!groups.length) return '<p class="empty-stats">Football player stats are not available for this game yet.</p>';
  const home = groups.find(group => String(group.team?.id) === String(card.dataset.homeTeam));
  const away = groups.find(group => String(group.team?.id) === String(card.dataset.awayTeam));
  return [home, away].filter(Boolean).map(team => renderFootballTeam(team.team, Object.fromEntries(FOOTBALL_CATEGORIES.map(category => [category.name, footballTeamRows(team, category)])))).join('');
}
function footballAthletes(roster) {
  return (roster.athletes || []).flatMap(group => group.items || []);
}
function rosterFootballRows(players, category) {
  const matchingPlayers = players.filter(player => category.positions.includes(player.position?.abbreviation));
  const rows = matchingPlayers.map(player => {
    const stats = player.seasonStats || {};
    const values = Object.fromEntries(category.columns.map(([label, aliases]) => {
      const value = label === 'GP'
        ? player.footballAverages?.[category.name]?.GP ?? stats.GP ?? 0
        : player.footballAverages?.[category.name]?.[label] ?? aliases.map(key => stats[key]).find(item => item !== undefined && item !== null);
      return [label, value ?? '—'];
    }));
    return { athlete: player, values };
  });
  if (rows.some(row => Number(row.values.GP) > 0)) {
    for (let index = rows.length - 1; index >= 0; index--) {
      if (!(Number(rows[index].values.GP) > 0)) rows.splice(index, 1);
    }
  }
  const totals = Object.fromEntries(category.columns.map(([label]) => {
    const values = rows.map(row => String(row.values[label] ?? '—')).filter(value => value !== '—');
    if (!values.length || ['QBR', 'RTG'].includes(label)) return [label, '—'];
    if (label === 'GP') return [label, String(Math.max(...values.map(Number).filter(Number.isFinite), 0))];
    if (label === 'LONG') return [label, String(Math.max(...values.map(Number).filter(Number.isFinite)))];
    if (label === 'AVG' && category.name === 'Rushing') {
      const carries = rows.reduce((sum, row) => sum + (Number(row.values.CAR) || 0), 0);
      const yards = rows.reduce((sum, row) => sum + (Number(row.values.YDS) || 0), 0);
      return [label, carries ? (yards / carries).toFixed(1) : '—'];
    }
    if (label === 'AVG' && category.name === 'Passing') {
      const attempts = rows.reduce((sum, row) => sum + (Number(String(row.values['C/ATT']).split('/')[1]) || 0), 0);
      const yards = rows.reduce((sum, row) => sum + (Number(row.values.YDS) || 0), 0);
      return [label, attempts ? (yards / attempts).toFixed(1) : '—'];
    }
    if (label === 'PCT' && category.name === 'Kicking') {
      const made = rows.reduce((sum, row) => sum + (Number(String(row.values.FG).split('/')[0]) || 0), 0);
      const attempts = rows.reduce((sum, row) => sum + (Number(String(row.values.FG).split('/')[1]) || 0), 0);
      return [label, attempts ? ((made / attempts) * 100).toFixed(1) : '—'];
    }
    if (!values.length) return [label, '—'];
    if (values.every(value => /^\d+(\.\d+)?\/\d+(\.\d+)?$/.test(value))) {
      const sums = values.map(value => value.split('/').map(Number)).reduce((sum, value) => [sum[0] + value[0], sum[1] + value[1]], [0, 0]);
      return [label, `${sums[0].toFixed(1).replace(/\.0$/, '')}/${sums[1].toFixed(1).replace(/\.0$/, '')}`];
    }
    const numeric = values.map(value => Number(value));
    return [label, numeric.every(Number.isFinite) ? numeric.reduce((sum, value) => sum + value, 0).toFixed(1).replace(/\.0$/, '') : '—'];
  }));
  rows.sort((a, b) => Number(b.values.GP || 0) - Number(a.values.GP || 0));
  return { players: rows, totals };
}
async function fetchFootballRoster(teamId, league = 'college-football') {
  const key = `football:${league}:${teamId}`;
  if (FOOTBALL_ROSTER_CACHE.has(key)) return FOOTBALL_ROSTER_CACHE.get(key);
  const request = (async () => {
    const response = await fetch(`${ESPN}/football/${league}/teams/${teamId}/roster`, { signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error(`ESPN roster returned ${response.status}`);
    const roster = await response.json();
    const athletes = footballAthletes(roster);
    return { team: roster.team || {}, athletes };
  })();
  FOOTBALL_ROSTER_CACHE.set(key, request);
  try { return await request; }
  catch (error) { FOOTBALL_ROSTER_CACHE.delete(key); throw error; }
}
async function extractUpcomingFootballRoster(card) {
  const league = card.dataset.league === 'nfl' ? 'nfl' : 'college-football';
  const [home, away] = await Promise.all([fetchFootballRoster(card.dataset.homeTeam, league), fetchFootballRoster(card.dataset.awayTeam, league)]);
  return { rosters: [home, away], html: [home, away].map(roster => renderFootballTeam(roster.team, Object.fromEntries(FOOTBALL_CATEGORIES.map(category => [category.name, rosterFootballRows(roster.athletes, category)])), false)).join('') };
}
function extractPlayerStats(summary, card) {
  if (card.dataset.sport === 'hockey') return extractHockeyPlayerStats(summary);
  if (card.dataset.sport === 'baseball') return extractBaseballPlayerStats(summary);
  if (card.dataset.sport === 'basketball') return extractBasketballPlayerStats(summary, card);
  if (card.dataset.sport === 'football') return extractFootballPlayerStats(summary, card);
  return '<p class="empty-stats">Player stats are not available for this sport.</p>';
}
function ordinalRank(rank) {
  if (!Number.isFinite(rank)) return '—';
  const mod100 = rank % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${rank}th`;
  return `${rank}${({ 1: 'st', 2: 'nd', 3: 'rd' }[rank % 10] || 'th')}`;
}
function standingStat(entry, names) {
  const stats = entry?.stats || [];
  for (const name of names) {
    const found = stats.find(item => item.name === name);
    if (found) return found;
  }
  return {};
}
function standingNumber(entry, names, fallback = 0) {
  const value = standingStat(entry, names).value;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}
function sortStandingEntries(entries, league) {
  return [...entries].sort((a, b) => {
    const seedA = standingNumber(a, ['playoffSeed'], 999);
    const seedB = standingNumber(b, ['playoffSeed'], 999);
    if (seedA !== seedB) return seedA - seedB;
    if (league === 'nhl') {
      const ptsDiff = standingNumber(b, ['points']) - standingNumber(a, ['points']);
      if (ptsDiff) return ptsDiff;
      const gpDiff = standingNumber(a, ['gamesPlayed'], 999) - standingNumber(b, ['gamesPlayed'], 999);
      if (gpDiff) return gpDiff;
    } else {
      const pctDiff = standingNumber(b, ['winPercent']) - standingNumber(a, ['winPercent']);
      if (pctDiff) return pctDiff;
    }
    const winsDiff = standingNumber(b, ['wins']) - standingNumber(a, ['wins']);
    if (winsDiff) return winsDiff;
    return standingNumber(b, ['pointDifferential']) - standingNumber(a, ['pointDifferential']);
  });
}
async function fetchLeagueStandings(sport, league) {
  const cacheKey = `${sport}/${league}`;
  if (standingsCache.has(cacheKey)) return standingsCache.get(cacheKey);
  const promise = (async () => {
    const response = await fetch(`https://site.api.espn.com/apis/v2/sports/${sport}/${league}/standings?level=3`, { signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error(`ESPN standings returned ${response.status}`);
    return response.json();
  })();
  standingsCache.set(cacheKey, promise);
  try {
    return await promise;
  } catch (error) {
    standingsCache.delete(cacheKey);
    throw error;
  }
}
function renderStandingsTable(title, entries, league, teamId, opponentIds) {
  const columns = league === 'nhl'
    ? [
        { label: 'GP', names: ['gamesPlayed'] },
        { label: 'W', names: ['wins'] },
        { label: 'L', names: ['losses'] },
        { label: 'OTL', names: ['otLosses', 'overtimeLosses'] },
        { label: 'PTS', names: ['points'] },
        { label: 'DIFF', names: ['pointDifferential', 'pointsDiff'] },
        { label: 'STRK', names: ['streak'] }
      ]
    : league === 'baseball' || league === 'mlb'
      ? [
          { label: 'W', names: ['wins'] },
          { label: 'L', names: ['losses'] },
          { label: 'PCT', names: ['winPercent'] },
          { label: 'GB', names: ['gamesBehind'] },
          { label: 'DIFF', names: ['pointDifferential'] },
          { label: 'STRK', names: ['streak'] }
        ]
      : [
          { label: 'W', names: ['wins'] },
          { label: 'L', names: ['losses'] },
          { label: 'T', names: ['ties'] },
          { label: 'PCT', names: ['winPercent'] },
          { label: 'GB', names: ['gamesBehind'] },
          { label: 'DIFF', names: ['pointDifferential', 'differential'] },
          { label: 'STRK', names: ['streak'] }
        ];
  const rows = entries.map((entry, index) => {
    const team = entry.team || {};
    const id = String(team.id || '');
    const isFeatured = id === teamId;
    const isOpponent = !isFeatured && opponentIds.has(id);
    const logo = teamLogo(team, league);
    const name = team.shortDisplayName || team.displayName || team.name || team.abbreviation || 'Team';
    const rowClass = isFeatured ? 'standing-featured' : isOpponent ? 'standing-opponent' : '';
    const cells = columns.map(col => `<td>${safeText(standingStat(entry, col.names).displayValue ?? '—')}</td>`).join('');
    return `<tr class="${rowClass}"><td>${index + 1}</td><td><span class="standings-team">${logo ? `<img src="${safeText(logo)}" alt="" loading="lazy" />` : ''}${safeText(name)}</span></td>${cells}</tr>`;
  }).join('');
  return `<section class="standings-section"><h4>${safeText(title)}</h4><div class="standings-table-wrap"><table class="standings-table"><thead><tr><th>#</th><th>TEAM</th>${columns.map(col => `<th>${col.label}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div></section>`;
}
function renderLeagueStandings(data, card) {
  const { league, teamId, homeTeam, awayTeam } = card.dataset;
  const opponentIds = new Set([homeTeam, awayTeam].filter(id => id && id !== teamId));
  const conferences = data?.children || [];
  let teamEntry = null;
  let teamDivision = null;
  let teamConference = null;
  const conferenceEntries = [];
  const allEntries = [];

  for (const conf of conferences) {
    const divisions = conf.children?.length ? conf.children : [{ name: conf.name, standings: conf.standings }];
    const entriesInConf = [];
    for (const div of divisions) {
      const entries = div.standings?.entries || [];
      entriesInConf.push(...entries);
      allEntries.push(...entries);
      const match = entries.find(entry => String(entry.team?.id) === teamId);
      if (match) {
        teamEntry = match;
        teamDivision = { name: div.name || conf.name || 'Division', entries: sortStandingEntries(entries, league) };
        teamConference = conf;
      }
    }
    if (teamConference === conf) conferenceEntries.push(...sortStandingEntries(entriesInConf, league));
  }

  if (!teamEntry || !teamDivision) return '<p class="empty-stats">League standings are not available right now.</p>';
  const divRank = teamDivision.entries.findIndex(entry => String(entry.team?.id) === teamId) + 1;
  const confRank = conferenceEntries.findIndex(entry => String(entry.team?.id) === teamId) + 1;
  const overallEntries = [...allEntries].sort((a, b) => {
    if (league === 'nhl') {
      const ptsDiff = standingNumber(b, ['points']) - standingNumber(a, ['points']);
      if (ptsDiff) return ptsDiff;
      const gpDiff = standingNumber(a, ['gamesPlayed'], 999) - standingNumber(b, ['gamesPlayed'], 999);
      if (gpDiff) return gpDiff;
    } else {
      const pctDiff = standingNumber(b, ['winPercent']) - standingNumber(a, ['winPercent']);
      if (pctDiff) return pctDiff;
    }
    const winsDiff = standingNumber(b, ['wins']) - standingNumber(a, ['wins']);
    if (winsDiff) return winsDiff;
    return standingNumber(b, ['pointDifferential']) - standingNumber(a, ['pointDifferential']);
  });
  const overallRank = overallEntries.findIndex(entry => String(entry.team?.id) === teamId) + 1;
  const teamName = teamEntry.team?.shortDisplayName || teamEntry.team?.displayName || 'Selected team';
  const record = league === 'nhl'
    ? `${standingStat(teamEntry, ['wins']).displayValue ?? '0'}-${standingStat(teamEntry, ['losses']).displayValue ?? '0'}-${standingStat(teamEntry, ['otLosses', 'overtimeLosses']).displayValue ?? '0'} (${standingStat(teamEntry, ['points']).displayValue ?? '0'} PTS)`
    : `${standingStat(teamEntry, ['wins']).displayValue ?? '0'}-${standingStat(teamEntry, ['losses']).displayValue ?? '0'}${league === 'nfl' && standingNumber(teamEntry, ['ties']) ? `-${standingStat(teamEntry, ['ties']).displayValue}` : ''} (${standingStat(teamEntry, ['winPercent']).displayValue ?? '—'})`;

  const chips = [
    `<span class="stat-chip"><span>${safeText(teamDivision.name)}</span><b>${ordinalRank(divRank)}</b></span>`,
    teamConference?.name ? `<span class="stat-chip"><span>${safeText(teamConference.name)}</span><b>#${confRank}</b></span>` : '',
    overallRank > 0 ? `<span class="stat-chip"><span>${safeText(league.toUpperCase())} Overall</span><b>#${overallRank} of ${overallEntries.length}</b></span>` : '',
    `<span class="stat-chip"><span>${safeText(teamName)}</span><b>${safeText(record)}</b></span>`
  ].filter(Boolean).join('');

  const divSection = renderStandingsTable(teamDivision.name, teamDivision.entries, league, teamId, opponentIds);
  const confSection = conferenceEntries.length > teamDivision.entries.length
    ? renderStandingsTable(teamConference.name || `${league.toUpperCase()} Standings`, conferenceEntries, league, teamId, opponentIds)
    : '';
  return `<div class="standings-summary">${chips}</div>${divSection}${confSection}`;
}
async function fetchOpenTw(path) {
  const response = await fetch(`${OPENTW}${path}`, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`OpenTW returned HTTP ${response.status}`);
  const payload = await response.json();
  if (!payload.ok || !Array.isArray(payload.data) || !payload.data.every(item => item && typeof item === 'object' && !Array.isArray(item))) {
    throw new Error('OpenTW returned an invalid response');
  }
  return payload.data;
}
function wrestlingTeamMatches(name, teamId) {
  const normalized = String(name || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const names = teamId === '158'
    ? ['nebraska', 'nebraska cornhuskers', 'university of nebraska', 'nebraska-lincoln']
    : teamId === '2294' ? ['iowa', 'iowa hawkeyes', 'university of iowa'] : [];
  return names.includes(normalized);
}
function renderWrestlingTable(title, headers, rows) {
  if (!rows.length) return `<p class="empty-stats">No ${safeText(title.toLowerCase())} were provided by OpenTW.</p>`;
  return `<section class="basketball-team-stats"><h4>${safeText(title)}</h4><div class="basketball-table-wrap"><table class="basketball-stats-table"><thead><tr>${headers.map(header => `<th>${safeText(header)}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(value => `<td>${safeText(value ?? '—')}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;
}
async function loadWrestlingDetails(card, gamePane, playersPane, standingsPane) {
  const { tournamentId, tournamentType, tournamentQuery, teamId } = card.dataset;
  if (!tournamentId) {
    gamePane.innerHTML = '<p class="empty-stats">No verified OpenTW tournament is linked to this event.</p>';
    playersPane.innerHTML = '<p class="empty-stats">Individual wrestling results and player stats are not available for this event.</p>';
    if (standingsPane) standingsPane.innerHTML = '<p class="empty-stats">Wrestling standings are not available for this event.</p>';
    return true;
  }
  const loading = '<p class="empty-stats"><span class="refresh-spinner"></span> Loading wrestling data from OpenTW…</p>';
  [gamePane, playersPane, standingsPane].filter(Boolean).forEach(pane => { pane.innerHTML = loading; });
  const base = `/tournaments/${encodeURIComponent(tournamentType)}/${encodeURIComponent(tournamentId)}`;
  const results = await Promise.allSettled([
    fetchOpenTw(`/tournaments?query=${encodeURIComponent(tournamentQuery)}`),
    fetchOpenTw(`${base}/results`).then(groups => {
      if (!groups.every(group => Array.isArray(group.matches) && group.matches.every(match => match && typeof match === 'object'))) {
        throw new Error('OpenTW returned invalid bout results');
      }
      return groups;
    }),
    fetchOpenTw(`${base}/wrestlers`),
    fetchOpenTw(`${base}/team-scores`)
  ]);
  const [search, bouts, wrestlers, scores] = results;
  const tournament = search.status === 'fulfilled'
    ? search.value.find(item => String(item.id) === tournamentId && item.event_type === tournamentType && item.name === tournamentQuery)
    : null;
  const info = tournament
    ? `<p class="empty-stats">OpenTW: ${safeText(tournament.name)} · ${safeText(tournament.start_date)}${tournament.end_date ? ` to ${safeText(tournament.end_date)}` : ''}</p>`
    : `<p class="empty-stats">${search.status === 'rejected' ? 'OpenTW tournament search could not be loaded.' : 'The linked tournament could not be verified in OpenTW.'}</p>`;
  if (!tournament) {
    gamePane.innerHTML = info;
    playersPane.innerHTML = '<p class="empty-stats">OpenTW tournament data could not be verified. Close and reopen to retry.</p>';
    if (standingsPane) standingsPane.innerHTML = '<p class="empty-stats">OpenTW tournament data could not be verified. Close and reopen to retry.</p>';
    return false;
  }
  const failed = result => `<p class="empty-stats">${safeText(result.reason?.message || 'OpenTW could not provide this data')}. Close and reopen to retry.</p>`;
  if (bouts.status === 'fulfilled') {
    const matches = bouts.value.flatMap(group => (group.matches || []).filter(match =>
      wrestlingTeamMatches(match.winner?.team, teamId) || wrestlingTeamMatches(match.loser?.team, teamId)
    ).map(match => [match.weight_class || group.weight_class, match.round, match.winner?.name, match.loser?.name, match.result]));
    gamePane.innerHTML = info + renderWrestlingTable('Tournament bouts', ['Weight', 'Round', 'Winner', 'Loser', 'Result'], matches);
  } else gamePane.innerHTML = info + failed(bouts);
  if (wrestlers.status === 'fulfilled') {
    const entrants = wrestlers.value.filter(wrestler => wrestlingTeamMatches(wrestler.team, teamId));
    playersPane.innerHTML = renderWrestlingTable('Tournament entrants (not season roster)', ['Wrestler', 'Weight', 'Record', 'Place'],
      entrants.map(wrestler => [wrestler.name, wrestler.weight_class || wrestler.weight, wrestler.record, wrestler.placement]));
  } else playersPane.innerHTML = failed(wrestlers);
  if (standingsPane) {
    standingsPane.innerHTML = scores.status === 'fulfilled'
      ? renderWrestlingTable('Tournament team standings', ['Rank', 'Team', 'Points'], scores.value.map(score => [score.rank, score.team, score.score]))
      : failed(scores);
  }
  return results.every(result => result.status === 'fulfilled');
}
async function loadSummary(card) {
  if (card.dataset.loaded === 'true' || card.dataset.loading === 'true') return;
  card.dataset.loading = 'true';
  const gamePane = card.querySelector('[data-pane="game"]');
  const playersPane = card.querySelector('[data-pane="players"]');
  const standingsPane = card.querySelector('[data-pane="standings"]');
  const { sport, league, event } = card.dataset;
  if (sport === 'wrestling') {
    const loaded = await loadWrestlingDetails(card, gamePane, playersPane, standingsPane);
    card.dataset.loaded = String(loaded);
    card.dataset.loading = 'false';
    return;
  }
  [gamePane, playersPane].forEach(pane => { pane.innerHTML = '<p class="empty-stats"><span class="refresh-spinner"></span> Loading game stats…</p>'; });
  if (standingsPane) standingsPane.innerHTML = '<p class="empty-stats"><span class="refresh-spinner"></span> Loading standings…</p>';
  const useRosterAverages = card.dataset.state === 'pre';
  const [summaryResult, standingsResult] = await Promise.allSettled([
    fetch(`${ESPN}/${sport}/${league}/summary?event=${event}`).then(response => {
      if (!response.ok) throw new Error(`ESPN returned ${response.status}`);
      return response.json();
    }),
    fetchLeagueStandings(sport, league)
  ]);

  if (standingsPane) {
    standingsPane.innerHTML = standingsResult.status === 'fulfilled'
      ? renderLeagueStandings(standingsResult.value, card)
      : '<p class="empty-stats">Could not load standings from ESPN. Close and reopen to try again.</p>';
  }

  const summary = summaryResult.status === 'fulfilled' ? summaryResult.value : null;
  if (!summary && !useRosterAverages) {
    gamePane.innerHTML = '<p class="empty-stats">Could not load stats from ESPN. Close and reopen to try again.</p>';
    playersPane.innerHTML = '<p class="empty-stats">Could not load stats from ESPN. Close and reopen to try again.</p>';
    card.dataset.loading = 'false';
    return;
  }

  gamePane.innerHTML = summary ? extractGameStats(summary, card) : '<p class="empty-stats">Game stats are available after the game begins.</p>';
  if (useRosterAverages) {
    try {
      if (sport === 'hockey') playersPane.innerHTML = '<p class="empty-stats">Skater and goaltender stats will appear when ESPN provides game-day lineups.</p>';
      else if (sport === 'baseball') playersPane.innerHTML = '<p class="empty-stats">Batting and pitching stats will appear when ESPN provides game-day lineups.</p>';
      else if (sport === 'football') {
        const { html } = await extractUpcomingFootballRoster(card);
        playersPane.innerHTML = html;
      }
      else if (sport === 'basketball') playersPane.innerHTML = await extractUpcomingBasketballRoster(card);
      else playersPane.innerHTML = '<p class="empty-stats">Player stats are not available for this sport.</p>';
    }
    catch { playersPane.innerHTML = '<p class="empty-stats">Roster averages could not be loaded right now.</p>'; }
  } else {
    if (sport === 'volleyball') {
      const result = await extractVolleyballPlayerStats(summary, card);
      playersPane.innerHTML = result.html;
      if (result.retry) {
        card.dataset.loading = 'false';
        return;
      }
    } else playersPane.innerHTML = extractPlayerStats(summary, card);
  }
  card.dataset.loaded = 'true';
  card.dataset.loading = 'false';
}

dateInput.value = todayString();
$('#timezone-select').value = timezone;
const favoriteLeague = $('#favorite-league');
const favoriteSearch = $('#favorite-search');
const favoriteTeam = $('#favorite-team');
const favoriteAdd = $('#favorite-add');
const favoriteStatus = $('#favorite-status');
const favoriteFilter = $('#favorites-filter');
let favoriteDirectoryPromise;
let directoryTeams = [];
let directoryRequest = 0;
function showFavoriteStatus(message = '') {
  favoriteStatus.textContent = favoriteStorageError || message;
  const filterStatus = $('#favorite-filter-status');
  filterStatus.textContent = favoriteStorageError;
  filterStatus.hidden = !favoriteStorageError;
}
function renderFavoriteControls() {
  favoriteFilter.hidden = favorites.length === 0;
  if (!favorites.length) favoriteFilter.open = false;
  $('#favorite-filter-options').innerHTML = favorites.map(favorite =>
    `<label class="sport-filter-option"><input type="checkbox" data-team="${safeText(favoriteKey(favorite))}" ${favorite.selected ? 'checked' : ''} /> ${safeText(favorite.name)} (${safeText(FAVORITE_LEAGUES[favorite.league].shortLeague)})</label>`
  ).join('');
  $('#favorite-list').innerHTML = favorites.map(favorite =>
    `<li><span>${safeText(favorite.name)} (${safeText(FAVORITE_LEAGUES[favorite.league].shortLeague)})</span><button type="button" data-remove-favorite="${safeText(favoriteKey(favorite))}" aria-label="Remove ${safeText(favorite.name)} from ${safeText(FAVORITE_LEAGUES[favorite.league].shortLeague)} favorites">Remove</button></li>`
  ).join('');
  updateTeamFilter(favoriteFilter);
}
function renderFavoriteDirectory() {
  const search = favoriteSearch.value.trim().toLocaleLowerCase();
  const teams = directoryTeams.filter(team => team.name.toLocaleLowerCase().includes(search));
  const noun = favoriteLeague.value === 'pga' ? 'golfer' : 'team';
  favoriteTeam.innerHTML = `<option value="">${teams.length ? `Choose a ${noun}` : `No ${noun}s found`}</option>` +
    teams.map(team => `<option value="${safeText(team.id)}">${safeText(team.name)}</option>`).join('');
  favoriteTeam.disabled = !teams.length;
  favoriteAdd.disabled = true;
}
favoriteLeague.addEventListener('change', async () => {
  const league = favoriteLeague.value;
  const currentRequest = ++directoryRequest;
  const golfer = league === 'pga';
  $('#favorite-search-label').textContent = golfer ? 'Search golfers' : 'Search teams';
  $('#favorite-team-label').textContent = golfer ? 'Golfer' : 'Team';
  favoriteSearch.placeholder = golfer ? 'Type a golfer name' : 'Type a team name';
  directoryTeams = [];
  favoriteSearch.value = '';
  favoriteSearch.disabled = true;
  favoriteTeam.disabled = true;
  favoriteAdd.disabled = true;
  favoriteTeam.innerHTML = '<option value="">Choose a league first</option>';
  showFavoriteStatus();
  if (!Object.hasOwn(FAVORITE_LEAGUES, league)) return;
  favoriteTeam.innerHTML = `<option value="">Loading ${golfer ? 'golfers' : 'teams'}…</option>`;
  try {
    if (!favoriteDirectoryPromise) favoriteDirectoryPromise = fetch('./data/favorite-teams.json', { signal: AbortSignal.timeout(12000) })
      .then(response => {
        if (!response.ok) throw new Error(`Team directory returned HTTP ${response.status}`);
        return response.json();
      }).catch(error => {
        favoriteDirectoryPromise = null;
        throw error;
      });
    const data = await favoriteDirectoryPromise;
    const teams = data.leagues?.[league];
    if (!Array.isArray(teams) || !teams.length || teams.some(team =>
      !team || !/^\d+$/.test(team.id) || typeof team.name !== 'string' || !/^#[0-9a-f]{6}$/i.test(team.color))) {
      favoriteDirectoryPromise = null;
      throw new Error(`Invalid team directory for ${league}`);
    }
    if (currentRequest !== directoryRequest) return;
    directoryTeams = teams;
    favoriteSearch.disabled = false;
    renderFavoriteDirectory();
  } catch (error) {
    if (currentRequest !== directoryRequest) return;
    console.error('Unable to load the favorite team directory:', error);
    favoriteTeam.innerHTML = `<option value="">${golfer ? 'Golfers' : 'Teams'} unavailable</option>`;
    showFavoriteStatus('Could not load the team directory. Select the league again to retry.');
  }
});
favoriteSearch.addEventListener('input', renderFavoriteDirectory);
favoriteTeam.addEventListener('change', () => { favoriteAdd.disabled = !favoriteTeam.value; });
favoriteAdd.addEventListener('click', () => {
  const team = directoryTeams.find(item => item.id === favoriteTeam.value);
  const league = favoriteLeague.value;
  if (!team || !Object.hasOwn(FAVORITE_LEAGUES, league)) {
    showFavoriteStatus('Choose a league and a team or golfer first.');
    return;
  }
  if (favorites.some(item => item.league === league && item.id === team.id)) {
    showFavoriteStatus('This selection is already in your favorites.');
    return;
  }
  const favorite = { ...team, league, selected: true };
  favorites.push(favorite);
  visibleTeams.add(favoriteKey(favorite));
  saveFavorites();
  renderFavoriteControls();
  showFavoriteStatus(`${team.name} added to favorites.`);
  loadGames();
});
$('#favorite-list').addEventListener('click', event => {
  const button = event.target.closest('button[data-remove-favorite]');
  if (!button) return;
  const index = favorites.findIndex(item => favoriteKey(item) === button.dataset.removeFavorite);
  if (index < 0) return;
  const [removed] = favorites.splice(index, 1);
  visibleTeams.delete(favoriteKey(removed));
  saveFavorites();
  renderFavoriteControls();
  showFavoriteStatus(`${removed.name} removed from favorites.`);
  loadGames();
});
renderFavoriteControls();
showFavoriteStatus();
$('#settings-button').addEventListener('click', () => $('#settings-dialog').showModal());
$('#timezone-select').addEventListener('change', event => {
  timezone = event.target.value;
  localStorage.setItem('blieks-sideline-zone', timezone);
  loadGames();
});
dateInput.addEventListener('change', () => {
  selectedDateMode = true;
  $('#upcoming-button').hidden = false;
  loadGames();
});
$('#upcoming-button').addEventListener('click', () => {
  selectedDateMode = false;
  dateInput.value = todayString();
  $('#upcoming-button').hidden = true;
  loadGames();
});
gameList.addEventListener('toggle', event => {
  const details = event.target.closest('details.game-detail');
  if (details?.open) loadSummary(details.closest('.game-card'));
}, true);
gameList.addEventListener('click', event => {
  const button = event.target.closest('.stats-tabs button');
  if (!button) return;
  const content = button.closest('.stats-content');
  content.querySelectorAll('.stats-tabs button').forEach(item => item.classList.toggle('selected', item === button));
  content.querySelectorAll('.stats-pane').forEach(pane => pane.classList.toggle('selected', pane.dataset.pane === button.dataset.tab));
});
const teamPills = $('.team-pills');
teamPills.addEventListener('change', event => {
  const checkbox = event.target.closest('.sport-filter-option input[type="checkbox"]');
  if (!checkbox) return;
  const details = checkbox.closest('.team-filter');
  const sports = checkbox.classList.contains('select-all-sports')
    ? [...details.querySelectorAll('input[data-team]')]
    : [checkbox];
  sports.forEach(sport => {
    sport.checked = checkbox.checked;
    if (sport.checked) visibleTeams.add(sport.dataset.team);
    else visibleTeams.delete(sport.dataset.team);
  });
  if (details === favoriteFilter) {
    favorites.forEach(favorite => { favorite.selected = visibleTeams.has(favoriteKey(favorite)); });
    saveFavorites();
    showFavoriteStatus();
  }
  updateTeamFilter(details);
  renderFilteredFeed(!selectedDateMode);
});
teamPills.addEventListener('click', event => {
  const button = event.target.closest('button.team-pill');
  if (!button) return;
  const { team } = button.dataset;
  if (visibleTeams.has(team)) visibleTeams.delete(team);
  else visibleTeams.add(team);
  const active = visibleTeams.has(team);
  button.classList.toggle('active', active);
  button.setAttribute('aria-pressed', String(active));
  renderFilteredFeed(!selectedDateMode);
});
document.addEventListener('click', event => {
  if (event.target.closest('.team-filter')) return;
  teamPills.querySelectorAll('.team-filter[open]').forEach(details => { details.open = false; });
});
window.addEventListener('touchstart', event => { if (window.scrollY === 0) pullStart = event.touches[0].clientY; }, { passive: true });
window.addEventListener('touchmove', event => {
  if (pullStart === null || window.scrollY !== 0) return;
  const distance = event.touches[0].clientY - pullStart;
  if (distance > 35) $('#pull-indicator').classList.add('visible');
  if (distance > 80) $('#pull-indicator').classList.add('ready');
}, { passive: true });
window.addEventListener('touchend', () => {
  if ($('#pull-indicator').classList.contains('ready')) {
    $('#pull-indicator').innerHTML = '<span class="refresh-spinner"></span> Refreshing scores';
    loadGames().finally(() => setTimeout(() => $('#pull-indicator').classList.remove('visible', 'ready'), 600));
  } else $('#pull-indicator').classList.remove('visible', 'ready');
  pullStart = null;
}, { passive: true });
loadGames();
