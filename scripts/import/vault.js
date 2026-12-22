// Reads the private vault and writes content/*.json.
// Usage: npm run import -- [vault folder]   (default: the folder above this repository)
// Wording rules live in scripts/import/private.json, which is never committed.
// Written lessons (content/written) and blurbs are edited by hand and never touched here.
import fs from 'node:fs';
import path from 'node:path';

const REPO = path.resolve(import.meta.dirname, '../..');
const VAULT = path.resolve(process.argv[2] || path.join(REPO, '..'));
const PRIVATE = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'private.json'), 'utf8'));
const rd = (f) => fs.readFileSync(path.join(VAULT, f), 'utf8').replace(/\r/g, '');
const clean = (s) =>
  s
    .replace(/\[\[[^\]|]*?\\?\|([^\]]*)\]\]/g, '$1')
    .replace(/\[\[([^\]]*)\]\]/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\*\*|\*|`/g, '')
    .replace(/\\\|/g, '|')
    .trim();
const links = (s) => [...s.matchAll(/\[\[(\d\d) - ([^\]|]*)\|([^\]]*)\]\]/g)].map((m) => +m[1]);
// lessons
const KEEP = /^(US|LLC|MC|DAT|Motus|Doft|W-9|States|I)$/;
const sc = (t) =>
  t
    .split(' ')
    .map((w, i) => (i === 0 || (KEEP.test(w) && w !== 'States') ? w : w.toLowerCase()))
    .join(' ');
const LESSONS = {};
for (const f of fs.readdirSync(path.join(VAULT, 'Transcripts/Interpretations'))) {
  const t = rd('Transcripts/Interpretations/' + f);
  const g = (k) => (t.match(new RegExp('^' + k + ': "?([^"\\n]*)"?', 'm')) || [])[1] || '';
  LESSONS[+f.slice(0, 2)] = {
    t: sc(f.slice(5, -3)),
    l: 'Lesson ' + +f.slice(0, 2),
    u: g('url'),
    d: g('duration'),
    x: clean(t.split('## In one line\n')[1].split('\n## ')[0]),
  };
}
Object.assign(LESSONS[26], { t: 'How deals get closed' });
Object.assign(LESSONS[33], { t: 'A cheap DAT offer' });
Object.assign(LESSONS[3], { t: 'The whole business in one video' });
Object.assign(LESSONS[34], { t: 'Should you start in winter?' });
Object.assign(LESSONS[30], { t: 'What four students learned' });
// days
const DAYS = [];
let wk = '';
for (const b of rd('Guides/Daily Research Plan.md').split('\n')) {
  let m;
  if ((m = b.match(/^## Week (\d): (.*)/))) {
    wk = [+m[1], m[2]];
  } else if (/^## /.test(b)) wk = '';
  else if ((m = b.match(/^- \[ \] \*\*Day (\d+): (.*)\*\*/))) DAYS.push({ n: +m[1], w: wk[0], wt: wk[1], t: m[2], v: [] });
  else if (wk && (m = b.match(/^  - (Watch|Research|Read|Done when|Do|Attend)[^:]*:? (.*)/))) {
    const d = DAYS[DAYS.length - 1];
    if (m[1] == 'Watch') d.v = links(m[2]);
    else if (m[1] == 'Do') d.do = clean(m[2]);
    else if (m[1] == 'Done when') d.f = clean(m[2]);
    else if (m[1] == 'Attend') d.do += '. Attend ' + clean(m[2]);
    else d.r = (m[1] == 'Read' ? 'Read ' : '') + clean(m[2]);
  }
}
// modules + risks
const sg = rd('Guides/Study Guide.md');
const MODS = [...sg.matchAll(/### Module (\d+): (.*)\n([\s\S]*?)(?=\n### |\n## )/g)].map((m) => ({
  n: +m[1],
  t: m[2],
  v: links((m[3].match(/\*\*Watch:\*\*.*/) || [''])[0]),
  k: [...m[3].matchAll(/^(?:- |\d\. )(.*)/gm)].map((x) => clean(x[1])),
  q: clean((m[3].match(/\*\*Test:\*\* (.*)/) || ['', ''])[1]),
}));
const LV = { '🔴': 'stop', '🟠': 'risky', '🟡': 'care' };
const RISKS = [...sg.matchAll(/### (🔴|🟠|🟡) (.*)\n([\s\S]*?)(?=\n### |\n## )/gu)].map((m) => {
  const g = (k) => clean((m[3].match(new RegExp('\\*\\*' + k + '[^:]*(?:\\([^\\n]*?\\)\\)?)?:?(?:\\*\\*)?:? ?(.*)')) || ['', ''])[1]);
  const line = (k) => m[3].split('\n').find((x) => x.startsWith('**' + k)) || '';
  const body = (k) => clean(line(k).replace(/^\*\*[^*]*\*\*( \((?:\[\[[^\]]*\]\](?:, )?)+\))?:?\s*/, ''));
  return { lv: LV[m[1]], t: m[2], v: links(line('As per')), a: body('As per'), d: body('Danger'), i: body('Instead') };
});
const TERMS = [
  ...sg
    .split('## 9. Glossary')[1]
    .split('## 10')[0]
    .matchAll(/^\| \*\*(.*?)\*\* \| (.*) \|/gm),
].map((m) => [m[1], clean(m[2])]);
// tools
const TOOLS = [];
let sec = '';
for (const l of rd('Guides/Tools and Resources.md').split('\n')) {
  let m;
  if ((m = l.match(/^## (\d)\. (.*)/))) {
    sec = +m[1] <= 7 ? m[2] : '';
    continue;
  }
  if (!sec || !l.startsWith('| **')) continue;
  const c = l
    .replace(/\\\|/g, '¦')
    .split('|')
    .slice(1, -1)
    .map((x) => x.replace(/¦/g, '|'));
  const vv = c[4].trim();
  const lv = /⛔/.test(vv) && !/✅/.test(vv) ? 'stop' : /⚠️|⛔/.test(vv) ? 'care' : /✅/.test(vv) ? 'go' : 'care';
  TOOLS.push({
    s: sec,
    t: clean(c[0]),
    f: clean(c[1]),
    u: (c[2].match(/\((https[^)]*)\)/) || [])[1] || '',
    lv,
    n: clean(vv.replace(/[✅⚠️⛔]/gu, '')).replace(/^[\s,]+/, ''),
  });
}

const RULES = PRIVATE.rules.map((r) => [new RegExp(r.find, r.flags), r.replace]);
const reword = (x) => {
  if (typeof x === 'string') return RULES.reduce((t, [find, to]) => t.replace(find, to), x).trim();
  if (Array.isArray(x)) return x.map(reword);
  if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'u' ? v : reword(v)]));
  return x;
};

const output = { lessons: LESSONS, days: DAYS, topics: MODS, warnings: RISKS, words: TERMS, tools: TOOLS };
const expected = { lessons: 34, days: 30, topics: 10, warnings: 15, words: 18, tools: 48 };
const names = new RegExp(PRIVATE.names.join('|'), 'i');

for (const [name, data] of Object.entries(output)) {
  const clean = reword(data);
  const text = `${JSON.stringify(clean, null, 1)}\n`;
  const count = Object.keys(clean).length;
  if (count !== expected[name]) throw new Error(`${name}: found ${count}, expected ${expected[name]}. Nothing more was written.`);
  if (names.test(text)) throw new Error(`${name}: a private name is still in the text. Add a rule to private.json.`);
  fs.writeFileSync(path.join(REPO, 'content', `${name}.json`), text);
  console.log(`${name}: ${count}`);
}
