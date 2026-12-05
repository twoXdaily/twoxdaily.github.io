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

## Keeping it current

- **After each saga stream:** in `episodes.html`, add the recap and point the link at the stream's video, then add the next episode as Next up. Only the next episode is listed ahead of time.
- **Each week:** in `streams.html`, update the two Up next rows (date, title, badge) to the next Tuesday and Thursday. Rows whose stream has passed hide themselves, so an old date never shows.
- **Home:** the First stream card on `index.html` becomes a Latest stream card after Dec 8.
- **When `site.css` changes:** bump the `?v=` date on the stylesheet link in every page, so browsers load the new file right away instead of a cached copy.

## Design

Built from the twoXdaily Design System. `assets/css/tokens.css` and `assets/css/components.css` are copies of the design system's files; change them there first, then copy them here. `assets/css/site.css` holds the page layout and runs the phone rules under 720px.

Fonts (Rubik, Silkscreen, Space Mono) are bundled in `assets/fonts` under the SIL Open Font License. The site loads nothing from other sites: no analytics, no cookies, no trackers.
