import BLURB from '../../content/blurbs.json';
import D from '../../content/days.json';
import L from '../../content/lessons.json';
import TERMS from '../../content/words.json';
import TOOLS from '../../content/tools.json';
import TOPICS from '../../content/topics.json';
import WARNINGS from '../../content/warnings.json';

export { BLURB, D, L, TERMS, TOOLS, TOPICS, WARNINGS };

// Full written lessons, by lesson number. Every file in content/written is picked up by itself.
export const WRITTEN = Object.fromEntries(
  Object.entries(import.meta.glob('../../content/written/*.json', { eager: true, import: 'default' })).map(
    ([path, lesson]) => [Number(path.match(/(\d+)\.json$/)[1]), lesson],
  ),
);

export const minutes = (duration) =>
  Math.max(1, Math.round(duration.split(':').reduce((total, part) => total * 60 + Number(part), 0) / 60));
