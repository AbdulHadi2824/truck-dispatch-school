import { Component, Fragment } from 'react';
import { Link } from 'react-router';
import { L, TERMS, WRITTEN, minutes } from '../lib/content.js';
import Video from '../ui/Video.jsx';
import S from '../ui/styles.js';

export default class Lesson extends Component {
  constructor(p) {
    super(p);
    this.state = { m: 0, f: 1, a: {}, from: null, playing: false };
  }
  values() {
    const s = this.state,
      P = this.props,
      n = P.n,
      l = L[n],
      w = WRITTEN[n];
    const mins = minutes(l.d);
    const pager = [
      [n - 1, 'Previous lesson'],
      [n + 1, 'Next lesson'],
    ]
      .filter((x) => L[x[0]])
      .map((x) => ({ k: x[1], t: L[x[0]].t, to: '/lessons/' + x[0] }));
    const base = {
      endText: P.done ? 'You finished this lesson.' : 'Done with this lesson?',
      finishLabel: P.done ? 'Mark as not finished' : 'Finish and choose another',
      finish: P.onFinish,
      title: l.t,
      meta: l.l + ' of 34. ' + mins + ' min video' + (w ? ', then a ' + w.read : '') + '.',
      intro: w ? w.intro : l.x,
      url: l.u,
      start: s.from ? s.from[1] : 0,
      from: s.from ? s.from[0] : '',
      playing: s.playing,
      play: () => this.setState({ playing: true }),
      written: !!w,
      unwritten: !w,
      pager,
      samples: Object.keys(WRITTEN).map((k) => ({ l: L[k].l, t: L[k].t, to: '/lessons/' + k })),
      marks: [],
      at: {},
      chk: {},
      blocks: [],
      words: [],
      quiz: [],
      score: '',
      nx: {},
      fields: [],
      field: '',
    };
    if (!w) return base;
    const K = {
      ok: ['Good advice', 'var(--gobg)', 'var(--go)'],
      care: ['Be careful', 'var(--warnbg)', 'var(--warnink)'],
      stop: ['Do not copy this', 'var(--stopbg)', 'var(--stopink)'],
    };
    const c = w.marks[s.m] || w.marks[0],
      k = K[c[4]];
    const F = [
      ['Posted', '0:37', 'Posted 37 seconds ago. Good loads go fast, so call soon.'],
      ['DH-O', '90', 'Deadhead at origin: the truck drives 90 empty miles to reach the pickup. Nobody pays for those.'],
      ['Origin', 'Macon, GA', 'Where the truck picks up. Always check the state.'],
      ['Destination', 'Mobile, AL', 'Where it delivers. Search for loads out of here before you say yes.'],
      ['Truck', 'SB', 'Straight box truck. It must match what your carrier drives.'],
      ['Length', '26 ft', 'How long the truck needs to be.'],
      ['Weight', '7,800 lb', 'A 26 ft box truck usually carries under 10,000 lb, so this fits.'],
      ['Load', 'Full', 'Full means nothing else rides with it. Partial means you may add more.'],
      ['Miles', '328', 'Loaded miles only. Add the empty miles before you judge the pay.'],
      ['Pay', '$1,100', 'What the broker pays your carrier for the whole trip.'],
      ['Credit', '92', 'The broker’s credit score. Look for 80 or more.'],
      ['Factoring', 'Y', 'Y means factoring companies accept this broker. N or blank: avoid if you can.'],
    ];
    const Q = w.quiz,
      right = Q.filter((q, i) => s.a[i] === q[2]).length;
    return {
      ...base,
      at: { t: c[0], h: c[1], x: c[3] },
      chk: { k: k[0], bg: k[1], fg: k[2], x: c[5] },
      marks: w.marks.map((m, i) => {
        const on = i === s.m;
        return {
          t: m[0],
          h: m[1],
          on,
          pick: () => this.setState({ m: i, from: [m[0], m[2]], playing: true }),
          bg: on ? 'var(--sign)' : 'var(--bg)',
          fg: on ? '#ffffff' : 'var(--ink)',
          bd: on ? 'var(--sign)' : 'var(--line)',
        };
      }),
      blocks: w.blocks.map(([t, a, b]) => ({
        h: '',
        p: '',
        l: null,
        o: null,
        t: null,
        x: '',
        c: '',
        y: b || '',
        post: t === 'post',
        ...(t === 'o'
          ? { o: a.map((x, i) => ({ n: i + 1, x })) }
          : t === 't'
            ? { t: { h: a, r: b.map((r) => ({ a: r[0], b: r[1], c: r[2] })) } }
            : t === 'post'
              ? {}
              : { [t]: a }),
      })),
      words: w.words
        .map((x) => TERMS.find((y) => y[0] === x))
        .filter(Boolean)
        .map((x) => ({ a: x[0], b: x[1] })),
      fields: F.map((f, i) => ({
        k: f[0],
        v: f[1],
        on: i === s.f,
        pick: () => this.setState({ f: i }),
        bg: i === s.f ? 'var(--warn)' : '#3d4649',
        fg: i === s.f ? '#16211d' : '#ffffff',
      })),
      field: F[s.f][2],
      nx: { a: w.next[0], b: w.next[1], to: '/practice/' + w.next[2] },
      score: Object.keys(s.a).length ? right + ' of ' + Q.length + ' right' : '',
      quiz: Q.map((q, i) => {
        const a = s.a[i],
          done = a !== undefined;
        return {
          q: q[0],
          why: done ? (a === q[2] ? 'Right. ' : 'Not quite. ') + q[3] : '',
          o: q[1].map((t, j) => {
            const g = done && j === q[2],
              b = done && j === a && j !== q[2];
            return {
              t,
              on: a === j,
              pick: () => this.setState({ a: { ...s.a, [i]: j } }),
              bd: g ? 'var(--go)' : b ? 'var(--stopink)' : 'var(--line)',
              bg: g ? 'var(--gobg)' : b ? 'var(--stopbg)' : 'var(--bg)',
              fg: g ? 'var(--go)' : b ? 'var(--stopink)' : 'var(--ink)',
            };
          }),
        };
      }),
    };
  }

  render() {
    const v = this.values();
    return (
      <div style={S.root}>
        <div style={{ ...S.wrap, paddingTop: '26px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
          <div>
            <h1 style={S.h1}>{v.title}</h1>
            <p style={{ margin: '8px 0 0', fontWeight: '700', color: 'var(--mute)' }}>{v.meta}</p>
            <p style={{ margin: '14px 0 0', fontSize: '21px', lineHeight: '1.45', maxWidth: '60ch', textWrap: 'pretty' }}>{v.intro}</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 32px', alignItems: 'flex-start' }}>
            <div style={{ flex: '999 1 520px', minWidth: '0' }}>
              <Video url={v.url} title={v.title} start={v.start} from={v.from} playing={v.playing} onPlay={v.play} />
              {v.written && (
                <div
                  role="group"
                  aria-label="Jump to a part of the video"
                  style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '14px' }}
                >
                  {v.marks.map((m, i_) => (
                    <button
                      key={i_}
                      onClick={m.pick}
                      aria-pressed={m.on}
                      style={{
                        font: 'inherit',
                        fontSize: '16px',
                        fontWeight: '700',
                        minHeight: '44px',
                        padding: '6px 13px',
                        borderRadius: '8px',
                        border: `2px solid ${m.bd}`,
                        background: m.bg,
                        color: m.fg,
                        cursor: 'pointer',
                      }}
                      type="button"
                    >
                      {m.t} {m.h}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {v.written && (
              <div aria-live="polite" style={{ flex: '1 1 340px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ background: 'var(--panel)', borderRadius: '14px', padding: '20px 22px' }}>
                  <p style={{ margin: '0', fontWeight: '700', color: 'var(--mute)' }}>The video says, at {v.at.t}</p>
                  <h2 style={{ ...S.h2, marginTop: '2px' }}>{v.at.h}</h2>
                  <p style={{ margin: '8px 0 0' }}>{v.at.x}</p>
                </div>
                <div style={{ background: v.chk.bg, color: v.chk.fg, borderRadius: '14px', padding: '20px 22px' }}>
                  <p style={{ margin: '0', fontWeight: '800' }}>{v.chk.k}</p>
                  <p style={{ margin: '6px 0 0' }}>{v.chk.x}</p>
                </div>
              </div>
            )}
          </div>
          {v.unwritten && (
            <section style={{ background: 'var(--panel)', borderRadius: '14px', padding: '24px' }}>
              <h2 style={S.h2}>The written lesson is coming</h2>
              <p style={{ ...S.text, marginTop: '6px' }}>
                For now, watch the video and take notes. These lessons already have a full written version with examples and a quiz:
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '16px' }}>
                {v.samples.map((x, i_) => (
                  <Link key={i_} to={x.to} style={{ ...S.btnPlain, textAlign: 'left', display: 'inline-block', textDecoration: 'none' }}>
                    {x.l}: {x.t}
                  </Link>
                ))}
              </div>
            </section>
          )}
          {v.written && (
            <>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px 56px', alignItems: 'flex-start' }}>
                <article
                  aria-label="Written lesson"
                  style={{
                    flex: '999 1 560px',
                    minWidth: '0',
                    maxWidth: '760px',
                    fontSize: '18px',
                    lineHeight: '1.62',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                  }}
                >
                  {v.blocks.map((b, i_) => (
                    <Fragment key={i_}>
                      {b.h && (
                        <h2 style={{ margin: '22px 0 0', fontSize: '28px', lineHeight: '1.15', fontWeight: '800', textWrap: 'balance' }}>
                          {b.h}
                        </h2>
                      )}
                      {b.p && <p style={{ margin: '0', textWrap: 'pretty' }}>{b.p}</p>}
                      {b.l && (
                        <ul style={{ margin: '0', paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '7px' }}>
                          {b.l.map((i, i_) => (
                            <li key={i_}>{i}</li>
                          ))}
                        </ul>
                      )}
                      {b.o && (
                        <ol style={{ margin: '0', padding: '0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          {b.o.map((i, i_) => (
                            <li key={i_} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                              <span
                                style={{
                                  flex: 'none',
                                  boxSizing: 'border-box',
                                  width: '34px',
                                  height: '34px',
                                  borderRadius: '50%',
                                  background: 'var(--sign)',
                                  color: '#ffffff',
                                  fontSize: '17px',
                                  lineHeight: '1',
                                  paddingTop: '2px',
                                  fontWeight: '800',
                                  display: 'grid',
                                  placeItems: 'center',
                                }}
                              >
                                {i.n}
                              </span>
                              <span style={{ flex: '1', minWidth: '0', paddingTop: '2px' }}>{i.x}</span>
                            </li>
                          ))}
                        </ol>
                      )}
                      {b.t && (
                        <div style={{ overflowX: 'auto' }}>
                          <table
                            style={{
                              width: '100%',
                              minWidth: '320px',
                              borderCollapse: 'separate',
                              borderSpacing: '0',
                              fontSize: '16px',
                              lineHeight: '1.4',
                            }}
                          >
                            <thead>
                              <tr>
                                {b.t.h.map((c, i_) => (
                                  <th key={i_} scope="col" style={S.th}>
                                    {c}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {b.t.r.map((r, i_) => (
                                <tr key={i_}>
                                  <th scope="row" style={{ ...S.td, textAlign: 'left', width: '27%', overflowWrap: 'anywhere' }}>
                                    {r.a}
                                  </th>
                                  <td style={S.td}>{r.b}</td>
                                  <td style={{ ...S.td, width: '25%' }}>{r.c}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                      {b.x && (
                        <div style={{ background: 'var(--infobg)', borderRadius: '14px', padding: '18px 22px' }}>
                          <p style={{ margin: '0', fontWeight: '800', color: 'var(--info)' }}>Example</p>
                          <p style={{ margin: '2px 0 0', fontWeight: '800', fontSize: '20px', lineHeight: '1.3' }}>{b.x}</p>
                          <p style={{ margin: '8px 0 0' }}>{b.y}</p>
                        </div>
                      )}
                      {b.c && (
                        <div style={{ background: 'var(--warnbg)', color: 'var(--warnink)', borderRadius: '14px', padding: '18px 22px' }}>
                          <p style={{ margin: '0', fontWeight: '800', fontSize: '20px', lineHeight: '1.3' }}>{b.c}</p>
                          <p style={{ margin: '6px 0 0' }}>{b.y}</p>
                        </div>
                      )}
                      {b.post && (
                        <div>
                          <div
                            style={{
                              background: 'var(--asphalt)',
                              color: '#ffffff',
                              borderRadius: '14px',
                              padding: '10px',
                              display: 'grid',
                              gridTemplateColumns: 'repeat(auto-fit, minmax(min(150px, 45%), 1fr))',
                              gap: '6px',
                            }}
                          >
                            {v.fields.map((f, i_) => (
                              <button
                                key={i_}
                                onClick={f.pick}
                                aria-pressed={f.on}
                                style={{
                                  font: 'inherit',
                                  textAlign: 'left',
                                  lineHeight: '1.3',
                                  padding: '9px 11px',
                                  minHeight: '64px',
                                  borderRadius: '8px',
                                  border: '0',
                                  background: f.bg,
                                  color: f.fg,
                                  cursor: 'pointer',
                                }}
                                type="button"
                              >
                                <span style={{ display: 'block', fontSize: '15px' }}>{f.k}</span>
                                <span style={{ display: 'block', ...S.mono, fontSize: '17px', fontWeight: '700' }}>{f.v}</span>
                              </button>
                            ))}
                          </div>
                          <p aria-live="polite" style={{ margin: '12px 0 0', minHeight: '58px', fontWeight: '700' }}>
                            {v.field}
                          </p>
                        </div>
                      )}
                    </Fragment>
                  ))}
                </article>
                <aside
                  style={{
                    flex: '1 1 270px',
                    minWidth: '0',
                    background: 'var(--panel)',
                    borderRadius: '14px',
                    padding: '22px',
                    boxSizing: 'border-box',
                  }}
                >
                  <h2 style={S.h3}>New words in this lesson</h2>
                  <dl style={{ margin: '10px 0 0' }}>
                    {v.words.map((w, i_) => (
                      <div key={i_} style={{ borderTop: '1px solid var(--line)', padding: '10px 0' }}>
                        <dt style={{ fontWeight: '800' }}>{w.a}</dt>
                        <dd style={{ margin: '0' }}>{w.b}</dd>
                      </div>
                    ))}
                  </dl>
                </aside>
              </div>
              <section aria-labelledby="quiz">
                <div
                  style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: '6px 20px' }}
                >
                  <h2 id="quiz" style={S.h2}>
                    Did it stick?
                  </h2>
                  <p style={{ margin: '0', fontWeight: '700', color: 'var(--mute)' }}>{v.score}</p>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(310px, 100%), 1fr))',
                    gap: '24px 32px',
                    marginTop: '16px',
                  }}
                >
                  {v.quiz.map((q, i_) => (
                    <div key={i_} style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                      <h3 style={{ ...S.h3, minHeight: '48px' }}>{q.q}</h3>
                      {q.o.map((o, i_) => (
                        <button
                          key={i_}
                          onClick={o.pick}
                          aria-pressed={o.on}
                          style={{
                            font: 'inherit',
                            textAlign: 'left',
                            minHeight: '48px',
                            padding: '9px 14px',
                            borderRadius: '8px',
                            border: `2px solid ${o.bd}`,
                            background: o.bg,
                            color: o.fg,
                            cursor: 'pointer',
                            fontWeight: '600',
                          }}
                          type="button"
                        >
                          {o.t}
                        </button>
                      ))}
                      <p aria-live="polite" style={{ margin: '0', minHeight: '52px', color: 'var(--mute)' }}>
                        {q.why}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
              <div
                style={{
                  background: 'var(--gobg)',
                  borderRadius: '14px',
                  padding: '20px 22px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '14px 24px',
                }}
              >
                <p style={{ margin: '0', fontSize: '20px', fontWeight: '700', flex: '1 1 280px' }}>{v.nx.a}</p>
                <Link to={v.nx.to} style={{ ...S.btn, display: 'inline-block', textDecoration: 'none' }}>
                  {v.nx.b}
                </Link>
              </div>
            </>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '14px 24px' }}>
            <p style={{ margin: '0', fontSize: '20px', fontWeight: '700', flex: '1 1 280px' }}>{v.endText}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <Link to="/lessons" style={{ ...S.btnPlain, display: 'inline-block', textDecoration: 'none' }}>
                All lessons
              </Link>
              <button onClick={v.finish} style={S.btn} type="button">
                {v.finishLabel}
              </button>
            </div>
          </div>
          <nav
            aria-label="Previous and next lesson"
            style={{
              borderTop: '1px solid var(--line)',
              paddingTop: '18px',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '10px',
            }}
          >
            {v.pager.map((g, i_) => (
              <Link key={i_} to={g.to} style={{ ...S.btnPlain, textAlign: 'left', display: 'inline-block', textDecoration: 'none' }}>
                <span style={{ display: 'block', fontSize: '15px', fontWeight: '600', color: 'var(--mute)' }}>{g.k}</span>
                {g.t}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    );
  }
}
