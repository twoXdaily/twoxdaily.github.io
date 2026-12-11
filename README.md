# twoxdaily.com

The twoXdaily website: streams, the episode guide, the FAQ and About. Plain HTML and CSS, no build step, hosted on GitHub Pages at twoxdaily.com.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `streams.html` | Streams: the two shows, Up next, this season, what we play |
| `episodes.html` | Episode guide for the Tuesday saga |
| `faq.html` | FAQ |
| `about.html` | About |
| `404.html` | Page not found |

## Links

- **Pages are linked without `.html`:** `/streams`, `/episodes`, `/faq`, `/about` and `/` for Home. GitHub Pages serves `streams.html` at `/streams`, and the old `.html` addresses still work. Canonical tags use the short addresses. Because the links start with `/`, open the site through a local server (or twoxdaily.com) to click around, not straight from the files.
- **Links to other sites** (YouTube, X) open in a new tab: `target="_blank" rel="noopener"`, plus `<span class="sr-only"> (opens in a new tab)</span>` inside the link (or the same words at the end of its `aria-label`) so screen readers say so. The email link opens the mail app as usual.

## Keeping it current

- **After each saga stream:** in `episodes.html`, add the recap and point the link at the stream's video, then add the next episode as Next up. Only the next episode is listed ahead of time.
- **Each week:** in `streams.html`, update the two Up next rows (date, title, badge) to the next Tuesday and Thursday. Rows whose stream has passed hide themselves, so an old date never shows.
- **Saga names:** each saga row in the This season list (`streams.html`) gets its name (`Ep. N: Name`, like the episode guide, with the show line `The saga · Valheim`) only once it has aired or is next up. Later rows stay `Valheim · Ep. N` until Sarah names them. Streams that have aired grey out on their own: `site.js` adds `tx-season__stream--done` 4 hours after the start.
- **Home:** after each saga stream, update the Latest stream card on `index.html`: the episode, a one-line recap with the next episode's date, and the link to its video.
- **Throwback Thursday's game:** Cuphead from Dec 17 (Wayward Souls was Dec 10). When it's beaten and the Waggle picks the next game, put the new name on the Thursday card in `streams.html` (Now playing), the Up next row and the season list.
- **Each stream's reminder link:** once a stream is scheduled in YouTube Studio, point its Get a reminder links at its watch page (it has YouTube's Notify me button): Up next in `streams.html`, plus Home's stream card and the episode guide for saga episodes. After the stream, the same link plays the replay.
- **When `site.css` or `components.css` changes:** bump the `?v=` on that stylesheet's link in every page, so browsers load the new file right away instead of a cached copy.
- **When the Discord opens:** in every page's footer, turn `<span class="tx-footer__soon">Discord · coming soon</span>` into a link (`tx-footer__link`, opening in a new tab like YouTube and X).

## Design

Built from the twoXdaily Design System. `assets/css/tokens.css` and `assets/css/components.css` are copies of the design system's files; change them there first, then copy them here. `assets/css/site.css` holds the page layout and runs the phone rules under 720px.

Fonts (Rubik, Silkscreen, Space Mono) are bundled in `assets/fonts` under the SIL Open Font License. The site loads nothing from other sites: no analytics, no cookies, no trackers.
