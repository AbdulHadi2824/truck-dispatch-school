import { Component } from 'react';
import { bestMove, realRate } from '../lib/rates.js';
import S from '../ui/styles.js';

export default class PickLoad extends Component {
  constructor(p) {
    super(p);
    this.state = { i: 0, be: 1.9, t: '', ok: {}, act: {}, msg: '', bad: false };
  }
  values() {
    const s = this.state,
      m = (n) => '$' + n.toFixed(2);
    const D = [
      { o: 'Macon, GA', d: 'Mobile, AL', dh: 90, mi: 328, w: 7800, p: 1100, x: 'Check loads out of Mobile before you say yes.' },
      {
        o: 'Atlanta, GA',
        d: 'Miami, FL',
        dh: 35,
        mi: 667,
        w: 6200,
        p: 940,
        x: 'Long runs look good because the total is big. The miles tell the truth.',
      },
      { o: 'Atlanta, GA', d: 'Gainesville, GA', dh: 12, mi: 55, w: 14000, p: 500, x: '' },
      {
        o: 'Atlanta, GA',
        d: 'Charlotte, NC',
        dh: 18,
        mi: 245,
        w: 7400,
        p: 560,
        x: 'Give a reason: 18 empty miles and a set pickup window.',
      },
    ];
    const c = D[s.i],
      real = realRate(c.p, c.mi, c.dh),
      heavy = c.w > 10000,
      best = bestMove(real, s.be, heavy),
      done = !!s.ok[s.i],
      act = s.act[s.i];
    const why = heavy
      ? '14,000 lb won’t go on this truck. The rate is excellent, but the weight rules it out before anything else.'
      : best === 'Say no'
        ? m(real) + ' a mile is well under the ' + m(s.be) + ' the owner needs. ' + c.x
        : best === 'Ask for more'
          ? m(real) +
            ' is close to the ' +
            m(s.be) +
            ' the owner needs, so there is little profit. Ask for ' +
            '$' +
            Math.ceil((s.be * 1.2 * (c.mi + c.dh)) / 25) * 25 +
            '. ' +
            (s.i === 3 ? c.x : 'Always give a reason.')
          : m(real) + ' a mile is well above the ' + m(s.be) + ' the owner needs. ' + c.x;
    return {
      be: s.be,
      beText: m(s.be),
      setBe: (e) => this.setState({ be: Number(e.target.value) }),
      loads: D.map((l, i) => ({
        o: l.o,
        d: l.d,
        dh: l.dh,
        mi: l.mi,
        wt: l.w.toLocaleString('en-US'),
        pay: '$' + l.p.toLocaleString('en-US'),
        st: s.act[i]
          ? { 'Take it': 'Taken', 'Ask for more': 'Asked for more', 'Say no': 'Said no' }[s.act[i]]
          : s.ok[i]
            ? m(realRate(l.p, l.mi, l.dh))
            : '',
        on: i === s.i,
        bg: i === s.i ? 'var(--warn)' : '#3d4649',
        fg: i === s.i ? '#16211d' : '#ffffff',
        pick: () => this.setState({ i, t: '', msg: '', bad: false }),
      })),
      cur: { o: c.o, d: c.d },
      typed: s.t,
      type: (e) => this.setState({ t: e.target.value }),
      check: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        const v = parseFloat(String(s.t).replace(/[^0-9.]/g, ''));
        if (!(v > 0)) return this.setState({ msg: 'Type a number such as 2.10.', bad: true });
        if (Math.abs(v - real) < 0.015)
          return this.setState({
            ok: { ...s.ok, [s.i]: true },
            msg: 'Right. $' + c.p.toLocaleString('en-US') + ' ÷ (' + c.mi + ' + ' + c.dh + ') = ' + m(real) + '.',
            bad: false,
          });
        this.setState({
          bad: true,
          msg:
            Math.abs(v - c.p / c.mi) < 0.015
              ? 'That counts loaded miles only. Add the ' + c.dh + ' empty miles.'
              : 'Not yet. Divide the pay by loaded plus empty miles.',
        });
      },
      msg: s.msg,
      msgc: s.bad ? 'var(--stopink)' : 'var(--go)',
      solved: done,
      shown: m(c.p / c.mi),
      real: m(real),
      bar: Math.min(100, (real / 8) * 100).toFixed(1) + '%',
      mark: ((s.be / 8) * 100).toFixed(1) + '%',
      barc: real >= s.be ? 'var(--sign)' : 'var(--stop)',
      acts: ['Take it', 'Ask for more', 'Say no'].map((l) => ({
        l,
        on: act === l,
        bd: act === l ? 'var(--ink)' : 'var(--line)',
        go: () => this.setState({ act: { ...s.act, [s.i]: l } }),
      })),
      verdict: done && act ? why : '',
      vh: act === best ? 'Good call' : 'Better choice: ' + best.toLowerCase(),
      vbg: act === best ? 'var(--gobg)' : 'var(--warnbg)',
      vfg: act === best ? 'var(--go)' : 'var(--warnink)',
    };
  }

  render() {
    const v = this.values();
    return (
      <div style={S.root}>
        <div style={{ ...S.wrap, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px 40px', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div style={{ flex: '1 1 460px', minWidth: '0' }}>
              <h1 style={S.h1}>Which loads would you take?</h1>
              <p style={{ ...S.textMuted, marginTop: '10px' }}>
                Your carrier has a 26 ft box truck, empty in Atlanta, that can carry 10,000 lb. Pick a load, work out what it really pays
                per mile, then decide.
              </p>
            </div>
            <div style={{ flex: '0 1 300px', minWidth: '0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', gap: '10px' }}>
                <label htmlFor="be">Owner needs at least</label>
                <output htmlFor="be">{v.beText} a mile</output>
              </div>
              <input
                id="be"
                type="range"
                min="1.2"
                max="3"
                step="0.05"
                value={v.be}
                onChange={v.setBe}
                style={{ width: '100%', height: '44px', margin: '0', accentColor: 'var(--sign)', cursor: 'pointer' }}
              />
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 32px', alignItems: 'flex-start' }}>
            <div
              style={{
                flex: '999 1 560px',
                minWidth: '0',
                background: 'var(--asphalt)',
                color: '#ffffff',
                borderRadius: '14px',
                padding: '8px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              {v.loads.map((l, i_) => (
                <button
                  key={i_}
                  onClick={l.pick}
                  aria-pressed={l.on}
                  style={{
                    font: 'inherit',
                    width: '100%',
                    boxSizing: 'border-box',
                    textAlign: 'left',
                    border: '0',
                    borderRadius: '9px',
                    padding: '14px 16px',
                    background: l.bg,
                    color: l.fg,
                    cursor: 'pointer',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px 20px',
                    alignItems: 'center',
                  }}
                  type="button"
                >
                  <span style={{ flex: '2 1 230px', minWidth: '0' }}>
                    <span style={{ display: 'block', fontSize: '20px', lineHeight: '1.2', fontWeight: '800' }}>
                      {l.o} to {l.d}
                    </span>
                    <span style={{ ...S.mono, fontSize: '15px' }}>
                      {l.dh} empty + {l.mi} loaded miles, {l.wt} lb
                    </span>
                  </span>
                  <span style={{ ...S.mono, fontSize: '25px', fontWeight: '700' }}>{l.pay}</span>
                  <span style={{ flex: '0 1 120px', textAlign: 'right', fontWeight: '700', fontSize: '16px' }}>{l.st}</span>
                </button>
              ))}
            </div>
            <div style={{ flex: '1 1 340px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h2 style={S.h2}>
                {v.cur.o} to {v.cur.d}
              </h2>
              <form onSubmit={v.check} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'flex-end' }}>
                <div style={{ flex: '1 1 170px', minWidth: '0' }}>
                  <label htmlFor="rpm" style={{ display: 'block', fontWeight: '700', marginBottom: '4px' }}>
                    Real pay per mile, in dollars
                  </label>
                  <input
                    id="rpm"
                    type="text"
                    inputMode="decimal"
                    value={v.typed}
                    onChange={v.type}
                    placeholder="0.00"
                    style={{ ...S.input, width: '100%', fontSize: '22px', fontWeight: '700' }}
                  />
                </div>
                <button type="submit" style={S.btn}>
                  Check
                </button>
              </form>
              <p aria-live="polite" style={{ margin: '0', minHeight: '52px', fontWeight: '600', color: v.msgc }}>
                {v.msg}
              </p>
              {v.solved && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <div style={{ position: 'relative', height: '34px', background: 'var(--panel)', borderRadius: '5px' }}>
                      <div
                        style={{
                          position: 'absolute',
                          left: '0',
                          top: '0',
                          bottom: '0',
                          width: v.bar,
                          background: v.barc,
                          borderRadius: '5px',
                        }}
                      />
                      <div
                        style={{ position: 'absolute', top: '-6px', bottom: '-6px', left: v.mark, width: '4px', background: 'var(--ink)' }}
                      />
                    </div>
                    <p style={{ margin: '10px 0 0', fontSize: '16px' }}>
                      The load board shows {v.shown} a mile. The real figure is {v.real}. The dark line marks the {v.beText} the owner
                      needs.
                    </p>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {v.acts.map((a, i_) => (
                      <button
                        key={i_}
                        onClick={a.go}
                        aria-pressed={a.on}
                        style={{ ...S.btnPlain, flex: '1 1 90px', borderColor: a.bd }}
                        type="button"
                      >
                        {a.l}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {v.verdict && (
                <div aria-live="polite" style={{ background: v.vbg, color: v.vfg, borderRadius: '14px', padding: '18px 20px' }}>
                  <h3 style={S.h3}>{v.vh}</h3>
                  <p style={{ margin: '6px 0 0' }}>{v.verdict}</p>
                </div>
              )}
            </div>
          </div>
          <p style={{ margin: '0', fontSize: '15px', color: 'var(--mute)' }}>
            Sample loads. Real pay per mile = pay ÷ (loaded miles + empty miles).
          </p>
        </div>
      </div>
    );
  }
}
