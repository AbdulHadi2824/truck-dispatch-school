// All times are minutes after midnight.
const wrap = (m) => ((m % 1440) + 1440) % 1440;

export function clock(minutes) {
  const m = wrap(minutes);
  const h = Math.floor(m / 60);
  return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')}${h < 12 ? ' am' : ' pm'}`;
}

function offset(date, timeZone) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  }).formatToParts(date);
  const p = Object.fromEntries(parts.map((x) => [x.type, Number(x.value)]));
  const minute = Math.floor(date.getTime() / 60000);
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) / 60000 - minute;
}

// How far Pakistan is ahead of New York: 600 minutes in US winter, 540 in summer.
export const pakistanGap = (date = new Date()) => offset(date, 'Asia/Karachi') - offset(date, 'America/New_York');

export const halfHourInPakistan = (date = new Date()) =>
  Math.floor(wrap(Math.floor(date.getTime() / 60000) + offset(date, 'Asia/Karachi')) / 30);

const ZONES = [
  ['Eastern', 'New York, Atlanta', 0],
  ['Central', 'Chicago, Dallas', 60],
  ['Mountain', 'Denver', 120],
  ['Pacific', 'Los Angeles', 180],
];

// Calls are allowed from 8 am until 9 pm in the carrier's own zone.
export function callTimes(pakistanMinutes, gap) {
  return ZONES.map(([name, cities, behind]) => {
    const minutes = wrap(pakistanMinutes - gap - behind);
    let status = 'OK';
    if (minutes < 480) status = 'Too early';
    else if (minutes >= 1260) status = 'Too late';
    else if (minutes >= 720 && minutes <= 840) status = 'Best';
    return { name, cities, minutes, status };
  });
}
