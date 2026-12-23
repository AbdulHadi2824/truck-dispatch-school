# Content map

The vault is the source of truth and is never committed here. This repository sits inside the vault folder, `C:\truck-dispatch`.

| Vault note | Holds | Feeds |
|---|---|---|
| `Guides/Daily Research Plan.md` | 30 days: watch, research, do, done when | Today, Plan by day |
| `Guides/Study Guide.md`, section 3 | 10 modules with key points and tests | Plan by topic |
| `Guides/Study Guide.md`, section 4 | 15 risks: taught, danger, instead | Warnings |
| `Guides/Study Guide.md`, section 9 | 18 terms | Flashcards |
| `Guides/Tools and Resources.md`, sections 1 to 7 | 48 tools with verdicts | Tools |
| `Transcripts/Interpretations/*.md` | 34 lessons: link, length, summary, timestamps, notes | Lesson |
| `Transcripts/Raw/*.md` | Full captions | Nothing. Never published |

## What is real in the design today
- **Read from the vault:** days, modules, risks, tools, terms, and lesson titles, lengths and links.
- **Written from the notes:** all 34 lessons. Lessons 16, 20 and 26 rest on partial captions and say so.
- **Invented for the lessons:** example companies, people and sums. Rates and costs taken from a video are marked as such.
- **Invented for practice:** loads, brokers, the rate con, the call with Ray, and logbook rows.

## Rules when importing
- Replace the teacher's name with "the video". Some sentences need rewriting by hand, not a word swap.
- Leave out course adverts, prices for the paid course and personal contact details.
- Use one number per lesson, 1 to 34, matching the vault file. The "Lec" numbers in the videos repeat and skip, so don't show them.
- Remove pointers to vault sections, such as "see section 6".

## Note shape the importer relies on
- Lessons: frontmatter `url`, `duration`; headings `In one line`, `My note`, and usually one starting `What` and ending `says`. Seven notes use `What happens`, `What they say` or `What the students say` instead.
- Timestamps look like `**[10:13] Title.** text`. Some are ranges, such as `[2:50–6:56]`.
- Days look like `- [ ] **Day 11: Title**` with `Watch`, `Research` or `Read`, `Do`, `Done when`. Day 30 also has `Attend`.
- Risks start with a red, orange or yellow circle emoji and hold a line starting `As per`, then `Danger` and `Instead`.

The importer should fail loudly when a count changes: 34 lessons, 30 days, 10 modules, 15 risks, 48 tools, 18 terms.
