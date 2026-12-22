import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate, useNavigationType, useParams } from 'react-router';
import { D, L } from './lib/content.js';
import { currentDay, load, nextLesson, save, toggle, watch } from './lib/progress.js';
import { SEASONS, calendar } from './lib/season.js';
import CallLog from './pages/CallLog.jsx';
import Lesson from './pages/Lesson.jsx';
import Lessons from './pages/Lessons.jsx';
import Plan from './pages/Plan.jsx';
import Practice from './pages/Practice.jsx';
import Today from './pages/Today.jsx';
import Tools from './pages/Tools.jsx';
import Warnings from './pages/Warnings.jsx';
import S from './ui/styles.js';
import Weather from './ui/Weather.jsx';

const SITE = 'Truck dispatch school';
const NAV = [
  ['/', 'Today'],
  ['/lessons', 'Lessons'],
  ['/plan', 'Plan'],
  ['/practice', 'Practice'],
  ['/warnings', 'Warnings'],
  ['/tools', 'Tools'],
  ['/calls', 'Call log'],
];
const DRILLS = {
  'pick-a-load': 'Pick a load',
  'check-a-broker': 'Check a broker',
  'check-a-contract': 'Check a contract',
  'practise-a-call': 'Practise a call',
  flashcards: 'Flashcards',
};
const edge = { maxWidth: 1200, margin: '0 auto', boxSizing: 'border-box' };
const side = 'clamp(16px, 4vw, 40px)';

function pageTitle(path) {
  const [, page, item] = path.split('/');
  if (page === 'lessons' && L[item]) return L[item].t;
  if (page === 'practice' && DRILLS[item]) return DRILLS[item];
  if (page === 'day') return `Day ${item}`;
  return NAV.find(([to]) => to === path)?.[1];
}

// New pages open at the top. The browser's back button, and going from a lesson to the menu, return to the old place.
function useScroll() {
  const { pathname } = useLocation();
  const type = useNavigationType();
  const path = useRef(pathname);
  const places = useRef({});
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    const remember = () => {
      places.current[path.current] = window.scrollY;
    };
    window.addEventListener('scroll', remember, { passive: true });
    return () => window.removeEventListener('scroll', remember);
  }, []);
  useLayoutEffect(() => {
    const from = path.current;
    path.current = pathname;
    const back = type === 'POP' || (pathname === '/lessons' && from.startsWith('/lessons/'));
    window.scrollTo(0, (back && places.current[pathname]) || 0);
  }, [pathname, type]);
}

export default function App() {
  const [p, setP] = useState(load);
  const [saved, setSaved] = useState(true);
  const [menuView, setMenuView] = useState(null);
  const [planView, setPlanView] = useState(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  useScroll();

  useEffect(() => watch(setP), []);
  useEffect(() => {
    document.documentElement.toggleAttribute('data-night', p.night);
  }, [p.night]);
  useEffect(() => {
    const title = pageTitle(pathname);
    document.title = title && pathname !== '/' ? `${title} | ${SITE}` : SITE;
  }, [pathname]);

  const update = (change) => {
    const next = { ...p, ...change };
    setP(next);
    setSaved(save(next));
  };

  const season = p.season === 'auto' || !(SEASONS[p.season] || p.season === 'off') ? calendar() : p.season;
  const day = currentDay(D, p.daysDone);
  const todayProps = {
    season,
    daysDone: p.daysDone,
    ticks: p.ticks,
    onTick: (id) => update({ ticks: { ...p.ticks, [id]: !p.ticks[id] } }),
  };
  const finishDay = (n) => {
    const undo = p.daysDone.includes(n);
    update({ daysDone: toggle(p.daysDone, n) });
    if (!undo) {
      navigate('/');
      window.scrollTo(0, 0);
    }
  };
  const finishLesson = (n) => {
    const undo = p.lessonsFinished.includes(n);
    update({ lessonsFinished: toggle(p.lessonsFinished, n) });
    if (!undo) navigate('/lessons');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ position: 'relative', overflow: 'hidden', background: 'var(--sign)', color: '#ffffff' }}>
        <Weather season={season} count={season === 'winter' ? 36 : 22} seed={3} fade={0.6} />
        <div
          style={{
            ...edge,
            position: 'relative',
            padding: `14px ${side} 20px`,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '10px 28px',
          }}
        >
          <Link
            to="/"
            style={{
              fontSize: 21,
              fontWeight: 900,
              lineHeight: 1,
              color: '#ffffff',
              padding: '12px 0',
              textDecoration: 'none',
              letterSpacing: '-0.01em',
            }}
          >
            {SITE}
          </Link>
          <nav className="nav" aria-label="Main">
            {NAV.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'}>
                {label}
              </NavLink>
            ))}
          </nav>
          <button
            type="button"
            className="night"
            onClick={() => update({ night: !p.night })}
            style={{
              font: 'inherit',
              fontSize: 16,
              fontWeight: 700,
              minHeight: 44,
              padding: '4px 14px',
              borderRadius: 7,
              border: 0,
              background: 'var(--signd)',
              color: '#ffffff',
              cursor: 'pointer',
            }}
          >
            {p.night ? 'Day view' : 'Night view'}
          </button>
        </div>
        {season === 'winter' && (
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 14"
            preserveAspectRatio="none"
            style={{ position: 'absolute', left: 0, bottom: -1, width: '100%', height: 12 }}
          >
            <path d="M0 9C60 2 110 3 170 8S300 13 380 7 520 1 610 7 760 13 850 8 980 2 1050 7 1150 11 1200 6V14H0Z" fill="#ffffff" />
          </svg>
        )}
      </header>
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Today {...todayProps} day={day} current onDone={() => finishDay(day)} />} />
          <Route
            path="/day/:n"
            element={
              <Numbered max={D.length} back="/plan">
                {(n) => <Today key={n} {...todayProps} day={n} current={n === day} onDone={() => finishDay(n)} />}
              </Numbered>
            }
          />
          <Route
            path="/lessons"
            element={
              <Lessons
                finished={p.lessonsFinished}
                next={nextLesson(D, day, p.lessonsFinished, 34)}
                saved={menuView}
                onSave={setMenuView}
              />
            }
          />
          <Route
            path="/lessons/:n"
            element={
              <Numbered max={34} back="/lessons">
                {(n) => (
                  <>
                    <div style={{ ...edge, padding: `14px ${side} 0` }}>
                      <Link
                        to="/lessons"
                        style={{
                          ...S.btnPlain,
                          padding: '5px 16px 5px 10px',
                          boxSizing: 'border-box',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 8,
                          textDecoration: 'none',
                        }}
                      >
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                        >
                          <path d="M12.5 3.5L6 10l6.5 6.5" />
                        </svg>
                        All lessons
                      </Link>
                    </div>
                    <Lesson key={n} n={n} done={p.lessonsFinished.includes(n)} onFinish={() => finishLesson(n)} />
                  </>
                )}
              </Numbered>
            }
          />
          <Route
            path="/plan"
            element={
              <Plan
                day={day}
                daysDone={p.daysDone}
                passed={p.topicsPassed}
                saved={planView}
                onSave={setPlanView}
                onPass={(n) => update({ topicsPassed: toggle(p.topicsPassed, n) })}
              />
            }
          />
          <Route path="/practice" element={<Practice drill="" />} />
          <Route path="/practice/:drill" element={<Drill known={p.cards} onKnown={(cards) => update({ cards })} />} />
          <Route path="/warnings" element={<Warnings />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/calls" element={<CallLog calls={p.calls} onChange={(calls) => update({ calls })} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer style={{ borderTop: '1px solid var(--line)', padding: '16px 0', fontSize: 15, color: 'var(--mute)' }}>
        <div
          style={{
            ...edge,
            padding: `0 ${side}`,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px 24px',
          }}
        >
          <span role={saved ? undefined : 'alert'} style={{ flex: '1 1 300px' }}>
            For study only, not legal or tax advice.{' '}
            {saved
              ? 'Your progress is saved in this browser, on this device.'
              : 'This browser is blocking storage, so your progress will be lost when you close the page.'}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <label htmlFor="season" style={{ fontWeight: 700 }}>
              Season
            </label>
            <select id="season" value={p.season} onChange={(e) => update({ season: e.target.value })} style={{ ...S.input, fontSize: 16 }}>
              <option value="auto">Follow the calendar</option>
              {Object.entries(SEASONS).map(([k, x]) => (
                <option key={k} value={k}>
                  {x.n}
                </option>
              ))}
              <option value="off">No weather</option>
            </select>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Numbered({ max, back, children }) {
  const { n } = useParams();
  const number = Number(n);
  return Number.isInteger(number) && number >= 1 && number <= max ? children(number) : <Navigate to={back} replace />;
}

function Drill(props) {
  const { drill } = useParams();
  return DRILLS[drill] ? <Practice drill={drill} {...props} /> : <Navigate to="/practice" replace />;
}

function NotFound() {
  return (
    <div style={S.wrap}>
      <h1 style={S.h1}>That page isn’t here</h1>
      <p style={{ ...S.textMuted, margin: '10px 0 20px' }}>The address may be mistyped.</p>
      <Link to="/lessons" style={{ ...S.btn, display: 'inline-block', textDecoration: 'none' }}>
        Go to all lessons
      </Link>
    </div>
  );
}
