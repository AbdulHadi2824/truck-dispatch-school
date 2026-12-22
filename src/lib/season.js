// Northern hemisphere, by month.
export const calendar = (date = new Date()) =>
  ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'][date.getMonth()];
export const SEASONS = {
  winter: {
    n: 'Winter',
    sky: 'linear-gradient(#36536f, #8fa9ba 60%, #e4e3e3)',
    a: '#a9bfca',
    b: '#d3e0e6',
    c: '#f4f8fa',
    snow: 1,
    sun: 0,
    tip: 'Snow can turn a two-day trip into three or four. Check the weather in every state on the route, and ask the driver about snow chains before you book in the mountains.',
  },
  spring: {
    n: 'Spring',
    sky: 'linear-gradient(#3a7597, #a3cbd6 62%, #f0ead3)',
    a: '#93b9a6',
    b: '#64a070',
    c: '#3f7d4e',
    snow: 0,
    sun: 0,
    tip: 'Rain and storms can close roads for hours. Check the weather in every state on the route before you agree a delivery time.',
  },
  summer: {
    n: 'Summer',
    sky: 'linear-gradient(#1f6d9f, #86c2de 62%, #fbe5ad)',
    a: '#74a48b',
    b: '#4b8451',
    c: '#33683a',
    snow: 0,
    sun: 1,
    tip: 'Heat is hard on tyres and on refrigerated trailers. Leave time for stops, and check the route for storms before you book.',
  },
  autumn: {
    n: 'Autumn',
    sky: 'linear-gradient(#34566f, #a9b4a8 60%, #f4cd9b)',
    a: '#a99a7c',
    b: '#b4763a',
    c: '#75431f',
    snow: 0,
    sun: 0,
    tip: 'Mornings bring fog, and the first snow comes early in the mountains. Check the weather in every state on the route.',
  },
};
// Repeatable pseudo-random flakes: snow, rain or leaves. Nothing falls in summer.
export const drift = (k, n, seed) => {
  let r = seed * 9301 + 7;
  const R = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  const out = [];
  const leaf = ['#e0852f', '#c9521f', '#f0b84a'],
    N = k === 'summer' ? 0 : n;
  for (let i = 0; i < N; i++) {
    const x = (R() * 100).toFixed(1) + '%',
      y = R() * 50,
      q = R();
    const f =
      k === 'winter'
        ? {
            w: (2 + q * 4).toFixed(1) + 'px',
            h: (2 + q * 4).toFixed(1) + 'px',
            r: '50%',
            c: '#ffffff',
            o: (0.55 + q * 0.45).toFixed(2),
            t: '0deg',
          }
        : k === 'spring'
          ? { w: '1.5px', h: (9 + q * 8).toFixed(0) + 'px', r: '1px', c: '#e6f3f8', o: '0.6', t: '8deg' }
          : {
              w: (7 + q * 5).toFixed(0) + 'px',
              h: (5 + q * 4).toFixed(0) + 'px',
              r: '0 80% 0 80%',
              c: leaf[i % 3],
              o: '0.95',
              t: Math.round(q * 180) + 'deg',
            };
    out.push({ ...f, x, y: y.toFixed(1) + '%' }, { ...f, x, y: (y + 50).toFixed(1) + '%' });
  }
  const sp = k === 'winter' ? [17, 26] : k === 'spring' ? [1.6, 2.2] : [15, 22];
  return [
    { f: out.slice(0, Math.floor(out.length / 4) * 2), a: 'fall ' + sp[0] + 's linear infinite' },
    { f: out.slice(Math.floor(out.length / 4) * 2), a: 'fall ' + sp[1] + 's linear infinite' },
  ];
};
