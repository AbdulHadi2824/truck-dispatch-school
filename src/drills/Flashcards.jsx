import { Component } from 'react';
import { TERMS } from '../lib/content.js';
import S from '../ui/styles.js';

export default class Flashcards extends Component {
  constructor(p) {
    super(p);
    this.state = { d: 's', i: { s: 0, w: 0 }, f: false };
  }
  values() {
    const s = this.state,
      W = TERMS;
    const S =
      'AL Alabama C|AR Arkansas C|AZ Arizona M|CA California P|CO Colorado M|CT Connecticut E|DE Delaware E|FL Florida EC|GA Georgia E|IA Iowa C|ID Idaho MP|IL Illinois C|IN Indiana EC|KS Kansas CM|KY Kentucky EC|LA Louisiana C|MA Massachusetts E|MD Maryland E|ME Maine E|MI Michigan EC|MN Minnesota C|MO Missouri C|MS Mississippi C|MT Montana M|NC North_Carolina E|ND North_Dakota CM|NE Nebraska CM|NH New_Hampshire E|NJ New_Jersey E|NM New_Mexico M|NV Nevada P|NY New_York E|OH Ohio E|OK Oklahoma C|OR Oregon PM|PA Pennsylvania E|RI Rhode_Island E|SC South_Carolina E|SD South_Dakota CM|TN Tennessee CE|TX Texas CM|UT Utah M|VA Virginia E|VT Vermont E|WA Washington P|WI Wisconsin C|WV West_Virginia E|WY Wyoming M'
        .split('|')
        .map((x) => x.split(' '));
    const Z = { E: 'Eastern', C: 'Central', M: 'Mountain', P: 'Pacific' },
      st = s.d === 's',
      deck = st ? S : W,
      K = this.props.known,
      known = K[s.d],
      n = deck.length,
      all = known.length === n,
      i = s.i[s.d] % n,
      c = deck[i];
    const next = (k) => {
      let j = i;
      for (let q = 0; q < n; q++) {
        j = (j + 1) % n;
        if (!k.includes(j)) break;
      }
      this.props.onKnown({ ...K, [s.d]: k });
      this.setState({ f: false, i: { ...s.i, [s.d]: j } });
    };
    const zone = st
      ? c[0] === 'AZ'
        ? 'Mountain, no daylight saving in most of the state'
        : c[2].length > 1
          ? 'Mostly ' + Z[c[2][0]] + ', part ' + Z[c[2][1]] + '. Check the city.'
          : Z[c[2]] + ' time'
      : '';
    return {
      head: st ? 'Which state, which time zone?' : 'What does it mean?',
      decks: [
        ['s', 'States'],
        ['w', 'Job words'],
      ].map(([k, l]) => {
        const on = k === s.d;
        return {
          l,
          on,
          go: () => this.setState({ d: k, f: false }),
          bg: on ? 'var(--sign)' : 'var(--bg)',
          fg: on ? '#ffffff' : 'var(--ink)',
          bd: on ? 'var(--sign)' : 'var(--line)',
        };
      }),
      flip: () => this.setState({ f: !s.f }),
      bg: s.f ? '#14509c' : 'var(--sign)',
      size: st && !s.f ? '150px' : 'clamp(32px, 6vw, 50px)',
      big: all ? 'Deck finished' : !s.f ? c[0] : st ? c[1].replace('_', ' ') : c[0],
      small: all ? 'You knew every card. Come back tomorrow.' : !s.f ? 'Say it aloud, then tap to turn' : st ? zone : c[1],
      again: () => (all ? (this.props.onKnown({ ...K, [s.d]: [] }), this.setState({ f: false })) : next(known)),
      know: () => {
        if (!all) next(known.includes(i) ? known : [...known, i]);
      },
      pct: ((known.length / n) * 100).toFixed(1) + '%',
      prog: known.length + ' of ' + n + ' known' + (st ? '. Day 3 target is 35.' : ''),
    };
  }

  render() {
    const v = this.values();
    return (
      <div style={S.root}>
        <div style={{ ...S.wrap, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '22px' }}>
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '14px 30px',
            }}
          >
            <h1 style={S.h1}>{v.head}</h1>
            <div style={{ display: 'flex', gap: '8px' }}>
              {v.decks.map((d, i_) => (
                <button
                  key={i_}
                  onClick={d.go}
                  aria-pressed={d.on}
                  style={{ ...S.btnPlain, background: d.bg, color: d.fg, borderColor: d.bd }}
                  type="button"
                >
                  {d.l}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={v.flip}
            aria-live="polite"
            style={{
              font: 'inherit',
              width: '100%',
              maxWidth: '660px',
              minHeight: '340px',
              padding: '6px',
              border: '0',
              borderRadius: '26px',
              background: v.bg,
              color: '#ffffff',
              cursor: 'pointer',
              display: 'flex',
            }}
            type="button"
          >
            <span
              style={{
                flex: '1',
                minWidth: '0',
                border: '4px solid #ffffff',
                borderRadius: '20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                padding: '24px',
                textAlign: 'center',
              }}
            >
              <span style={{ fontSize: v.size, lineHeight: '1', fontWeight: '800', letterSpacing: '-0.01em', overflowWrap: 'anywhere' }}>
                {v.big}
              </span>
              <span style={{ fontSize: '21px', fontWeight: '600', maxWidth: '30ch' }}>{v.small}</span>
            </span>
          </button>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
            <button onClick={v.again} style={S.btnPlain} type="button">
              Show me again
            </button>
            <button onClick={v.know} style={S.btn} type="button">
              I knew it
            </button>
          </div>
          <div style={{ width: '100%', maxWidth: '660px' }}>
            <div style={{ height: '14px', background: 'var(--panel)', borderRadius: '7px', overflow: 'hidden' }}>
              <div style={{ height: '14px', width: v.pct, background: 'var(--sign)' }} />
            </div>
            <p style={{ margin: '8px 0 0', textAlign: 'center', fontWeight: '600' }}>{v.prog}</p>
          </div>
        </div>
      </div>
    );
  }
}
