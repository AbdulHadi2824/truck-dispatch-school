import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const read = (f) => JSON.parse(fs.readFileSync(new URL(`../content/${f}.json`, import.meta.url), 'utf8'));
const [lessons, days, topics, warnings, words, tools, blurbs] = ['lessons', 'days', 'topics', 'warnings', 'words', 'tools', 'blurbs'].map(
  read,
);

test('counts match the vault', () => {
  assert.equal(Object.keys(lessons).length, 34);
  assert.equal(Object.keys(blurbs).length, 34);
  assert.deepEqual(
    [days, topics, warnings, words, tools].map((x) => x.length),
    [30, 10, 15, 18, 48],
  );
});

test('every lesson has a title, length, summary and its own video', () => {
  for (const l of Object.values(lessons)) {
    assert.ok(l.t && l.x && /^\d+(:\d\d)+$/.test(l.d), l.l);
    assert.match(l.u, /^https:\/\/(www\.youtube\.com\/watch\?v=|youtu\.be\/)[\w-]{11}/);
  }
  assert.equal(new Set(Object.values(lessons).map((l) => l.u)).size, 34);
});

test('days, topics and warnings are complete and point at real lessons', () => {
  for (const d of days) assert.ok(d.t && d.do && d.f && d.wt, `day ${d.n}`);
  for (const w of warnings) assert.ok(w.a && w.d && w.i && ['stop', 'risky', 'care'].includes(w.lv), w.t);
  for (const x of [...days, ...topics, ...warnings]) for (const n of x.v) assert.ok(lessons[n], `lesson ${n}`);
});

test('written lessons are well formed', () => {
  const drills = ['pick-a-load', 'check-a-broker', 'check-a-contract', 'practise-a-call', 'flashcards'];
  const files = fs.readdirSync(new URL('../content/written', import.meta.url));
  assert.equal(files.length, 34, 'every lesson needs a written version');
  for (const f of files) {
    const w = read(`written/${f.replace('.json', '')}`);
    for (const x of w.words)
      assert.ok(
        words.some(([term]) => term === x),
        `${f}: ${x}`,
      );
    const length = lessons[f.replace('.json', '')].d.split(':').reduce((a, b) => a * 60 + Number(b), 0);
    for (const [label, , seconds, , level] of w.marks) {
      assert.ok(['ok', 'care', 'stop'].includes(level), `${f}: ${level}`);
      assert.equal(label.split(':').reduce((a, b) => a * 60 + Number(b), 0), seconds, f);
      assert.ok(seconds < length, `${f}: ${label} is after the end of the video`);
    }
    for (const [head, rows] of w.blocks.filter(([t]) => t === 't').map(([, h, r]) => [h, r]))
      assert.ok(head.length === 3 && rows.every((r) => r.length === 3), `${f}: tables need three columns`);
    assert.equal(w.quiz.length, 3, f);
    for (const [, options, answer, why] of w.quiz) assert.ok(options[answer] && why, f);
    assert.ok(
      w.blocks.every(([t]) => ['h', 'p', 'l', 'o', 't', 'x', 'c', 'post'].includes(t)),
      f,
    );
    assert.ok(drills.includes(w.next[2]), f);
  }
});
