import { Component } from 'react';
import { Link } from 'react-router';
import { L, WARNINGS as R } from '../lib/content.js';
import S from '../ui/styles.js';

export default class Warnings extends Component {
  constructor(p) {
    super(p);
    this.state = { f: 'all', open: 0 };
  }
  values() {
    const s = this.state,
      cap = (x) => x[0].toUpperCase() + x.slice(1);
    const oct = 'M19 3h22l16 16v22L41 57H19L3 41V19Z',
      dia = 'M30 2l28 28-28 28L2 30Z',
      G = {
        all: ['All advice', 'M6 10h48v40H6Z', 'var(--sign)', '#ffffff'],
        stop: ['Don’t do this', oct, 'var(--stop)', '#ffffff'],
        risky: ['Risky', dia, 'var(--work)', '#16211d'],
        care: ['Be careful', dia, 'var(--warn)', '#16211d'],
      };
    return {
      signs: Object.entries(G).map(([k, g]) => ({
        l: g[0],
        p: g[1],
        c: g[2],
        tc: g[3],
        st: 'var(--bg)',
        n: k === 'all' ? R.length : R.filter((r) => r.lv === k).length,
        on: s.f === k,
        bd: s.f === k ? 'var(--info)' : 'transparent',
        pick: () => this.setState({ f: k, open: -1 }),
      })),
      rows: R.map((r, i) => ({ ...r, i0: i }))
        .filter((r) => s.f === 'all' || r.lv === s.f)
        .map((r) => ({
          t: r.t,
          a: cap(r.a),
          d: cap(r.d),
          i: cap(r.i),
          lab: G[r.lv][0],
          p: G[r.lv][1],
          c: G[r.lv][2],
          st: 'var(--bg)',
          open: s.open === r.i0,
          pm: s.open === r.i0 ? '−' : '+',
          toggle: () => this.setState({ open: s.open === r.i0 ? -1 : r.i0 }),
          v: r.v.map((n) => ({ l: L[n].l, t: L[n].t, to: '/lessons/' + n })),
        })),
    };
  }

  render() {
    const v = this.values();
    return (
      <div style={S.root}>
        <div style={{ ...S.wrap, display: 'flex', flexDirection: 'column', gap: '26px' }}>
          <div>
            <h1 style={S.h1}>Advice in the videos you shouldn't copy</h1>
            <p style={{ ...S.textMuted, marginTop: '10px' }}>
              Some advice in the videos can lose you money or break the law. Open each one to see why, and what to do instead.
            </p>
          </div>
          <div
            role="group"
            aria-label="Show by danger"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))', gap: '12px' }}
          >
            {v.signs.map((g, i_) => (
              <button
                key={i_}
                onClick={g.pick}
                aria-pressed={g.on}
                style={{
                  font: 'inherit',
                  color: 'var(--ink)',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '12px 16px',
                  minHeight: '84px',
                  borderRadius: '14px',
                  border: `3px solid ${g.bd}`,
                  background: 'var(--panel)',
                  cursor: 'pointer',
                }}
                type="button"
              >
                <svg aria-hidden="true" width="56" height="56" viewBox="0 0 60 60" style={{ flex: 'none' }}>
                  <path d={g.p} fill={g.c} stroke={g.st} strokeWidth="2.500" />
                  <text
                    x="30"
                    y="37"
                    textAnchor="middle"
                    fontSize="20"
                    fontWeight="800"
                    fontFamily="Overpass Variable, Overpass, Arial, sans-serif"
                    fill={g.tc}
                  >
                    {g.n}
                  </text>
                </svg>
                <span style={{ fontSize: '20px', fontWeight: '800', lineHeight: '1.15' }}>{g.l}</span>
              </button>
            ))}
          </div>
          <div>
            {v.rows.map((r, i_) => (
              <section key={i_} style={{ borderTop: '1px solid var(--line)' }}>
                <button
                  onClick={r.toggle}
                  aria-expanded={r.open}
                  style={{
                    font: 'inherit',
                    color: 'inherit',
                    width: '100%',
                    background: 'none',
                    border: '0',
                    padding: '14px 0',
                    minHeight: '66px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    textAlign: 'left',
                  }}
                  type="button"
                >
                  <svg role="img" aria-label={r.lab} width="34" height="34" viewBox="0 0 60 60" style={{ flex: 'none' }}>
                    <path d={r.p} fill={r.c} stroke={r.st} strokeWidth="3" />
                  </svg>
                  <span style={{ flex: '1', minWidth: '0', fontSize: '21px', lineHeight: '1.2', fontWeight: '800' }}>{r.t}</span>
                  <span aria-hidden="true" style={{ fontSize: '28px', fontWeight: '400', lineHeight: '1' }}>
                    {r.pm}
                  </span>
                </button>
                {r.open && (
                  <div style={{ padding: '2px 0 26px clamp(0px, 4vw, 50px)' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(270px, 100%), 1fr))', gap: '14px' }}>
                      <div style={{ background: 'var(--panel)', borderRadius: '12px', padding: '18px 20px' }}>
                        <h3 style={S.h3}>The video says</h3>
                        <p style={{ margin: '6px 0 0' }}>{r.a}</p>
                      </div>
                      <div style={{ background: 'var(--stopbg)', color: 'var(--stopink)', borderRadius: '12px', padding: '18px 20px' }}>
                        <h3 style={S.h3}>The danger</h3>
                        <p style={{ margin: '6px 0 0' }}>{r.d}</p>
                      </div>
                      <div style={{ background: 'var(--gobg)', color: 'var(--go)', borderRadius: '12px', padding: '18px 20px' }}>
                        <h3 style={S.h3}>Do this instead</h3>
                        <p style={{ margin: '6px 0 0' }}>{r.i}</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '14px' }}>
                      {r.v.map((v, i_) => (
                        <Link key={i_} to={v.to} style={{ ...S.btnPlain, display: 'inline-block', textDecoration: 'none' }}>
                          From {v.l}: {v.t}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    );
  }
}
