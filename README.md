# USS Kitty Hawk website

Static rebuild of the former WordPress site (usskittyhawk.sfi.org), using
[ELEVENTY](https://www.11ty.dev) (v3). No CMS, no database.

## Build

```sh
npm install
npm start      # dev server with reload
npm run build  # -> _site/
```

## Layout

| Path        | What                                                              |
|-------------|-------------------------------------------------------------------|
| `pages/`    | All web pages. Top level: home + main pages (`/about/`, `/props/...`). Subfolders: `archives/` (posts + hub), `stories/`, `media/` (stories, books, audio, Klingon sections), `events/`, `handbook/`, `props/`. Per-file permalinks keep URLs stable regardless of source location |
| `files/`    | All served assets, by theme: `photos/` (site images), `klingon/` (class PDFs, chant, ceremony), `audio/command-decision/` (mp3s), `fonts/` (downloadable font zips); the handbook PDF sits at the root. Copied verbatim to `_site/files/` |
| `media/`    | Unserved originals only (Klingon source video + Jme 2017 photo) — not copied to `_site` |
| `fonts/`    | Eurostile webfont used by `styles.css`                            |
| `_data/`    | `nav.json` (menu), `site.json` (title/footer), `eleventyComputed.js` (drafts) |
| `_includes/`| `base.njk` layout                                                  |

Permalinks are declared per-file in front matter and mirror the old site, e.g.
`/archives/volunteer/unc-tv/2010s/`.

## Provenance / regeneration

Content was extracted from `../2025-04-19_kittyhawk-website-dump.xml`
(WordPress export) plus a Wayback Machine dump, by the scripts in
`../tools/` (`extract_wxr.py`, `manifest_html.py`, `extract_html.py`,
`rewrite.py`). Text is preserved verbatim; only markup was converted
(HTML → Markdown) and image/link URLs rewritten.

## Notes

- Pages with `draft: true` in front matter are WordPress drafts kept for
  review; they never render (see `_data/eleventyComputed.js`).
- `pages/events/` content dates from the 2025 season (the export's snapshot).
- Legacy pages carry a handful of dead links to flat-site sections that were
  never archived (`/charity`, `/fun`, `/wrightstuff`); links were flattened
  to text. `comments.html` now points at the club's email.
- `files/photos/` is ~200 MB of originals; consider generating resized copies
  later if the host has size limits.