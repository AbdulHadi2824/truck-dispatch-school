import { Component } from 'react';
import S from '../ui/styles.js';

export default class CheckContract extends Component {
  constructor(p) {
    super(p);
    this.state = { m: [], c: false };
  }
  values() {
    const s = this.state,
      L = [
        ['Broker', 'Pine Ridge Logistics'],
        ['Carrier', 'Hollis Hauling LLC'],
        ['Equipment', '26 ft box truck'],
        ['Pickup', 'Macon, GA, Thu 8 to 11 am'],
        ['Delivery', 'Mobile, AL, Fri by 12 pm'],
        ['Stops', '1 pick, 2 drops', 'You agreed one drop. An extra stop is extra time and should be paid.'],
        ['Commodity', 'Boxed shelving'],
        ['Weight', '7,800 lb'],
        ['Total rate', '$1,010.00', 'You agreed $1,100. Two swapped digits cost your carrier $90.'],
        ['Detention', 'Not payable', 'You agreed $40 an hour after two hours. If it isn’t written here, it won’t be paid.'],
      ];
    const bad = [5, 8, 9],
      hit = s.m.filter((i) => bad.includes(i)),
      wrong = s.m.filter((i) => !bad.includes(i)),
      win = hit.length === 3 && !wrong.length;
    return {
      lines: L.map((l, i) => {
        const on = s.m.includes(i),
          r = s.c && on;
        return {
          k: l[0],
          v: l[1],
          on,
          bg: r ? (bad.includes(i) ? '#00573f' : '#e9b9be') : on ? '#ffc72c' : 'transparent',
          fg: r && bad.includes(i) ? '#ffffff' : '#1d2b57',
          tap: () => this.setState({ c: false, m: on ? s.m.filter((x) => x !== i) : [...s.m, i] }),
        };
      }),
      notes: [
        'Dana at Pine Ridge Logistics',
        'Hollis Hauling, 26 ft box truck',
        'Macon to Mobile, one pick, one drop',
        'Pickup Thursday 8 to 11 am',
        'Delivery Friday by noon',
        '7,800 lb, boxed shelving',
        '$1,100 all in',
        'Detention $40 an hour after two hours',
      ],
      count: s.m.length,
      check: () => this.setState({ c: true }),
      reset: () => this.setState({ m: [], c: false }),
      rh: win ? 'All three found' : hit.length + ' of 3 found',
      res: !s.c
        ? ''
        : win
          ? bad.map((i) => L[i][2]).join(' ') + ' Ask for a revised rate con. Never sign now and correct it later.'
          : [
              hit.map((i) => L[i][2]).join(' '),
              wrong.length ? 'The lines marked pink match your notes.' : '',
              hit.length < 3 ? 'Keep comparing, line by line.' : '',
            ]
              .filter(Boolean)
              .join(' '),
      rbg: win ? 'var(--gobg)' : 'var(--warnbg)',
      rfg: win ? 'var(--go)' : 'var(--warnink)',
    };
  }

  render() {
    const v = this.values();
    return (
      <div style={S.root}>
        <div style={{ ...S.wrap, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <h1 style={S.h1}>Find three mistakes in this contract</h1>
            <p style={{ ...S.textMuted, marginTop: '10px' }}>
              A rate confirmation, or rate con, is the contract for one load. Compare it with the notes from your call and tap each line
              that’s wrong.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '28px 40px', alignItems: 'flex-start' }}>
            <div
              style={{
                flex: '999 1 560px',
                minWidth: '0',
                boxSizing: 'border-box',
                background: '#fdf3c4',
                color: '#1d2b57',
                borderRadius: '4px',
                padding: 'clamp(18px, 3vw, 34px)',
                boxShadow: '7px 7px 0 #f3c9d0, 14px 14px 0 var(--line)',
                margin: '0 14px 14px 0',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '4px 20px',
                  borderBottom: '3px solid #1d2b57',
                  paddingBottom: '10px',
                }}
              >
                <h2 style={{ margin: '0', fontSize: '26px', lineHeight: '1.1', fontWeight: '800' }}>Rate confirmation</h2>
                <span style={{ ...S.mono, fontSize: '16px', fontWeight: '700' }}>Load PR-20418 (sample)</span>
              </div>
              {v.lines.map((l, i_) => (
                <button
                  key={i_}
                  onClick={l.tap}
                  aria-pressed={l.on}
                  style={{
                    font: 'inherit',
                    width: '100%',
                    boxSizing: 'border-box',
                    textAlign: 'left',
                    border: '0',
                    borderBottom: '1px solid #a9ab98',
                    background: l.bg,
                    color: l.fg,
                    padding: '9px 10px',
                    minHeight: '48px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0 16px',
                    alignItems: 'center',
                  }}
                  type="button"
                >
                  <span style={{ flex: '0 0 128px', fontSize: '15px', fontWeight: '600' }}>{l.k}</span>
                  <span style={{ flex: '1 1 200px', minWidth: '0', ...S.mono, fontSize: '17px', fontWeight: '700' }}>{l.v}</span>
                </button>
              ))}
            </div>
            <div style={{ flex: '1 1 320px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <h2 style={S.h2}>Your call notes</h2>
              <ul style={{ margin: '0', padding: '0', listStyle: 'none' }}>
                {v.notes.map((n, i_) => (
                  <li key={i_} style={{ borderTop: '1px solid var(--line)', padding: '8px 0' }}>
                    {n}
                  </li>
                ))}
              </ul>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <button onClick={v.check} style={S.btn} type="button">
                  Check my answers ({v.count})
                </button>
                <button onClick={v.reset} style={S.btnPlain} type="button">
                  Start again
                </button>
              </div>
              {v.res && (
                <div aria-live="polite" style={{ background: v.rbg, color: v.rfg, borderRadius: '14px', padding: '18px 20px' }}>
                  <h3 style={S.h3}>{v.rh}</h3>
                  <p style={{ margin: '6px 0 0' }}>{v.res}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }
}
