# Design

The working design is a private Claude Design canvas named "Truck dispatch school", with four pages: Prototype, Screens, Practice drills and Design system. Its owner can share it from the canvas.

## Idea
US road signs are the design system. Each sign colour already has a job, and the app keeps it. The 30 study days are a road, and the truck's position is the progress bar.

## Colour

| Token | Day | Job |
|---|---|---|
| `sign` | `#00573f` | Navigation, main action, passed |
| `info` | `#14509c` | Links, facts, flashcard answers |
| `warn` | `#ffc72c` | Be careful, today, selected |
| `work` | `#f07d1a` | Risky advice only |
| `stop` | `#b01c2e` | Do not do it, failed check |
| `asphalt` | `#2b3133` | The road and load boards |

`bg`, `ink`, `mute`, `line` and `panel` are neutrals. Names ending in `bg` and `ink` are the tinted panel and its text colour. Night values are in [tokens.json](../design/tokens.json).

Rules:
- Colour never carries meaning alone. Add a word or a sign shape.
- Octagon = do not do it. Orange diamond = risky. Yellow diamond = be careful.
- Text on yellow and orange is always `#16211d`.

## Type
- **Overpass** (from US highway lettering): 800 for headings, 700 for controls, 400 for reading at 17px.
- **Overpass Mono**: loads and paperwork only, where digits line up.
- Nothing below 14px. Reading lines stop at about 66 characters.

## Layout and controls
- Content is at most 1200px wide. Layouts wrap by available width and work from 390px.
- Targets are at least 44px. Use real buttons, links and labelled inputs.
- Signs have a white inner border and are used for headings, the selected day and drill doors. Don't put every block in one.
- The rate con looks like canary carbon paper because the real skill is reading that document.

## Motion
- The truck drives forward when a day is finished.
- Weather falls in the Today scene and, more faintly, behind the menu bar. It never falls over reading text.
- All of it stops when the device asks for reduced motion.

## Writing
- Sentence case, plain English, short sentences. The learner may be reading in a second language.
- Buttons say what happens: "Finish day 11", "Check my marks".
- Wrong answers explain the mistake, for example "That's the rate on loaded miles only".
- Say "the video", never the teacher's name.
- Explain a job word the first time it appears, and list it under "New words in this lesson".
- Use the plain word first: "contract", then "rate con"; "empty miles", then "deadhead".
- Label video claims as claims, and put the check beside them.

## Written lessons
All 34 lessons follow one pattern, first set by lessons 9, 15 and 18:
1. Two or three sentences on what this is and why it matters.
2. Sections whose headings say the point, with short paragraphs.
3. A table where things are compared, numbered steps where order matters.
4. At least one worked example with real numbers.
5. A yellow note wherever the video is wrong, risky or incomplete.
6. A three-question quiz that explains each answer, then a link to practice.

Aim for 4 to 6 minutes of reading. Never paste transcript text.
