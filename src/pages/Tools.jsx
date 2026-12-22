import { Component } from 'react';
import { TOOLS as T } from '../lib/content.js';
import S from '../ui/styles.js';

export default class Tools extends Component {
  constructor(p) {
    super(p);
    this.state = { q: '', f: 'all' };
  }
  values() {
    const s = this.state,
      V = {
        go: ['Use it', 'var(--gobg)', 'var(--go)'],
        care: ['Use with care', 'var(--warnbg)', 'var(--warnink)'],
        stop: ['Avoid', 'var(--stopbg)', 'var(--stopink)'],
      };
    const hit = (t) => (t.t + ' ' + t.f + ' ' + t.s + ' ' + t.n).toLowerCase().includes(s.q.trim().toLowerCase()),
      r = T.filter((t) => hit(t) && (s.f === 'all' || t.lv === s.f));
    return {
      q: s.q,
      type: (e) => this.setState({ q: e.target.value }),
      none: !r.length,
      filters: [
        ['all', 'All'],
        ['go', 'Use'],
        ['care', 'Care'],
        ['stop', 'Avoid'],
      ].map(([k, l]) => {
        const on = s.f === k;
        return {
          l,
          n: T.filter((t) => hit(t) && (k === 'all' || t.lv === k)).length,
          on,
          pick: () => this.setState({ f: k }),
          bg: on ? 'var(--sign)' : 'var(--bg)',
          fg: on ? '#ffffff' : 'var(--ink)',
          bd: on ? 'var(--sign)' : 'var(--line)',
        };
      }),
      groups: [...new Set(r.map((t) => t.s))].map((g) => ({
        s: g,
        r: r
          .filter((t) => t.s === g)
          .map((t) => ({
            ...t,
            nou: !t.u,
            vl: t.n === 'Replaced' ? 'Replaced' : V[t.lv][0],
            n: t.n === 'Replaced' ? '' : t.n,
            bg: V[t.lv][1],
            fg: V[t.lv][2],
          })),
      })),
    };
  }

  render() {
    const v = this.values();
    return (
      <div style={S.root}>
        <div style={{ ...S.wrap, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <h1 style={S.h1}>Websites and apps, and which to trust</h1>
            <p style={{ ...S.textMuted, marginTop: '10px' }}>
              Every tool mentioned in the videos, with a clear verdict. Prices change, so check before you pay.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 24px', alignItems: 'flex-end' }}>
            <div style={{ flex: '1 1 280px', minWidth: '0' }}>
              <label htmlFor="q" style={{ display: 'block', fontWeight: '700', marginBottom: '4px' }}>
                Search tools
              </label>
              <input
                id="q"
                type="search"
                value={v.q}
                onChange={v.type}
                placeholder="Load board, VPN, invoice"
                style={{ ...S.input, width: '100%' }}
              />
            </div>
            <div role="group" aria-label="Filter by verdict" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {v.filters.map((f, i_) => (
                <button
                  key={i_}
                  onClick={f.pick}
                  aria-pressed={f.on}
                  style={{ ...S.btnPlain, background: f.bg, color: f.fg, borderColor: f.bd }}
                  type="button"
                >
                  {f.l} {f.n}
                </button>
              ))}
            </div>
          </div>
          {v.none && (
            <p style={{ margin: '20px 0', fontSize: '20px', fontWeight: '700' }}>No tool matches. Try a shorter word or show all.</p>
          )}
          {v.groups.map((g, i_) => (
            <section key={i_}>
              <h2 style={{ ...S.h2, marginBottom: '8px' }}>{g.s}</h2>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', minWidth: '620px', borderCollapse: 'separate', borderSpacing: '0' }}>
                  <thead>
                    <tr>
                      <th
                        scope="col"
                        style={{
                          width: '28%',
                          textAlign: 'left',
                          padding: '8px 14px 8px 0',
                          fontSize: '15px',
                          color: 'var(--mute)',
                          borderBottom: '2px solid var(--ink)',
                        }}
                      >
                        Tool
                      </th>
                      <th
                        scope="col"
                        style={{
                          width: '38%',
                          textAlign: 'left',
                          padding: '8px 14px 8px 0',
                          fontSize: '15px',
                          color: 'var(--mute)',
                          borderBottom: '2px solid var(--ink)',
                        }}
                      >
                        What it's for
                      </th>
                      <th
                        scope="col"
                        style={{
                          width: '34%',
                          textAlign: 'left',
                          padding: '8px 0',
                          fontSize: '15px',
                          color: 'var(--mute)',
                          borderBottom: '2px solid var(--ink)',
                        }}
                      >
                        Verdict
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {g.r.map((t, i_) => (
                      <tr key={i_}>
                        <th
                          scope="row"
                          style={{
                            textAlign: 'left',
                            verticalAlign: 'top',
                            padding: '12px 14px 12px 0',
                            borderBottom: '1px solid var(--line)',
                            fontWeight: '800',
                          }}
                        >
                          {t.u && (
                            <a href={t.u} target="_blank" rel="noopener" style={{ color: 'var(--info)' }}>
                              {t.t}
                            </a>
                          )}
                          {t.nou && <span>{t.t}</span>}
                        </th>
                        <td style={{ verticalAlign: 'top', padding: '12px 14px 12px 0', borderBottom: '1px solid var(--line)' }}>{t.f}</td>
                        <td style={{ verticalAlign: 'top', padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
                          <span
                            style={{
                              display: 'inline-block',
                              fontSize: '15px',
                              fontWeight: '700',
                              padding: '4px 10px 2px',
                              borderRadius: '6px',
                              background: t.bg,
                              color: t.fg,
                            }}
                          >
                            {t.vl}
                          </span>{' '}
                          <span style={{ color: 'var(--mute)' }}>{t.n}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      </div>
    );
  }
}
