import { Component } from 'react';
import { Link } from 'react-router';
import { D, L, WRITTEN } from '../lib/content.js';
import { SEASONS } from '../lib/season.js';
import { callTimes, clock, halfHourInPakistan, pakistanGap } from '../lib/time.js';
import Weather from '../ui/Weather.jsx';
import S from '../ui/styles.js';

export default class Today extends Component {
  constructor(p) {
    super(p);
    this.state = { half: halfHourInPakistan() };
    this.calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  values() {
    const now = this.props.season,
      SC = SEASONS[now] || SEASONS.autumn;
    const P = this.props,
      day = P.day,
      d = D[day - 1],
      nx = D[day],
      s = this.state,
      g = pakistanGap(),
      done = P.daysDone.includes(day);
    const raw = [
      [
        'Watch',
        d.v.length
          ? d.v.every((n) => WRITTEN[n])
            ? 'Watch the video, then read the written lesson below it.'
            : 'Watch the video and take short notes.'
          : '',
        d.v,
      ],
      ['Look up', d.r],
      ['Do', d.do],
      ['Speak English for 20 minutes', 'Record yourself, then listen back once.'],
    ].filter((r) => r[1] || (r[2] || []).length);
    const cap = (x) => (x ? x[0].toUpperCase() + x.slice(1) + (/[.?!]$/.test(x) ? '' : '.') : '');
    const tasks = raw.map(([k, x, v], i) => {
      const id = day + '-' + i,
        on = !!P.ticks[id];
      return {
        k,
        x: cap(x),
        on,
        v: (v || []).map((n) => ({ l: L[n].l, t: L[n].t, d: L[n].d, to: '/lessons/' + n })),
        gap: (v || []).length ? '10px' : '0',
        bd: on ? 'var(--sign)' : 'var(--mute)',
        bg: on ? 'var(--sign)' : 'transparent',
        op: on ? 1 : 0,
        tick: () => P.onTick(id),
      };
    });
    const p = (day - 0.5) / 30,
      pk = s.half * 30;
    const zones = callTimes(pk, g).map((z) => {
      const best = z.status === 'Best',
        ok = best || z.status === 'OK';
      return {
        n: z.name,
        c: z.cities,
        t: clock(z.minutes),
        s: z.status,
        bg: best ? 'var(--sign)' : ok ? 'var(--gobg)' : 'var(--stopbg)',
        fg: best ? '#ffffff' : ok ? 'var(--go)' : 'var(--stopink)',
      };
    });
    return {
      day,
      title: d.t,
      week: d.w,
      weekTitle: d.wt.charAt(0).toLowerCase() + d.wt.slice(1),
      next: nx ? nx.t : 'Your decision',
      truckLeft: `calc(${(p * 100).toFixed(2)}% - ${Math.round(p * 178)}px)`,
      glide: this.calm ? 'none' : 'left 1.1s cubic-bezier(.3,.7,.2,1)',
      dashes: D.map((x) => ({ c: x.n === day ? '#ffffff' : P.daysDone.includes(x.n) ? '#ffc72c' : '#68757a' })),
      tasks,
      count: tasks.filter((t) => t.on).length + ' of ' + tasks.length + ' done',
      finish: cap(d.f),
      complete: P.onDone,
      doneLabel: done ? 'Mark as not finished' : 'Finish day ' + day,
      workTitle: P.current ? "Today's work" : 'Work for day ' + day,
      half: s.half,
      slide: (e) => this.setState({ half: Number(e.target.value) }),
      pk: clock(pk),
      zones,
      hours: g >= 600 ? 'US winter' : 'US summer',
      sc: SC,
      snow: SEASONS[now] ? SC.snow : 0,
      tip: SEASONS[now] ? SC.tip : '',
      now,
      seed: 8,
      flakes: now === 'winter' ? 120 : now === 'spring' ? 80 : 26,
    };
  }

  render() {
    const v = this.values();
    return (
      <div style={S.root}>
        <section aria-label="Your place on the 30-day road" style={{ position: 'relative', overflow: 'hidden', background: v.sc.sky }}>
          <svg
            aria-hidden="true"
            viewBox="0 0 160 160"
            style={{ position: 'absolute', right: '7%', top: '200px', width: '130px', height: '130px', opacity: v.sc.sun }}
          >
            <circle cx="80" cy="80" r="76" fill="#fff0b8" opacity=".35" />
            <circle cx="80" cy="80" r="52" fill="#ffe28a" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 200"
            preserveAspectRatio="none"
            style={{ position: 'absolute', left: '0', right: '0', bottom: '96px', width: '100%', height: '190px', display: 'block' }}
          >
            <path d="M0 120C120 70 210 60 330 96S560 130 680 78 900 30 1010 74 1140 110 1200 88V200H0Z" fill={v.sc.a} />
            <path d="M0 160C160 118 280 128 420 150S700 176 840 136 1080 112 1200 146V200H0Z" fill={v.sc.b} />
            <path d="M0 186C200 166 420 180 640 176S1000 164 1200 178V200H0Z" fill={v.sc.c} />
          </svg>
          <Weather season={v.now} count={v.flakes} seed={v.seed} />
          <div
            style={{
              position: 'relative',
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '0 clamp(16px, 4vw, 40px)',
              boxSizing: 'border-box',
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: 'clamp(16px, 4vw, 40px)',
                right: 'clamp(16px, 4vw, 40px)',
                top: '40px',
                height: '26px',
                borderTop: '5px solid #c9d2d4',
                borderBottom: '5px solid #98a5a8',
                boxSizing: 'border-box',
                background: 'repeating-linear-gradient(115deg, transparent 0 22px, #aeb9bc 22px 26px)',
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: 'clamp(16px, 4vw, 40px)',
                top: '28px',
                bottom: '0',
                width: '14px',
                background: 'linear-gradient(90deg, #d5dcde, #8b989b)',
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                right: 'clamp(16px, 4vw, 40px)',
                top: '28px',
                bottom: '0',
                width: '14px',
                background: 'linear-gradient(90deg, #d5dcde, #8b989b)',
              }}
            />
            <div
              style={{
                position: 'relative',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-start',
                gap: '18px 28px',
                padding: '24px clamp(24px, 4vw, 52px) 0',
              }}
            >
              <div style={{ flex: '999 1 420px', minWidth: '0' }}>
                <div
                  style={{
                    display: 'inline-block',
                    background: 'var(--sign)',
                    color: '#ffffff',
                    border: '3px solid #ffffff',
                    borderBottom: '0',
                    borderRadius: '10px 10px 0 0',
                    padding: '5px 16px 1px',
                    fontWeight: '800',
                    fontSize: '18px',
                    outline: '3px solid var(--sign)',
                    marginLeft: '14px',
                  }}
                >
                  Day {v.day} of 30
                </div>
                <div
                  style={{
                    position: 'relative',
                    background: 'var(--sign)',
                    color: '#ffffff',
                    borderRadius: '16px',
                    padding: '5px',
                    boxShadow: '0 10px 0 -4px rgba(10, 25, 25, 0.35)',
                  }}
                >
                  <div style={{ border: '3px solid #ffffff', borderRadius: '12px', padding: 'clamp(16px, 2.6vw, 28px)' }}>
                    <h1
                      style={{
                        margin: '0',
                        fontSize: 'clamp(34px, 5vw, 58px)',
                        lineHeight: '1.02',
                        fontWeight: '800',
                        letterSpacing: '-0.015em',
                        textWrap: 'balance',
                      }}
                    >
                      {v.title}
                    </h1>
                    <p style={{ margin: '10px 0 0', fontSize: '20px', fontWeight: '600' }}>
                      Week {v.week}: {v.weekTitle}
                    </p>
                  </div>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 600 20"
                    preserveAspectRatio="none"
                    style={{
                      position: 'absolute',
                      left: '14px',
                      right: '10px',
                      top: '-9px',
                      width: 'calc(100% - 20px)',
                      height: '17px',
                      opacity: v.snow,
                    }}
                  >
                    <path
                      d="M4 13C14 4 60 6 110 5S220 1 300 5 430 2 500 5 585 5 596 13C588 19 560 14 530 15S470 20 430 14 340 17 290 14 200 20 150 14 60 18 30 15 8 19 4 13Z"
                      fill="#f7fbfd"
                    />
                  </svg>
                </div>
              </div>
              <div
                style={{
                  position: 'relative',
                  flex: '1 1 250px',
                  minWidth: '0',
                  background: 'var(--sign)',
                  color: '#ffffff',
                  borderRadius: '14px',
                  padding: '5px',
                  marginTop: '26px',
                  boxShadow: '0 10px 0 -4px rgba(10, 25, 25, 0.35)',
                }}
              >
                <div style={{ border: '3px solid #ffffff', borderRadius: '10px', padding: '14px 18px' }}>
                  <p style={{ margin: '0', fontSize: '17px', fontWeight: '600' }}>Up next</p>
                  <p style={{ margin: '2px 0 0', fontSize: '25px', lineHeight: '1.12', fontWeight: '800' }}>{v.next}</p>
                </div>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 20"
                  preserveAspectRatio="none"
                  style={{
                    position: 'absolute',
                    left: '10px',
                    right: '10px',
                    top: '-9px',
                    width: 'calc(100% - 20px)',
                    height: '17px',
                    opacity: v.snow,
                  }}
                >
                  <path
                    d="M4 13C14 4 60 6 110 5S220 1 300 5 430 2 500 5 585 5 596 13C588 19 560 14 530 15S470 20 430 14 340 17 290 14 200 20 150 14 60 18 30 15 8 19 4 13Z"
                    fill="#f7fbfd"
                  />
                </svg>
              </div>
            </div>
            <div style={{ position: 'relative', height: '176px' }}>
              <svg
                role="img"
                aria-label={`Box truck at day ${v.day} on the road`}
                viewBox="0 0 230 112"
                style={{ position: 'absolute', bottom: '-4px', left: v.truckLeft, width: '178px', height: '87px', transition: v.glide }}
              >
                <ellipse cx="116" cy="106" rx="108" ry="6" fill="#141a1b" opacity=".5" />
                <rect x="4" y="6" width="146" height="78" rx="3" fill="#f7f8f5" />
                <rect x="4" y="62" width="146" height="22" fill="#d3dad6" />
                <path d="M4 9a3 3 0 0 1 3-3h140a3 3 0 0 1 3 3v3H4Z" fill="#ffffff" />
                <path
                  opacity={v.snow}
                  d="M2 9C4 1 26 2 48 2S98-1 122 2s29 0 30 7c-6 4-14 0-24 2s-22 2-36 0-30 3-46 0-30 3-44-2Z"
                  fill="#ffffff"
                />
                <rect x="4" y="38" width="146" height="12" fill="#b01c2e" />
                <path d="M154 28h34c5 0 8 2 11 7l12 21c9 2 14 5 14 13v15h-71Z" fill="#b01c2e" />
                <path d="M154 68h71v16h-71Z" fill="#7f1220" />
                <path d="M166 35h20c4 0 6 1 8 4l9 17h-37Z" fill="#bcdbe6" />
                <path d="M166 35h12l-8 21h-4Z" fill="#e4f2f6" />
                <rect x="217" y="68" width="8" height="8" rx="2" fill="#ffe08a" />
                <rect x="2" y="84" width="224" height="6" fill="#20282a" />
                <circle cx="42" cy="92" r="16" fill="#161b1c" />
                <circle cx="42" cy="92" r="7" fill="#b9c3c5" />
                <circle cx="190" cy="92" r="16" fill="#161b1c" />
                <circle cx="190" cy="92" r="7" fill="#b9c3c5" />
              </svg>
            </div>
          </div>
          <div
            style={{
              position: 'relative',
              background: 'var(--asphalt)',
              color: '#ffffff',
              borderTop: '5px solid #e9ece8',
              paddingBottom: '14px',
            }}
          >
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 clamp(16px, 4vw, 40px)', boxSizing: 'border-box' }}>
              <div
                aria-hidden="true"
                style={{
                  height: '6px',
                  margin: '30px 0 16px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(30, minmax(0, 1fr))',
                  gap: 'clamp(2px, 0.8vw, 12px)',
                }}
              >
                {v.dashes.map((d, i_) => (
                  <span key={i_} style={{ background: d.c, borderRadius: '1px' }} />
                ))}
              </div>
              <div style={{ display: 'flex', fontSize: '15px', fontWeight: '700' }}>
                <span style={{ flex: '5 1 0' }}>Week 1</span>
                <span style={{ flex: '5 1 0' }}>2</span>
                <span style={{ flex: '7 1 0' }}>3</span>
                <span style={{ flex: '6 1 0' }}>4</span>
                <span style={{ flex: '7 1 0' }}>5</span>
              </div>
            </div>
          </div>
        </section>
        <div style={{ ...S.wrap, display: 'flex', flexWrap: 'wrap', gap: '40px 56px' }}>
          <section
            aria-labelledby="work"
            style={{ flex: '999 1 480px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '18px' }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: '4px 20px' }}>
              <h2 id="work" style={S.h2}>
                {v.workTitle}
              </h2>
              <p style={{ margin: '0', color: 'var(--mute)', fontWeight: '600' }}>{v.count}</p>
            </div>
            <div>
              {v.tasks.map((t, i_) => (
                <div
                  key={i_}
                  style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', borderTop: '1px solid var(--line)', padding: '14px 0' }}
                >
                  <button
                    onClick={t.tick}
                    aria-pressed={t.on}
                    aria-label={`Mark done: ${t.k}`}
                    style={{
                      flex: 'none',
                      width: '44px',
                      height: '44px',
                      borderRadius: '8px',
                      border: `2px solid ${t.bd}`,
                      background: t.bg,
                      color: '#ffffff',
                      cursor: 'pointer',
                      padding: '0',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                    type="button"
                  >
                    <svg
                      aria-hidden="true"
                      width="22"
                      height="22"
                      viewBox="0 0 22 22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.4"
                      opacity={t.op}
                    >
                      <path d="M4 11.5l5 5L18.500 6" />
                    </svg>
                  </button>
                  <div style={{ flex: '1 1 0', minWidth: '0' }}>
                    <h3 style={S.h3}>{t.k}</h3>
                    <p style={S.text}>{t.x}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: t.gap }}>
                      {t.v.map((v, i_) => (
                        <Link
                          key={i_}
                          to={v.to}
                          style={{ ...S.btnPlain, textAlign: 'left', display: 'inline-block', textDecoration: 'none' }}
                        >
                          {v.l}: {v.t} <span style={{ fontWeight: '400', color: 'var(--mute)' }}>{v.d}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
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
              <div style={{ flex: '1 1 260px', minWidth: '0' }}>
                <p style={{ margin: '0', fontWeight: '700', color: 'var(--go)' }}>You're finished when</p>
                <p style={{ margin: '2px 0 0', fontSize: '20px', lineHeight: '1.3', fontWeight: '700' }}>{v.finish}</p>
              </div>
              <button onClick={v.complete} style={S.btn} type="button">
                {v.doneLabel}
              </button>
            </div>
            {v.tip && (
              <section style={{ background: 'var(--infobg)', borderRadius: '14px', padding: '20px 22px' }}>
                <h2 style={S.h3}>{v.sc.n} on the road</h2>
                <p style={{ margin: '6px 0 0' }}>{v.tip}</p>
              </section>
            )}
          </section>
          <div style={{ flex: '1 1 340px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <section aria-labelledby="clock" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h2 id="clock" style={S.h2}>
                Can I call right now?
              </h2>
              <p style={S.textMuted}>
                Move the slider to your time. You’ll see what time it is for the truck owner, and whether it’s polite to call.
              </p>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '12px' }}>
                <label htmlFor="khi" style={{ fontWeight: '700' }}>
                  In Pakistan
                </label>
                <output htmlFor="khi" style={{ fontSize: '38px', lineHeight: '1', fontWeight: '800' }}>
                  {v.pk}
                </output>
              </div>
              <input
                id="khi"
                type="range"
                min="0"
                max="47"
                step="1"
                value={v.half}
                onChange={v.slide}
                style={{ width: '100%', height: '44px', margin: '0', accentColor: 'var(--sign)', cursor: 'pointer' }}
              />
              <div>
                {v.zones.map((z, i_) => (
                  <div
                    key={i_}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      borderTop: '1px solid var(--line)',
                      padding: '10px 0',
                    }}
                  >
                    <div style={{ minWidth: '0' }}>
                      <strong>{z.n}</strong>
                      <br />
                      <span style={{ color: 'var(--mute)', fontSize: '15px' }}>{z.c}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ fontWeight: '700', whiteSpace: 'nowrap' }}>{z.t}</span>
                      <span
                        style={{
                          minWidth: '82px',
                          textAlign: 'center',
                          fontSize: '15px',
                          fontWeight: '700',
                          padding: '5px 8px',
                          borderRadius: '6px',
                          background: z.bg,
                          color: z.fg,
                        }}
                      >
                        {z.s}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <p style={{ margin: '0', fontSize: '15px', color: 'var(--mute)' }}>
                The best time is about 12 to 2 pm, when many drivers take a break. Never call before 8 am or after 9 pm their time. Uses{' '}
                {v.hours} hours.
              </p>
            </section>
          </div>
        </div>
      </div>
    );
  }
}
