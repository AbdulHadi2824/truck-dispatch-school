const KEY = 'truck-dispatch-school';

export const EMPTY = {
  version: 1,
  daysDone: [],
  ticks: {},
  lessonsFinished: [],
  topicsPassed: [],
  cards: { s: [], w: [] },
  calls: [],
  night: false,
  season: 'auto',
};

const numbers = (x) => (Array.isArray(x) ? x.filter(Number.isInteger) : []);

// Anything missing or damaged falls back to its empty value, so a bad save can't break the app.
export function clean(saved) {
  if (!saved || typeof saved !== 'object' || saved.version !== 1) return EMPTY;
  return {
    version: 1,
    daysDone: numbers(saved.daysDone),
    ticks: saved.ticks && typeof saved.ticks === 'object' ? saved.ticks : {},
    lessonsFinished: numbers(saved.lessonsFinished),
    topicsPassed: numbers(saved.topicsPassed),
    cards: { s: numbers(saved.cards?.s), w: numbers(saved.cards?.w) },
    calls: Array.isArray(saved.calls)
      ? saved.calls.filter((c) => typeof c?.date === 'string' && Array.isArray(c.n) && c.n.length === 5 && c.n.every(Number.isFinite))
      : [],
    night: saved.night === true,
    season: typeof saved.season === 'string' ? saved.season : 'auto',
  };
}

export function load() {
  try {
    return clean(JSON.parse(localStorage.getItem(KEY)));
  } catch {
    return EMPTY;
  }
}

export function save(progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

export function watch(onChange) {
  const listen = (e) => e.key === KEY && onChange(load());
  window.addEventListener('storage', listen);
  return () => window.removeEventListener('storage', listen);
}

export const toggle = (list, item) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);

export const currentDay = (days, done) => (days.find((d) => !done.includes(d.n)) ?? days[days.length - 1]).n;

// First unfinished lesson from today's plan onwards, then any unfinished lesson, then lesson 1.
export function nextLesson(days, day, finished, total) {
  const planned = days.slice(day - 1).flatMap((d) => d.v);
  const all = Array.from({ length: total }, (_, i) => i + 1);
  return [...planned, ...all].find((n) => !finished.includes(n)) ?? 1;
}
