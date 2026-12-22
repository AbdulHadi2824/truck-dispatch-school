import { Component } from 'react';
import S from '../ui/styles.js';

export default class CheckBroker extends Component {
  constructor(p) {
    super(p);
    this.state = { c: 0, run: {}, v: {} };
  }
  values() {
    const s = this.state;
    const C = [
      {
        bad: true,
        name: 'Mark Ellis, Northline Freight',
        email: 'mark@northline-loads.example',
        sub: 'Hotshot load, ready now, $9,200',
        body: 'Hi, we have one hotshot load, Fresno CA to Norfolk VA. Paying $9,200 all in.\n\nPlease send your packet and sign the rate con in the next 15 minutes, other trucks are waiting. If anything is wrong we will correct it later.\n\nMark\n(555) 013-0177',
        k: [
          ['MC number on FMCSA', 'Active, with broker authority and bond. It belongs to the real Northline Freight.', 1],
          ['Email domain', 'Their website is northlinefreight.example. This email came from northline-loads.example.', 0],
          ['Phone the official number', 'You call the number on the website. They have no Mark Ellis and no Fresno load.', 0],
          ['Credit score and days to pay', 'Score 94, pays in 28 days. Again, that is the real company’s score.', 1],
          ['Is the rate believable?', 'Similar loads today pay far less. The extra money is the bait.', 0],
        ],
        y: 'Three checks fail. The MC and score are real because the scammer borrowed a real company’s name.',
      },
      {
        bad: false,
        name: 'Dana Whitlock, Pine Ridge Logistics',
        email: 'dana.whitlock@pineridgelogistics.example',
        sub: 'Macon GA to Mobile AL, Thursday',
        body: 'Hi, following up on your call. 26 ft box, 7,800 lb of boxed shelving, one pick, one drop.\n\n$1,100 all in. Pickup Thursday 8 to 11 am, delivery Friday by noon. Rate con attached, read it over and call me with any changes.\n\nDana\n(555) 014-0122',
        k: [
          ['MC number on FMCSA', 'Active, with broker authority and bond.', 1],
          ['Email domain', 'Matches the website, letter by letter.', 1],
          ['Phone the official number', 'The front desk puts you through to Dana, who confirms the load.', 1],
          ['Credit score and days to pay', 'Score 88, pays in 32 days. Above the floor of 80.', 1],
          ['Is the rate believable?', 'In line with similar loads today.', 1],
        ],
        y: 'All five checks pass. Now read the rate con against your notes before anyone signs.',
      },
    ];
    const c = C[s.c],
      r = s.run[s.c] || [],
      all = r.length === 5,
      v = s.v[s.c],
      right = v && (v === 'walk') === c.bad;
    const say = (x) => this.setState({ v: { ...s.v, [s.c]: x } });
    return {
      cases: ['Email 1', 'Email 2'].map((l, i) => {
        const on = i === s.c;
        return {
          l,
          on,
          go: () => this.setState({ c: i }),
          bg: on ? 'var(--sign)' : 'var(--bg)',
          fg: on ? '#ffffff' : 'var(--ink)',
          bd: on ? 'var(--sign)' : 'var(--line)',
        };
      }),
      m: c,
      checks: c.k.map((k, i) => {
        const d = r.includes(i);
        return {
          k: k[0],
          x: d ? k[1] : 'Not checked yet',
          done: d,
          w: d ? 600 : 400,
          col: !d ? 'var(--mute)' : k[2] ? 'var(--go)' : 'var(--stopink)',
          b: d ? (k[2] ? 'Pass' : 'Fail') : 'Check',
          bd: d ? 'transparent' : 'var(--sign)',
          bg: d ? (k[2] ? 'var(--gobg)' : 'var(--stopbg)') : 'var(--bg)',
          fg: d ? (k[2] ? 'var(--go)' : 'var(--stopink)') : 'var(--ink)',
          run: () => {
            if (!d) this.setState({ run: { ...s.run, [s.c]: [...r, i] } });
          },
        };
      }),
      vh: !v
        ? all
          ? 'All checks done. What do you do?'
          : 5 - r.length + ' checks left'
        : right
          ? all
            ? 'Right decision'
            : 'Right, but you guessed'
          : 'Look again',
      vx: !v
        ? all
          ? 'Decide using what you found, not how the email sounds.'
          : 'You can decide early, but on a real load you never should.'
        : all
          ? (right
              ? ''
              : c.bad
                ? 'Booking this puts your carrier’s documents and freight in a stranger’s hands. '
                : 'You just turned down a good load. ') + c.y
          : 'Finish the remaining checks to see why.',
      vbg: !v ? 'var(--panel)' : right ? 'var(--gobg)' : 'var(--stopbg)',
      vfg: !v ? 'var(--ink)' : right ? 'var(--go)' : 'var(--stopink)',
      book: () => say('book'),
      walk: () => say('walk'),
    };
  }

  render() {
    const v = this.values();
    return (
      <div style={S.root}>
        <div style={{ ...S.wrap, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 30px', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div style={{ flex: '1 1 460px', minWidth: '0' }}>
              <h1 style={S.h1}>Is this broker real?</h1>
              <p style={{ ...S.textMuted, marginTop: '10px' }}>
                A broker finds trucks for companies with freight. Scammers pretend to be brokers, so run all five checks before you decide.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              {v.cases.map((c, i_) => (
                <button
                  key={i_}
                  onClick={c.go}
                  aria-pressed={c.on}
                  style={{ ...S.btnPlain, background: c.bg, color: c.fg, borderColor: c.bd }}
                  type="button"
                >
                  {c.l}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '28px 36px', alignItems: 'flex-start' }}>
            <article
              aria-label="Email from broker"
              style={{
                flex: '1 1 380px',
                minWidth: '0',
                boxSizing: 'border-box',
                background: 'var(--panel)',
                borderRadius: '14px',
                padding: '24px',
              }}
            >
              <p style={{ margin: '0', fontSize: '16px', overflowWrap: 'anywhere' }}>
                <strong>{v.m.name}</strong>
                <br />
                {v.m.email}
              </p>
              <h2 style={{ ...S.h2, margin: '14px 0 12px' }}>{v.m.sub}</h2>
              <p style={{ margin: '0', whiteSpace: 'pre-line' }}>{v.m.body}</p>
            </article>
            <div style={{ flex: '1.3 1 440px', minWidth: '0' }}>
              {v.checks.map((c, i_) => (
                <div
                  key={i_}
                  style={{
                    borderTop: '1px solid var(--line)',
                    padding: '14px 0',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px 16px',
                    alignItems: 'center',
                  }}
                >
                  <div style={{ flex: '1 1 260px', minWidth: '0' }}>
                    <h3 style={S.h3}>{c.k}</h3>
                    <p style={{ margin: '2px 0 0', color: c.col, fontWeight: c.w }}>{c.x}</p>
                  </div>
                  <button
                    onClick={c.run}
                    disabled={c.done}
                    style={{
                      font: 'inherit',
                      fontWeight: '700',
                      minHeight: '44px',
                      minWidth: '104px',
                      padding: '6px 16px',
                      borderRadius: '8px',
                      border: `2px solid ${c.bd}`,
                      background: c.bg,
                      color: c.fg,
                      cursor: 'pointer',
                    }}
                    type="button"
                  >
                    {c.b}
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div
            style={{
              background: v.vbg,
              color: v.vfg,
              borderRadius: '14px',
              padding: '20px 22px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '14px 24px',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div aria-live="polite" style={{ flex: '1 1 340px', minWidth: '0' }}>
              <h2 style={S.h2}>{v.vh}</h2>
              <p style={{ margin: '6px 0 0' }}>{v.vx}</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <button onClick={v.book} style={S.btnPlain} type="button">
                Work with them
              </button>
              <button onClick={v.walk} style={S.btnPlain} type="button">
                Walk away
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
