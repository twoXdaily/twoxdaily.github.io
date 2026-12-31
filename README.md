# twoxdaily.com

The twoXdaily website: streams, the episode guide, the FAQ and About. Plain HTML and CSS, no build step, hosted on GitHub Pages at twoxdaily.com.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `streams.html` | Streams: the two shows, Up next, this season, what we play |
| `episodes.html` | Episode guide for the Tuesday saga |
| `waggle.html` | The Waggle: how it picks the next Throwback Thursday game, and the games in the comb |
| `faq.html` | FAQ |
| `about.html` | About |
| `404.html` | Page not found |
| `obs/waggle.html` | The Waggle stream scene, for OBS only (not linked from the site, hidden from search) |

## Links

- **Pages are linked without `.html`:** `/streams`, `/episodes`, `/faq`, `/about` and `/` for Home. GitHub Pages serves `streams.html` at `/streams`, and the old `.html` addresses still work. Canonical tags use the short addresses. Because the links start with `/`, open the site through a local server (or twoxdaily.com) to click around, not straight from the files.
- **Links to other sites** (YouTube, X) open in a new tab: `target="_blank" rel="noopener"`, plus `<span class="sr-only"> (opens in a new tab)</span>` inside the link (or the same words at the end of its `aria-label`) so screen readers say so. The email link opens the mail app as usual.

## Keeping it current

- **After each saga stream:** in `episodes.html`, add the recap and point the link at the stream's video, then add the next episode as Next up. Only the next episode is listed ahead of time.
- **Each week:** in `streams.html`, update the two Up next rows (date, title, badge) to the next Tuesday and Thursday. Rows whose stream has passed hide themselves, so an old date never shows.
- **Saga names:** each saga row in the This season list (`streams.html`) gets its name (`Ep. N: Name`, like the episode guide, with the show line `The saga · Valheim`) only once it has aired or is next up. Later rows stay `Valheim · Ep. N` until Sarah names them. Streams that have aired grey out on their own: `site.js` adds `tx-season__stream--done` 4 hours after the start,.
- **Home:** after each saga stream, update the Latest stream card on `index.html`: the episode, a one-line recap with the next episode's date, and the link to its video. Also update the two Up next rows in the Stream schedule card to the next Tuesday and Thursday, with each stream's reminder link. Rows whose stream has passed hide themselves.
- **Throwback Thursday's card:** it always shows two games: Up next and Last played. Every Thursday opens with the Waggle (Sarah, Dec 12, 2026), so after each Thursday stream, that stream's game moves down to Last played (with its date, and its Watch the highlights link once they're up), and Up next reads "The Waggle's pick" with the next Thursday's date, since the game is picked live. Cuphead (Dec 17) was the last game picked ahead; the Waggle picks from Dec 31. Do the same for the Thursday Up next row ("The Waggle's pick"); the season list's later Thursdays already say "The Waggle's pick". A beaten game comes out of `obs/waggle-games.js`; a rage-quit one stays in.
- **Each stream's reminder link:** once a stream is scheduled in YouTube Studio, point its Get a reminder links at its watch page (it has YouTube's Notify me button): Up next in `streams.html`, Throwback Thursday's card (its Up next note, for Thursday streams), plus Home's stream card and the episode guide for saga episodes. After the stream, the same link plays the replay.
- **After each stream's highlights go up on YouTube:** add a Watch the highlights link to that stream's row in the This season list (`<a class="tx-season__watch" …>Watch the highlights</a>`, last in the row). Past streams on the schedule link to their highlights, not the whole stream (Sarah, Dec 12, 2026). Rows wait for the highlights: no link until they're up.
- **The Waggle (`obs/`):** the Throwback Thursday game picker, hosted here so OBS can load it by URL: a Browser source with the URL `https://twoxdaily.com/obs/waggle.html`, Width 1920, Height 1080, **Control audio via OBS** ticked for its sounds. Its games are in `obs/waggle-games.js`, one per line, with `//` parking a game (a game keeps its cell until it's beaten, the one being played included; a rage-quit game stays in). After changing the list, bump the `?v=` on `waggle-games.js` in `obs/waggle.html`, then use the source's **Refresh cache of current page** in OBS. Its cells use flat honey, not the honey photo, until the honey art rights are confirmed. **Picking the comb:** in OBS, right-click the source › Interact, press P, tick the games for this Waggle (at least 2), then Done. The ticks are saved in OBS; the picker opens only before the Waggle starts. **The pool** is the 12 games Sarah locked in on Dec 12, 2026: a game stays in the comb until it's beaten (the one being played too), and "A DOS classic" stays in always. Each game's streaming rules are in the game list. `waggle.html` shows the same list as its comb, with a Try the Waggle button that runs it in the browser just for fun (nothing is saved or counted), so a change to `obs/waggle-games.js` shows there too (bump its `?v=` in `waggle.html` as well).
- **Top menu (Dec 12, 2026):** five links (Streams, Episode guide, The Waggle, FAQ, About) fit on one line from 930px, so `site.css` switches to the phone menu under 1,000px. Check the fit before adding a sixth.
- **When `site.css` or `components.css` changes:** bump the `?v=` on that stylesheet's link in every page, so browsers load the new file right away instead of a cached copy.
- **When the Discord opens:** in every page's footer, turn `<span class="tx-footer__soon">Discord · coming soon</span>` into a link (`tx-footer__link`, opening in a new tab like YouTube and X).

## Design

Built from the twoXdaily Design System. `assets/css/tokens.css` and `assets/css/components.css` are copies of the design system's files; change them there first, then copy them here. `assets/css/site.css` holds the page layout and runs the phone rules under 720px.

Fonts (Rubik, Silkscreen, Space Mono) are bundled in `assets/fonts` under the SIL Open Font License. The site loads nothing from other sites: no analytics, no cookies, no trackers.
