import { Component } from 'react';
import { Link } from 'react-router';
import CheckBroker from '../drills/CheckBroker.jsx';
import CheckContract from '../drills/CheckContract.jsx';
import Flashcards from '../drills/Flashcards.jsx';
import PickLoad from '../drills/PickLoad.jsx';
import PractiseCall from '../drills/PractiseCall.jsx';
import S from '../ui/styles.js';

export default class Practice extends Component {
  values() {
    const d = this.props.drill,
      G = 'var(--sign)',
      B = '#14509c',
      Y = 'var(--warn)';
    const A = [
      [
        'pick-a-load',
        'Pick a load',
        'Work out what each load really pays, then take it, ask for more, or say no.',
        'Goes with topic 4',
        G,
        '#ffffff',
      ],
      [
        'check-a-broker',
        'Check a broker',
        'Two brokers email you. Run five checks and find out who is real.',
        'Goes with topic 6',
        Y,
        '#16211d',
      ],
      [
        'check-a-contract',
        'Check a contract',
        'Compare a load contract with your notes and find three mistakes.',
        'Goes with topics 3 and 5',
        B,
        '#ffffff',
      ],
      ['practise-a-call', 'Practise a call', 'Talk to a truck owner who gets ten sales calls a day.', 'Goes with topic 9', G, '#ffffff'],
      [
        'flashcards',
        'Flashcards',
        'Learn the 48 mainland US states, their time zones, and the words of the job.',
        'Goes with topics 1 and 3',
        B,
        '#ffffff',
      ],
    ];
    const o = {
      home: !d,
      open: !!d,
      drills: A.map((a) => ({
        t: a[1],
        x: a[2],
        m: a[3],
        bg: a[4],
        fg: a[5],
        cur: a[0] === d ? 'page' : undefined,
        tb: a[0] === d ? 'var(--ink)' : 'transparent',
        to: '/practice/' + a[0],
      })),
    };
    o.load = d === 'pick-a-load';
    o.broker = d === 'check-a-broker';
    o.rate = d === 'check-a-contract';
    o.call = d === 'practise-a-call';
    o.cards = d === 'flashcards';
    o.known = this.props.known;
    o.onKnown = this.props.onKnown;
    return o;
  }

  render() {
    const v = this.values();
    return (
      <div style={S.root}>
        {v.home && (
          <div style={{ ...S.wrap, display: 'flex', flexDirection: 'column', gap: '26px' }}>
            <div>
              <h1 style={S.h1}>Make your mistakes here first</h1>
              <p style={{ ...S.textMuted, marginTop: '10px' }}>
                Five exercises that copy the real job. Every load, broker and caller here is invented, so nothing can go wrong.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px' }}>
              {v.drills.map((d, i_) => (
                <Link
                  key={i_}
                  to={d.to}
                  style={{
                    font: 'inherit',
                    textAlign: 'left',
                    cursor: 'pointer',
                    padding: '5px',
                    border: '0',
                    borderRadius: '16px',
                    background: d.bg,
                    color: d.fg,
                    minHeight: '230px',
                    flex: '1 1 320px',
                    minWidth: '0',
                    display: 'flex',
                    textDecoration: 'none',
                  }}
                >
                  <span
                    style={{
                      flex: '1',
                      minWidth: '0',
                      border: `3px solid ${d.fg}`,
                      borderRadius: '12px',
                      padding: '20px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                    }}
                  >
                    <span style={{ fontSize: '30px', lineHeight: '1.05', fontWeight: '800' }}>{d.t}</span>
                    <span style={{ fontSize: '18px', lineHeight: '1.4' }}>{d.x}</span>
                    <span style={{ marginTop: 'auto', fontWeight: '700' }}>{d.m}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
        {v.open && (
          <div>
            <div style={{ background: 'var(--panel)', borderBottom: '1px solid var(--line)' }}>
              <div
                style={{
                  maxWidth: '1200px',
                  margin: '0 auto',
                  padding: '8px clamp(16px, 4vw, 40px)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '4px',
                }}
              >
                <Link
                  to="/practice"
                  style={{
                    font: 'inherit',
                    fontWeight: '700',
                    minHeight: '44px',
                    boxSizing: 'border-box',
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '4px 12px 4px 0',
                    border: '0',
                    background: 'none',
                    color: 'var(--info)',
                    cursor: 'pointer',
                    textDecoration: 'none',
                  }}
                >
                  All practice
                </Link>
                {v.drills.map((d, i_) => (
                  <Link
                    key={i_}
                    to={d.to}
                    aria-current={d.cur}
                    style={{
                      font: 'inherit',
                      fontSize: '16px',
                      fontWeight: '700',
                      minHeight: '44px',
                      boxSizing: 'border-box',
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '4px 12px',
                      borderRadius: '7px',
                      border: `2px solid ${d.tb}`,
                      background: 'transparent',
                      color: 'var(--ink)',
                      cursor: 'pointer',
                      textDecoration: 'none',
                    }}
                  >
                    {d.t}
                  </Link>
                ))}
              </div>
            </div>
            {v.load && <PickLoad />}
            {v.broker && <CheckBroker />}
            {v.rate && <CheckContract />}
            {v.call && <PractiseCall />}
            {v.cards && <Flashcards known={v.known} onKnown={v.onKnown} />}
          </div>
        )}
      </div>
    );
  }
}
