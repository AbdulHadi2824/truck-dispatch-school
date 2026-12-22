import BLURB from '../../content/blurbs.json';
import D from '../../content/days.json';
import L from '../../content/lessons.json';
import TERMS from '../../content/words.json';
import TOOLS from '../../content/tools.json';
import TOPICS from '../../content/topics.json';
import WARNINGS from '../../content/warnings.json';
import w9 from '../../content/written/9.json';
import w15 from '../../content/written/15.json';
import w18 from '../../content/written/18.json';

export { BLURB, D, L, TERMS, TOOLS, TOPICS, WARNINGS };

// Full written lessons, by lesson number.
export const WRITTEN = { 9: w9, 15: w15, 18: w18 };

export const minutes = (duration) =>
  Math.max(1, Math.round(duration.split(':').reduce((total, part) => total * 60 + Number(part), 0) / 60));
