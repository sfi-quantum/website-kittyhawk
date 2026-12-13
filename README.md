# USS Kitty Hawk website

Static rebuild of the former WordPress site (usskittyhawk.sfi.org), using
[ELEVENTY](https://www.11ty.dev) (v3). No CMS, no database.

## Build

```sh
npm install
npm run build  # -> builds to _site/, which is not saved in the repository
npm start      # dev server with reload
```

## Layout

| Path        | What                                                                          |
|-------------|-------------------------------------------------------------------            |
| `pages/`    | All web pages. Top level: home + main pages (`/about/`, `/props/...`). Subfolders: `archives/` (posts + hub), `stories/`, `media/` (stories, books, audio, Klingon sections), `events/`, `handbook/`, `props/`. Per-file permalinks keep URLs stable regardless of source location.    |
| `files/`    | All served assets, by theme: `photos/` (site images), `klingon/` (class PDFs, chant, ceremony), `audio/command-decision/` (mp3s), `fonts/` (downloadable font zips); the handbook PDF sits at the root. Copied verbatim to `_site/files/`                                                   |
| `fonts/`    | Eurostile webfont used by `styles.css`                                        |
| `_data/`    | `nav.json` (menu), `site.json` (title/footer), `eleventyComputed.js` (drafts) |
| `_includes/`| `base.njk` layout                                                             |
