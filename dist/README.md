# BLIEK's Sideline

A mobile-first scoreboard for Nebraska, Iowa, and Pittsburgh Steelers fans. It includes Nebraska and Iowa football, men's and women's basketball, volleyball, and wrestling, plus Pittsburgh Steelers football. Use the Nebraska and Iowa dropdowns to choose individual sports or select or deselect all sports for a team, or toggle the Steelers filter independently. The static site is designed for GitHub Pages. Non-wrestling schedules and scores come from ESPN's public, unofficial JSON API; game summaries provide expandable team comparisons and sport-specific player box scores. The selected time zone is saved in the browser's `localStorage` and defaults to Eastern Time.

## Run locally

Serve the project over HTTP, for example with `python -m http.server 8000`, and open `http://localhost:8000`. The app is plain HTML, CSS, and JavaScript; a local server allows it to load the generated volleyball data.

## Deploy to GitHub Pages

The included workflow builds the NCAA volleyball data and publishes the static app files on pushes to `main`, weekly on Mondays at 06:17 UTC, and when manually run. In GitHub, open **Settings > Pages** and select **GitHub Actions** as the deployment source. The scheduled build updates the static data; no backend is needed.

## Favorite teams

In Settings, choose a league and search for a team or PGA golfer to add. NFL, NCAAF, NCAAM, NCAAW, WNBA, NBA, MLB, NHL, and PGA choices come from a static ESPN directory refreshed by the Pages workflow. PGA golfers are collected from completed tournament fields in the current and previous calendar years, so golfers who have not appeared in those fields may be missing. The Favorites filter lets you show or hide each selection, or select all. Additions, removals, and favorite filter selections are saved in the current browser on this device. ESPN availability and season schedules determine which games and stats are shown. PGA cards show selected golfers when ESPN lists them in the current tournament's field; use the date picker for past tournaments. Future tournament participation is not assumed. Run `node scripts/build-favorite-teams.mjs` to regenerate the directory locally.

## Data sources

- Team schedules: `site.api.espn.com/apis/site/v2/sports/{sport}/{league}/teams/{teamId}/schedule`
- College football, basketball, and volleyball scorecards show ESPN's reported top-25 ranking for either team when available. Wrestling schedules do not include rankings.
- Game summaries and box scores: `site.api.espn.com/apis/site/v2/sports/{sport}/{league}/summary?event={id}`
- Volleyball date searches also query ESPN's dated scoreboard to include games missing from team schedules. The default feed shows today's and upcoming games; use the date picker for earlier results.
- Volleyball player stats use ESPN when available. When ESPN lacks player data, the app uses a static box-score feed generated from the [NCAA API](https://ncaa-api.henrygd.me/openapi). Games are matched to ESPN by start time and both teams; unmatched games are skipped. The feed covers the current volleyball season (the previous season through July), so it is not live or a historical archive. Run `node scripts/build-volleyball-data.mjs` to regenerate it locally; set `VOLLEYBALL_SEASON` to override the season.

The configured ESPN teams are Nebraska (`football/college-football`, `basketball/mens-college-basketball`, `basketball/womens-college-basketball`, and `volleyball/womens-college-volleyball`, team ID `158`), Iowa (the same college leagues, team ID `2294`), and the Pittsburgh Steelers (`football/nfl`, team ID `23`).

Nebraska and Iowa wrestling use maintained 2026-27 schedules from the official Nebraska and Iowa athletics websites. Verified tournament links use the public [OpenTW API](https://github.com/vehbiu/opentw-api) for tournament entrants, bout results, and team standings when available. Currently the 2027 Soldier Salute and Big Ten Championships are linked; other wrestling events do not have an OpenTW link. Entrants and records are tournament-specific, not season rosters or season statistics. OpenTW data may be unavailable, including for upcoming events, and requires cross-origin access. Other sports continue to use ESPN.

These endpoints are public but undocumented by ESPN and may change. The site has no server-side proxy; ESPN availability and browser cross-origin access are required.