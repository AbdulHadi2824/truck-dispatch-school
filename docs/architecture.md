# Architecture

## Stack
- **Vite, React and JavaScript.** Pages were ported from the approved design. Logic that can be wrong lives in `src/lib` as plain functions with tests.
- **A static website on Vercel.** No server or database. See [Hosting](#hosting).
- **Progress in the browser** (`localStorage`, key `truck-dispatch-school`). It does not follow the learner to another device.
- **A real address for every page**, so the browser back button and shared links work.
- **Content as JSON** in `content/`. The app never reads the vault.
- **YouTube loads only after the learner presses play**, from the `youtube-nocookie.com` address.

## Folders
```
content/          JSON the site shows
  written/        full written lessons, edited by hand
  blurbs.json     one-line menu descriptions, edited by hand
design/           colour tokens
scripts/import/   vault to JSON
src/
  App.jsx         header, addresses, footer, saved progress
  pages/          Today, Lessons, Lesson, Plan, Practice, Warnings, Tools, CallLog
  drills/         PickLoad, CheckBroker, CheckContract, PractiseCall, Flashcards
  ui/             shared styles, Video, Weather
  lib/            time zones, rates, call log advice, seasons, progress, content
tests/
```

## Addresses
| Address | Page |
|---|---|
| `/` | Today: the first unfinished day |
| `/day/12` | Any day, opened from Plan |
| `/lessons`, `/lessons/15` | Main menu, one lesson |
| `/plan`, `/practice`, `/practice/pick-a-load` | Plan, practice home, one drill |
| `/warnings`, `/tools`, `/calls` | Warnings, tools, call log |

## Add or change a written lesson
1. Edit `content/written/N.json`, or copy an existing file to a new number.
2. Fill in `intro`, `words` (must exist in `words.json`), `marks`, `blocks`, `quiz` and `next`.
3. Run `npm test`. Files in that folder are picked up by themselves; the test checks terms, timestamps, tables and quiz length.

Blocks are `[type, ...]`: `h` heading, `p` paragraph, `l` list, `o` numbered steps, `t` table, `x` example, `c` caution, `post` the interactive load posting.

A mark is `[time, title, seconds, what the video says, "ok" | "care" | "stop", our check]`.

## Update from the vault
`npm run import` rebuilds lessons, days, topics, warnings, words and tools. It stops if a count changes or a private name is left in the text. Its wording rules are in `scripts/import/private.json`, which git ignores, so it runs only on the owner's computer.

## Hosting
Vercel terms and limits were checked on 2026-12-23.

The owner's Vercel project must be connected to this repository. A push to `main` updates the live site, and a push to another branch gets its own preview link.

`vercel.json` sets the framework, build command and output folder, so the project's own settings don't matter.

- **Deep links:** the app is one page, so `vercel.json` must send every address to it:
  ```json
  { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
  ```
- **Cost:** the Hobby plan is free, with 100 GB of transfer a month. Videos play from YouTube, so they don't count towards it.
- **Limit on use:** the [terms](https://vercel.com/legal/terms) allow Hobby only for "personal or non-commercial use". Selling access or running ads would need a paid plan or another host.
- **Visibility:** the site is public to anyone with the address.
