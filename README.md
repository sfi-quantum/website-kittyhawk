# USS Kitty Hawk website

Static rebuild of the former WordPress site (usskittyhawk.sfi.org), using
[ELEVENTY](https://www.11ty.dev) (v3). No CMS, no database.

Built with local LLM assistance (Qwen4-3B5B-A3B-GGUF:UD-Q4_K_M, running in Claude Code).

## How to build the website

```sh
npm install
npm run build  # -> builds to _site/, which is not saved in the repository
npm start      # dev server with reload
```

## Website layout

| Path        | What                                                                          |
|-------------|-------------------------------------------------------------------            |
| `pages/`    | All web pages. Top level: home + main pages (`/about/`, `/props/...`). Subfolders: `archives/` (posts + hub), `stories/`, `media/` (stories, books, audio, Klingon sections), `events/`, `handbook/`, `props/`. Per-file permalinks keep URLs stable regardless of source location.    |
| `files/`    | All served assets, by theme: `photos/` (site images), `klingon/` (class PDFs, chant, ceremony), `audio/command-decision/` (mp3s), `fonts/` (downloadable font zips); the handbook PDF sits at the root. Copied verbatim to `_site/files/`                                                   |
| `fonts/`    | Eurostile webfont used by `styles.css`                                        |
| `_data/`    | `nav.json` (menu), `site.json` (title/footer), `eleventyComputed.js` (drafts) |
| `_includes/`| `base.njk` layout                                                             |

## How to contribute

### Style guide

The LCARS-inspired bar for the title line automatically expands and contracts to let the title fill the space, but it requires the title to fit on one line. Keep the main title less than 50 characters or so; add a subtitle using sub-heading 1 `##` if necessary.

### Creating a post
