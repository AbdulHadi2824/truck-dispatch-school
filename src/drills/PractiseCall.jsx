import { Component } from 'react';
import S from '../ui/styles.js';

export default class PractiseCall extends Component {
  constructor(p) {
    super(p);
    this.state = {
      n: 0,
      t: 4,
      log: [['r', 'Yeah, this is Ray.']],
      coach: 'Ray gets about ten of these calls a day. Say who you are and why you’re calling.',
    };
  }
  values() {
    const s = this.state,
      N = [
        [
          [
            'Hi Ray, this is Sana, an independent dispatcher. It’s a sales call. Can I have 30 seconds?',
            2,
            'Ha. At least you said it. Go on, thirty seconds.',
            'Honest and short. Asking permission makes a yes easy.',
          ],
          [
            'Hello sir, how are you today? How is your day going?',
            -1,
            'Who is this?',
            'Small talk from a stranger sounds like a script. Lead with your name and reason.',
          ],
          [
            'Hi Ray, I have loads available in your state right now.',
            -2,
            'Oh yeah? Which ones? Read me one.',
            'You have nothing to read out. Only say this with a real posting open in front of you.',
          ],
        ],
        [
          [
            'You’re running a 26 ft box out of Ocala, right? Do you book your own loads, or have someone?',
            2,
            'I do it myself. Every night after dinner, and I hate it.',
            'One specific fact and one easy question. Now you have a real problem to help with.',
          ],
          [
            'We are the best dispatch company with 15% higher rates guaranteed.',
            -3,
            'Guaranteed. Sure. Everybody says that.',
            'You can’t guarantee a rate, and Ray knows it.',
          ],
          [
            'What’s your average weekly gross?',
            -1,
            'That’s kind of personal, buddy.',
            'A fair question, but too early. Ask about lanes and annoyances first.',
          ],
        ],
        [
          [
            'What annoys you most about it?',
            2,
            'Driving back empty. I end up in South Georgia with nothing home.',
            'You found the problem: the backhaul. Everything you offer now should answer that.',
          ],
          [
            'I can take that off your hands. My fee is 6%.',
            0,
            'Six percent of what? You don’t know what I run.',
            'Not wrong, just rushed. Price means little before the problem is clear.',
          ],
          ['Most of our drivers make $10,000 a week.', -3, 'In a box truck? Come on.', 'Never claim drivers or results you don’t have.'],
        ],
        [
          [
            'I work from Pakistan on US hours. Can I text you two real loads home from South Georgia tomorrow?',
            3,
            'Pakistan, huh. Well, you’re up late. Sure, text me. If they’re real we’ll talk.',
            'You answered the question before it was asked, and offered something small and real.',
          ],
          [
            'Send me your MC and W-9 and we can start today.',
            -2,
            'I’m not sending my papers to someone I met two minutes ago.',
            'Documents come after trust, and after a written agreement.',
          ],
          [
            'Our office is in Georgia, so I know the area.',
            -4,
            'Which town?',
            'False, and one question ends it. Your real location is easier to defend.',
          ],
        ],
      ];
    const over = s.n >= N.length || s.t <= 0,
      win = s.t >= 8;
    return {
      live: !over,
      over,
      trust: Math.max(0, s.t),
      bars: Array.from({ length: 10 }, (_, i) => (i < s.t ? (s.t >= 6 ? 'var(--sign)' : 'var(--warn)') : 'var(--line)')),
      coach: s.coach,
      log: s.log.map(([w, x]) => ({
        who: w === 'r' ? 'Ray' : 'You',
        x,
        side: w === 'r' ? 'flex-start' : 'flex-end',
        bg: w === 'r' ? 'var(--panel)' : 'var(--sign)',
        fg: w === 'r' ? 'var(--ink)' : '#ffffff',
      })),
      opts: over
        ? []
        : N[s.n]
            .map((o, i) => o)
            .sort((a, b) => ((a[0].length * 7 + s.n) % 5) - ((b[0].length * 7 + s.n) % 5))
            .map((o) => ({
              t: o[0],
              go: () =>
                this.setState({
                  n: s.n + 1,
                  t: Math.min(10, Math.max(0, s.t + o[1])),
                  coach: o[3],
                  log: [...s.log, ['y', o[0]], ['r', o[2]]],
                }),
            })),
      eh: s.t <= 0 ? 'Ray hung up' : win ? 'Ray wants to see two loads' : 'Ray says maybe later',
      ex:
        s.t <= 0
          ? 'Trust ran out. Drop any claim you couldn’t prove and try again.'
          : win
            ? 'Send them tonight with the time you saw each one, and say they may go. Log a follow-up for tomorrow.'
            : 'Polite, but not a yes. Ask which day to call back, then log it.',
      ebg: s.t <= 0 ? 'var(--stopbg)' : win ? 'var(--gobg)' : 'var(--warnbg)',
      efg: s.t <= 0 ? 'var(--stopink)' : win ? 'var(--go)' : 'var(--warnink)',
      again: () =>
        this.setState({ n: 0, t: 4, log: [['r', 'Yeah, this is Ray.']], coach: 'Fresh call. Say who you are and why you’re calling.' }),
    };
  }

  render() {
    const v = this.values();
    return (
      <div style={S.root}>
        <div style={{ ...S.wrap, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <h1 style={S.h1}>Call Ray in Ocala</h1>
            <p style={{ ...S.textMuted, marginTop: '10px' }}>
              Ray owns one 26 ft box truck. It's 12:40 pm there and 10:40 pm in Pakistan. Choose what to say, and read it aloud first.
              Honest, specific answers earn Ray’s trust.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '28px 40px', alignItems: 'flex-start' }}>
            <div style={{ flex: '999 1 540px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div aria-live="polite" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {v.log.map((l, i_) => (
                  <div
                    key={i_}
                    style={{
                      alignSelf: l.side,
                      maxWidth: '86%',
                      background: l.bg,
                      color: l.fg,
                      borderRadius: '14px',
                      padding: '12px 17px',
                      fontSize: '18px',
                    }}
                  >
                    <strong style={{ fontSize: '15px' }}>{l.who}</strong>
                    <br />
                    {l.x}
                  </div>
                ))}
              </div>
              {v.live && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginTop: '10px' }}>
                  <h2 style={S.h3}>What do you say?</h2>
                  {v.opts.map((o, i_) => (
                    <button
                      key={i_}
                      onClick={o.go}
                      style={{
                        font: 'inherit',
                        fontSize: '18px',
                        textAlign: 'left',
                        minHeight: '56px',
                        padding: '12px 17px',
                        borderRadius: '10px',
                        border: '2px solid var(--line)',
                        background: 'var(--bg)',
                        color: 'var(--ink)',
                        cursor: 'pointer',
                      }}
                      type="button"
                    >
                      {o.t}
                    </button>
                  ))}
                </div>
              )}
              {v.over && (
                <div style={{ background: v.ebg, color: v.efg, borderRadius: '14px', padding: '20px 22px', marginTop: '8px' }}>
                  <h2 style={S.h2}>{v.eh}</h2>
                  <p style={{ margin: '6px 0 14px' }}>{v.ex}</p>
                  <button onClick={v.again} style={S.btnPlain} type="button">
                    Call again
                  </button>
                </div>
              )}
            </div>
            <aside
              style={{
                flex: '1 1 290px',
                minWidth: '0',
                boxSizing: 'border-box',
                background: 'var(--panel)',
                borderRadius: '14px',
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <h2 style={S.h3}>Ray's trust</h2>
                <span style={{ fontSize: '30px', lineHeight: '1', fontWeight: '800' }}>{v.trust}/10</span>
              </div>
              <div aria-hidden="true" style={{ display: 'grid', gridTemplateColumns: 'repeat(10, minmax(0, 1fr))', gap: '4px' }}>
                {v.bars.map((b, i_) => (
                  <span key={i_} style={{ height: '26px', borderRadius: '3px', background: b }} />
                ))}
              </div>
              <div aria-live="polite">
                <h3 style={S.h3}>Coach</h3>
                <p style={{ margin: '4px 0 0' }}>{v.coach}</p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    );
  }
}
