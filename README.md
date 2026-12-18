# BLIEK's Sideline

A mobile-first scoreboard for Nebraska, Iowa, and Pittsburgh Steelers fans. It includes Nebraska and Iowa football, men's and women's basketball, volleyball, and wrestling, plus Pittsburgh Steelers football. Use the Nebraska and Iowa dropdowns to choose individual sports or select or deselect all sports for a team, or toggle the Steelers filter independently. The static site is designed for GitHub Pages. Schedules and scores come from ESPN's public, unofficial JSON API; game summaries provide expandable team comparisons and sport-specific player box scores. The selected time zone is saved in the browser's `localStorage` and defaults to Eastern Time.

## Run locally

Open `index.html` in a browser. The app is plain HTML, CSS, and JavaScript and needs no build step or local server.

## Deploy to GitHub Pages

The included workflow publishes the static app files on pushes to `main`. In GitHub, open **Settings > Pages** and select **GitHub Actions** as the deployment source.

## Data sources

- Team schedules: `site.api.espn.com/apis/site/v2/sports/{sport}/{league}/teams/{teamId}/schedule`
- Game summaries and box scores: `site.api.espn.com/apis/site/v2/sports/{sport}/{league}/summary?event={id}`

The configured ESPN teams are Nebraska (`football/college-football`, `basketball/mens-college-basketball`, `basketball/womens-college-basketball`, and `volleyball/womens-college-volleyball`, team ID `158`), Iowa (the same college leagues, team ID `2294`), and the Pittsburgh Steelers (`football/nfl`, team ID `23`).

Nebraska and Iowa wrestling use maintained 2026-27 schedules from the official Nebraska and Iowa athletics websites. The app includes dual meets and major tournaments, but individual wrestling results, detailed match stats, standings, and live bout tracking are not available.

These endpoints are public but undocumented by ESPN and may change. The site has no server-side proxy; ESPN availability and browser cross-origin access are required.