// A night is { date: 'YYYY-MM-DD', n: [dials, answered, conversations, followUps, trials], note }.
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const today = (now = new Date()) => iso(now);

export function lastWeek(calls, now = new Date()) {
  const from = iso(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6));
  return calls.filter((c) => c.date >= from);
}

export function shortDate(date) {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
}

const ENOUGH = 30; // below this many dials, the ratios are mostly luck

export function diagnose(calls) {
  const totals = [0, 1, 2, 3, 4].map((i) => calls.reduce((sum, c) => sum + c.n[i], 0));
  const [dials, answered, talked, , trials] = totals;
  const say = (head, advice) => ({ head, advice, totals });
  if (!dials)
    return say('Log your calls here', 'You start calling after day 30. Add each night below, and this page tells you which part to fix.');
  if (dials < ENOUGH)
    return say('Too early to tell', `Log at least ${ENOUGH} dials in a week before you change anything. You have ${dials}.`);
  if (answered / dials < 0.1)
    return say('Too few people are answering', 'Fewer than 1 in 10 pick up. Change the list or the time you call, not the script.');
  if (talked / answered < 0.3) return say('They answer, then hang up', 'Change the opener. Say who you are and ask for 30 seconds.');
  if (!trials) return say('They talk, but nobody tries you', 'Work on your offer. Send two real loads the same evening.');
  return say(
    'Your list and opener are working',
    `At least 1 in 10 answer, and ${trials}${trials === 1 ? ' carrier has' : ' carriers have'} agreed to a trial. Change one thing tomorrow and keep the rest.`,
  );
}
