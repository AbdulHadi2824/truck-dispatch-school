# Truck Dispatch School

An interactive course that takes a beginner from zero to a first carrier call: 30 study days, 34 written lessons with videos, practice drills and a call log. It is built from a private Obsidian vault of notes on a public YouTube playlist, checked against US rules.

**Status: first version.** Every page works. Written lessons 9, 15 and 18 are finished; the other 31 have their video and summary for now.

## Run it
Needs Node 22 or later.

```
npm install
npm run dev      # local site
npm test         # logic and content checks
npm run build    # what Vercel runs
```

A push to `main` updates the live site through Vercel.

## Documents

| Read this | For |
|---|---|
| [docs/product.md](docs/product.md) | Who it's for, screens, and what each one does |
| [docs/design.md](docs/design.md) | Colour, type, components and writing rules |
| [docs/content-map.md](docs/content-map.md) | Which vault note feeds which screen |
| [docs/architecture.md](docs/architecture.md) | Stack, folders, data and hosting |
| [docs/decisions.md](docs/decisions.md) | What was decided, why, and what is still open |
| [docs/roadmap.md](docs/roadmap.md) | Stages and what finishes each one |
| [design/tokens.json](design/tokens.json) | Colour tokens as `[day, night]` pairs |

Study material, not legal or tax advice.
