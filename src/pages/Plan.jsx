import { Component } from 'react';
import { Link } from 'react-router';
import { D, L, TOPICS as M } from '../lib/content.js';
import S from '../ui/styles.js';

export default class Plan extends Component {
  constructor(p) {
    super(p);
    this.state = { view: 'day', sel: 0, open: 1, ...(p.saved || {}) };
  }
  keep(x) {
    this.setState(x);
    const s = { ...this.state, ...x };
    this.props.onSave({ view: s.view, sel: s.sel, open: s.open });
  }
  values() {
    const s = this.state,
      P = this.props,
      day = P.day,
      passed = P.passed;
    const vid = (n) => ({ l: L[n].l, t: L[n].t, d: L[n].d, to: '/lessons/' + n }),
      cap = (x) => (x ? x[0].toUpperCase() + x.slice(1) + (/[.?!]$/.test(x) ? '' : '.') : '');
    const sn = s.sel || day,
      c = D[sn - 1];
    const weeks = [1, 2, 3, 4, 5].map((w) => {
      const d = D.filter((x) => x.w === w);
      return {
        n: w,
        t: d[0].wt,
        d: d.map((x) => {
          const done = P.daysDone.includes(x.n),
            now = x.n === day,
            sel = x.n === sn;
          return {
            n: x.n,
            t: x.t,
            sel,
            bg: done ? 'var(--sign)' : now ? 'var(--warn)' : 'var(--bg)',
            fg: done ? '#ffffff' : now ? '#16211d' : 'var(--ink)',
            bd: sel ? 'var(--info)' : done ? 'var(--sign)' : now ? 'var(--warn)' : 'var(--mute)',
            road: done ? 'var(--sign)' : 'var(--line)',
            wgt: sel ? 800 : 600,
            pick: () => this.keep({ sel: x.n }),
          };
        }),
      };
    });
    return {
      weeks,
      byDay: s.view === 'day',
      byMod: s.view === 'mod',
      passCount: passed.length,
      views: [
        ['day', 'By day'],
        ['mod', 'By topic'],
      ].map(([k, l]) => {
        const on = s.view === k;
        return {
          l,
          on,
          go: () => this.keep({ view: k }),
          bg: on ? 'var(--sign)' : 'var(--bg)',
          fg: on ? '#ffffff' : 'var(--ink)',
          bd: on ? 'var(--sign)' : 'var(--line)',
        };
      }),
      sel: {
        n: c.n,
        t: c.t,
        state: P.daysDone.includes(c.n) ? 'finished' : c.n === day ? 'today' : 'to do',
        hasV: c.v.length > 0,
        v: c.v.map(vid),
        r: cap(c.r),
        do: cap(c.do),
        f: cap(c.f),
        to: '/day/' + c.n,
      },
      mods: M.map((m) => {
        const ok = passed.includes(m.n);
        return {
          ...m,
          q: cap(m.q),
          v: m.v.map(vid),
          open: s.open === m.n,
          toggle: () => this.keep({ open: s.open === m.n ? 0 : m.n }),
          bg: ok ? 'var(--sign)' : 'var(--panel)',
          fg: ok ? '#ffffff' : 'var(--ink)',
          s: ok ? 'Passed' : 'Not yet',
          sc: ok ? 'var(--go)' : 'var(--mute)',
          pl: ok ? 'Undo pass' : 'I passed this',
          pass: () => P.onPass(m.n),
        };
      }),
    };
  }

  render() {
    const v = this.values();
    return (
      <div style={S.root}>
        <div style={{ ...S.wrap, display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '18px 32px' }}>
            <div style={{ flex: '1 1 420px', minWidth: '0' }}>
              <h1 style={S.h1}>Your 30-day plan</h1>
              <p style={{ ...S.textMuted, marginTop: '10px' }}>
                Study for 30 days, then decide: start calling, get a job first, or stop. Don’t spend any money before day 30.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              {v.views.map((v, i_) => (
                <button
                  key={i_}
                  onClick={v.go}
                  aria-pressed={v.on}
                  style={{ ...S.btn, background: v.bg, color: v.fg, borderColor: v.bd }}
                  type="button"
                >
                  {v.l}
                </button>
              ))}
            </div>
          </div>
          {v.byDay && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '36px 48px', alignItems: 'flex-start' }}>
              <div style={{ flex: '999 1 560px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '26px' }}>
                {v.weeks.map((w, i_) => (
                  <section key={i_}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                      <svg aria-hidden="true" width="42" height="44" viewBox="0 0 42 44">
                        <path
                          d="M21 1c5 3 11 3 16 1 5 9 5 20 1 28-3 6-9 10-17 13C13 40 7 36 4 30 0 22 0 11 5 2c5 2 11 2 16-1Z"
                          fill="#14509c"
                          stroke="#ffffff"
                          strokeWidth="2"
                        />
                        <path d="M5 3c5 2 11 2 16-1 5 3 11 3 16 1 2 3 3 6 3.500 9H1.500C2 9 3 6 5 3Z" fill="#b01c2e" />
                        <text
                          x="21"
                          y="32"
                          textAnchor="middle"
                          fontSize="19"
                          fontWeight="800"
                          fill="#ffffff"
                          fontFamily="Overpass Variable, Overpass, Arial, sans-serif"
                        >
                          {w.n}
                        </text>
                      </svg>
                      <h2 style={S.h2}>{w.t}</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(98px, 1fr))', gap: '16px 0' }}>
                      {w.d.map((d, i_) => (
                        <button
                          key={i_}
                          onClick={d.pick}
                          aria-pressed={d.sel}
                          style={{
                            font: 'inherit',
                            color: 'inherit',
                            background: 'none',
                            border: '0',
                            padding: '0 0 4px',
                            cursor: 'pointer',
                            textAlign: 'left',
                            minHeight: '96px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'flex-start',
                          }}
                          type="button"
                        >
                          <span style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                            <span
                              style={{
                                flex: 'none',
                                boxSizing: 'border-box',
                                width: '46px',
                                height: '46px',
                                borderRadius: '50%',
                                display: 'grid',
                                placeItems: 'center',
                                fontSize: '18px',
                                fontWeight: '800',
                                background: d.bg,
                                color: d.fg,
                                border: `3px solid ${d.bd}`,
                              }}
                            >
                              {d.n}
                            </span>
                            <span style={{ flex: '1', height: '8px', background: d.road }} />
                          </span>
                          <span
                            style={{
                              padding: '6px 8px 0 2px',
                              fontSize: '16px',
                              overflowWrap: 'break-word',
                              lineHeight: '1.25',
                              fontWeight: d.wgt,
                            }}
                          >
                            {d.t}
                          </span>
                        </button>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
              <aside
                aria-live="polite"
                style={{
                  flex: '1 1 320px',
                  minWidth: '0',
                  boxSizing: 'border-box',
                  background: 'var(--sign)',
                  color: '#ffffff',
                  borderRadius: '16px',
                  padding: '5px',
                }}
              >
                <div
                  style={{
                    border: '3px solid #ffffff',
                    borderRadius: '12px',
                    padding: '22px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  <div>
                    <p style={{ margin: '0', fontWeight: '700' }}>
                      Day {v.sel.n}, {v.sel.state}
                    </p>
                    <h2 style={{ margin: '2px 0 0', fontSize: '31px', lineHeight: '1.08', fontWeight: '800' }}>{v.sel.t}</h2>
                  </div>
                  {v.sel.hasV && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {v.sel.v.map((v, i_) => (
                        <Link
                          key={i_}
                          to={v.to}
                          style={{
                            font: 'inherit',
                            fontWeight: '700',
                            textAlign: 'left',
                            minHeight: '46px',
                            padding: '8px 14px',
                            borderRadius: '8px',
                            border: '2px solid #ffffff',
                            background: 'transparent',
                            color: '#ffffff',
                            cursor: 'pointer',
                            display: 'inline-block',
                            textDecoration: 'none',
                          }}
                        >
                          {v.l}: {v.t} <span style={{ fontWeight: '400' }}>{v.d}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                  {v.sel.r && (
                    <p style={{ margin: '0' }}>
                      <strong>Look up</strong>
                      <br />
                      {v.sel.r}
                    </p>
                  )}
                  <p style={{ margin: '0' }}>
                    <strong>Do</strong>
                    <br />
                    {v.sel.do}
                  </p>
                  <p style={{ margin: '0' }}>
                    <strong>Finished when</strong>
                    <br />
                    {v.sel.f}
                  </p>
                  <Link
                    to={v.sel.to}
                    style={{
                      font: 'inherit',
                      fontWeight: '800',
                      minHeight: '48px',
                      display: 'grid',
                      placeItems: 'center',
                      borderRadius: '8px',
                      border: '0',
                      background: '#ffffff',
                      color: 'var(--sign)',
                      cursor: 'pointer',
                      textDecoration: 'none',
                    }}
                  >
                    Open day {v.sel.n}
                  </Link>
                </div>
              </aside>
            </div>
          )}
          {v.byMod && (
            <div>
              <p style={{ margin: '0 0 14px', fontWeight: '700' }}>{v.passCount} of 10 topic tests passed</p>
              {v.mods.map((m, i_) => (
                <section key={i_} style={{ borderTop: '1px solid var(--line)' }}>
                  <button
                    onClick={m.toggle}
                    aria-expanded={m.open}
                    style={{
                      font: 'inherit',
                      color: 'inherit',
                      width: '100%',
                      background: 'none',
                      border: '0',
                      padding: '14px 0',
                      minHeight: '64px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      textAlign: 'left',
                    }}
                    type="button"
                  >
                    <span
                      style={{
                        flex: 'none',
                        minWidth: '44px',
                        boxSizing: 'border-box',
                        padding: '6px 8px 3px',
                        borderRadius: '7px',
                        textAlign: 'center',
                        fontSize: '20px',
                        fontWeight: '800',
                        background: m.bg,
                        color: m.fg,
                      }}
                    >
                      {m.n}
                    </span>
                    <span style={{ flex: '1', minWidth: '0', fontSize: '21px', lineHeight: '1.2', fontWeight: '800' }}>{m.t}</span>
                    <span style={{ color: m.sc, fontWeight: '700' }}>{m.s}</span>
                  </button>
                  {m.open && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px 40px', padding: '4px 0 26px clamp(0px, 5vw, 60px)' }}>
                      <div style={{ flex: '2 1 380px', minWidth: '0' }}>
                        <ul style={{ margin: '0', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {m.k.map((k, i_) => (
                            <li key={i_}>{k}</li>
                          ))}
                        </ul>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '16px' }}>
                          {m.v.map((v, i_) => (
                            <Link
                              key={i_}
                              to={v.to}
                              style={{ ...S.btnPlain, textAlign: 'left', display: 'inline-block', textDecoration: 'none' }}
                            >
                              {v.l}: {v.t}
                            </Link>
                          ))}
                        </div>
                      </div>
                      <div
                        style={{
                          flex: '1 1 280px',
                          minWidth: '0',
                          background: 'var(--panel)',
                          borderRadius: '14px',
                          padding: '20px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '12px',
                          alignItems: 'flex-start',
                        }}
                      >
                        <h3 style={S.h3}>Test yourself, no notes</h3>
                        <p style={{ margin: '0' }}>{m.q}</p>
                        <button onClick={m.pass} style={S.btn} type="button">
                          {m.pl}
                        </button>
                      </div>
                    </div>
                  )}
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }
}
