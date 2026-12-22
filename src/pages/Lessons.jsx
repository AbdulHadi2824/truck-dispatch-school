import { Component } from 'react';
import { Link } from 'react-router';
import { BLURB, L, WRITTEN, minutes } from '../lib/content.js';
import S from '../ui/styles.js';

export default class Lessons extends Component {
  constructor(p) {
    super(p);
    this.state = { q: '', f: 'all', ...(p.saved || {}) };
  }
  keep(x) {
    this.setState(x);
    this.props.onSave({ q: this.state.q, f: this.state.f, ...x });
  }
  values() {
    const s = this.state,
      P = this.props,
      done = P.finished,
      nxt = P.next;
    const G = [
      ['Start here', [1, 3, 11, 27, 28, 29, 34, 24]],
      ['Learn the basics', [2, 5, 9, 4, 12]],
      ['Find and book loads', [15, 10, 16, 17, 18, 31, 33]],
      ['Find clients and sell', [7, 22, 23, 8, 13, 14, 19, 20, 26, 30]],
      ['Get paid', [6, 21, 25, 32]],
    ];
    const min = (n) => minutes(L[n].d) + ' min video';
    const q = s.q.trim().toLowerCase(),
      hit = (n) =>
        (n + ' ' + L[n].t + ' ' + BLURB[n]).toLowerCase().includes(q) && (s.f === 'all' || (s.f === 'done') === done.includes(n));
    const groups = G.map(([t, a]) => ({
      t,
      c: a.filter((n) => done.includes(n)).length + ' of ' + a.length + ' finished',
      r: a.filter(hit).map((n) => {
        const d = done.includes(n),
          now = n === nxt;
        return {
          n,
          t: L[n].t,
          x: BLURB[n],
          to: '/lessons/' + n,
          bg: d ? 'var(--sign)' : now ? 'var(--warn)' : 'var(--bg)',
          fg: d ? '#ffffff' : now ? '#16211d' : 'var(--ink)',
          rg: d ? 'var(--sign)' : now ? 'var(--warn)' : 'var(--mute)',
          bd: now ? 'var(--sign)' : 'transparent',
          sc: d ? 'var(--go)' : 'var(--mute)',
          s: min(n) + (d ? ', finished' : now ? ', suggested next' : '') + (WRITTEN[n] ? '. Written lesson ready' : ''),
        };
      }),
    })).filter((g) => g.r.length);
    return {
      groups,
      none: !groups.length,
      count: done.length,
      pct: ((done.length / 34) * 100).toFixed(1) + '%',
      next: { l: L[nxt].l, t: L[nxt].t, m: min(nxt), to: '/lessons/' + nxt },
      q: s.q,
      type: (e) => this.keep({ q: e.target.value }),
      filters: [
        ['all', 'All'],
        ['todo', 'Not finished'],
        ['done', 'Finished'],
      ].map(([k, l]) => {
        const on = s.f === k;
        return {
          l,
          on,
          pick: () => this.keep({ f: k }),
          bg: on ? 'var(--sign)' : 'var(--bg)',
          fg: on ? '#ffffff' : 'var(--ink)',
          bd: on ? 'var(--sign)' : 'var(--line)',
        };
      }),
    };
  }

  render() {
    const v = this.values();
    return (
      <div style={S.root}>
        <div style={{ ...S.wrap, display: 'flex', flexDirection: 'column', gap: '30px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 40px', alignItems: 'center' }}>
            <div style={{ flex: '999 1 440px', minWidth: '0' }}>
              <h1 style={S.h1}>Which lesson next?</h1>
              <p style={{ ...S.textMuted, marginTop: '10px' }}>
                Pick any lesson, in any order. If you’re not sure, take the one on the sign.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginTop: '20px', maxWidth: '480px' }}>
                <div
                  aria-hidden="true"
                  style={{ flex: '1', height: '14px', borderRadius: '7px', background: 'var(--panel)', overflow: 'hidden' }}
                >
                  <div style={{ height: '14px', width: v.pct, background: 'var(--sign)' }} />
                </div>
                <span style={{ fontWeight: '700' }}>{v.count} of 34 finished</span>
              </div>
            </div>
            <Link
              to={v.next.to}
              style={{
                font: 'inherit',
                flex: '1 1 380px',
                minWidth: '0',
                textAlign: 'left',
                background: 'var(--sign)',
                color: '#ffffff',
                border: '0',
                borderRadius: '16px',
                padding: '5px',
                cursor: 'pointer',
                display: 'inline-block',
                textDecoration: 'none',
              }}
            >
              <span style={{ display: 'block', border: '3px solid #ffffff', borderRadius: '12px', padding: '18px 22px' }}>
                <span style={{ display: 'block', fontWeight: '700' }}>Suggested next: {v.next.l}</span>
                <span style={{ display: 'block', marginTop: '2px', fontSize: '29px', lineHeight: '1.1', fontWeight: '800' }}>
                  {v.next.t}
                </span>
                <span style={{ display: 'block', marginTop: '8px', fontWeight: '600' }}>{v.next.m}</span>
              </span>
            </Link>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 24px', alignItems: 'flex-end' }}>
            <div style={{ flex: '1 1 280px', minWidth: '0' }}>
              <label htmlFor="find" style={{ display: 'block', fontWeight: '700', marginBottom: '4px' }}>
                Find a lesson
              </label>
              <input
                id="find"
                type="search"
                value={v.q}
                onChange={v.type}
                placeholder="Broker, payment, truck"
                style={{ ...S.input, width: '100%' }}
              />
            </div>
            <div role="group" aria-label="Show" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {v.filters.map((f, i_) => (
                <button
                  key={i_}
                  onClick={f.pick}
                  aria-pressed={f.on}
                  style={{ ...S.btnPlain, background: f.bg, color: f.fg, borderColor: f.bd }}
                  type="button"
                >
                  {f.l}
                </button>
              ))}
            </div>
          </div>
          {v.none && (
            <p style={{ margin: '10px 0', fontSize: '20px', fontWeight: '700' }}>No lesson matches. Try a shorter word, or show all.</p>
          )}
          {v.groups.map((g, i_) => (
            <section key={i_}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: '4px 20px',
                  marginBottom: '12px',
                }}
              >
                <h2 style={S.h2}>{g.t}</h2>
                <span style={{ fontWeight: '600', color: 'var(--mute)' }}>{g.c}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(340px, 100%), 1fr))', gap: '12px' }}>
                {g.r.map((r, i_) => (
                  <Link
                    key={i_}
                    to={r.to}
                    style={{
                      font: 'inherit',
                      color: 'var(--ink)',
                      textAlign: 'left',
                      background: 'var(--panel)',
                      border: `2px solid ${r.bd}`,
                      borderRadius: '14px',
                      padding: '16px',
                      cursor: 'pointer',
                      display: 'flex',
                      gap: '14px',
                      alignItems: 'flex-start',
                      textDecoration: 'none',
                    }}
                  >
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
                        lineHeight: '1',
                        fontWeight: '800',
                        background: r.bg,
                        color: r.fg,
                        border: `3px solid ${r.rg}`,
                      }}
                    >
                      {r.n}
                    </span>
                    <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '19px', lineHeight: '1.2', fontWeight: '800' }}>{r.t}</span>
                      <span style={{ fontSize: '16px', lineHeight: '1.4' }}>{r.x}</span>
                      <span style={{ fontSize: '15px', fontWeight: '700', color: r.sc }}>{r.s}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    );
  }
}
