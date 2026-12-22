import { Component } from 'react';
import { diagnose, lastWeek, shortDate, today } from '../lib/calls.js';
import S from '../ui/styles.js';

export default class CallLog extends Component {
  constructor(p) {
    super(p);
    this.state = { v: {}, note: '', err: '' };
  }
  values() {
    const s = this.state,
      calls = this.props.calls,
      {
        head,
        advice,
        totals: [D, A, C, , T],
      } = diagnose(lastWeek(calls));
    const K = [
      ['d', 'Dials'],
      ['a', 'Answered'],
      ['c', 'Conversations'],
      ['f', 'Follow-ups'],
      ['t', 'Trials'],
    ];
    return {
      head,
      advice,
      funnel: [
        ['Dials', D, 'var(--asphalt)'],
        ['Answered', A, 'var(--info)'],
        ['Conversations', C, 'var(--go)'],
        ['Trials', T, 'var(--warn)'],
      ].map(([l, n, c]) => ({
        l,
        n,
        c: c === 'var(--asphalt)' ? 'var(--mute)' : c,
        w: 'calc(' + (D ? (n / D) * 88 : 0).toFixed(1) + '%)',
      })),
      inputs: K.map(([k, l]) => ({
        id: 'log-' + k,
        l,
        v: s.v[k] ?? '',
        set: (e) => this.setState({ v: { ...s.v, [k]: e.target.value }, err: '' }),
      })),
      note: s.note,
      setNote: (e) => this.setState({ note: e.target.value }),
      err: s.err,
      add: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        const n = K.map(([k]) => Math.max(0, Math.floor(Number(s.v[k]) || 0)));
        if (!n[0]) return this.setState({ err: 'Enter how many dials you made.' });
        if (n[1] > n[0] || n[2] > n[1])
          return this.setState({ err: 'Answered can’t be more than dials, and conversations can’t be more than answered.' });
        if (n[3] > n[1] || n[4] > n[2])
          return this.setState({ err: 'Follow-ups can’t be more than answered, and trials can’t be more than conversations.' });
        this.props.onChange([...calls, { date: today(), n, note: s.note.trim() }]);
        this.setState({ v: {}, note: '', err: '' });
      },
      any: calls.length > 0,
      rows: calls
        .map((x, i) => ({
          day: shortDate(x.date),
          d: x.n[0],
          a: x.n[1],
          c: x.n[2],
          f: x.n[3],
          t: x.n[4],
          n: x.note || '-',
          rm: () => this.props.onChange(calls.filter((_, k) => k !== i)),
          rl: 'Remove ' + shortDate(x.date),
        }))
        .reverse(),
    };
  }

  render() {
    const v = this.values();
    return (
      <div style={S.root}>
        <div style={{ ...S.wrap, display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div>
            <h1 style={S.h1}>{v.head}</h1>
            <p style={{ ...S.textMuted, marginTop: '10px' }}>{v.advice}</p>
          </div>
          <div aria-label="Calls in the last seven days" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {v.funnel.map((f, i_) => (
              <div
                key={i_}
                style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 118px) minmax(0, 1fr)', gap: '14px', alignItems: 'center' }}
              >
                <span style={{ fontWeight: '700' }}>{f.l}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ height: '38px', width: f.w, minWidth: '4px', background: f.c, borderRadius: '4px' }} />
                  <span style={{ fontSize: '25px', lineHeight: '1', fontWeight: '800' }}>{f.n}</span>
                </div>
              </div>
            ))}
          </div>
          <form
            onSubmit={v.add}
            style={{
              background: 'var(--panel)',
              borderRadius: '16px',
              padding: '22px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '14px',
              alignItems: 'flex-end',
            }}
          >
            <h2 style={{ ...S.h2, flex: '1 1 100%' }}>Add tonight's calls</h2>
            {v.inputs.map((i, i_) => (
              <div key={i_} style={{ flex: '1 1 110px', minWidth: '0' }}>
                <label htmlFor={i.id} style={{ display: 'block', fontWeight: '700', marginBottom: '4px' }}>
                  {i.l}
                </label>
                <input
                  id={i.id}
                  type="number"
                  min="0"
                  inputMode="numeric"
                  value={i.v}
                  onChange={i.set}
                  style={{ ...S.input, width: '100%' }}
                />
              </div>
            ))}
            <div style={{ flex: '3 1 260px', minWidth: '0' }}>
              <label htmlFor="note" style={{ display: 'block', fontWeight: '700', marginBottom: '4px' }}>
                One thing to change
              </label>
              <input id="note" type="text" value={v.note} onChange={v.setNote} style={{ ...S.input, width: '100%' }} />
            </div>
            <button type="submit" style={S.btn}>
              Add to log
            </button>
            <p aria-live="polite" style={{ margin: '0', flex: '1 1 100%', minHeight: '24px', color: 'var(--stopink)', fontWeight: '600' }}>
              {v.err}
            </p>
          </form>
          {v.any && (
            <section>
              <h2 style={{ ...S.h2, marginBottom: '8px' }}>Your nights</h2>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', minWidth: '720px', borderCollapse: 'separate', borderSpacing: '0' }}>
                  <thead>
                    <tr>
                      <th scope="col" style={{ width: '11%', ...S.th }}>
                        Day
                      </th>
                      <th scope="col" style={{ width: '9%', ...S.th }}>
                        Dials
                      </th>
                      <th scope="col" style={{ width: '11%', ...S.th }}>
                        Answered
                      </th>
                      <th scope="col" style={{ width: '15%', ...S.th }}>
                        Conversations
                      </th>
                      <th scope="col" style={{ width: '12%', ...S.th }}>
                        Follow-ups
                      </th>
                      <th scope="col" style={{ width: '8%', ...S.th }}>
                        Trials
                      </th>
                      <th scope="col" style={{ width: '26%', ...S.th }}>
                        One thing to change
                      </th>
                      <th scope="col" style={S.th}>
                        Remove
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {v.rows.map((r, i_) => (
                      <tr key={i_}>
                        <th scope="row" style={{ ...S.td, textAlign: 'left' }}>
                          {r.day}
                        </th>
                        <td style={S.td}>{r.d}</td>
                        <td style={S.td}>{r.a}</td>
                        <td style={S.td}>{r.c}</td>
                        <td style={S.td}>{r.f}</td>
                        <td style={S.td}>{r.t}</td>
                        <td style={S.td}>{r.n}</td>
                        <td style={S.td}>
                          <button
                            onClick={r.rm}
                            aria-label={r.rl}
                            style={{ ...S.btnPlain, fontSize: '15px', minHeight: '44px', padding: '4px 12px' }}
                            type="button"
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ margin: '12px 0 0', fontSize: '15px', color: 'var(--mute)' }}>
                The bars and advice above cover the last seven days.
              </p>
            </section>
          )}
        </div>
      </div>
    );
  }
}
