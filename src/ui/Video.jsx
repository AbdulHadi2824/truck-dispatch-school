import S from './styles.js';

const videoId = (url) => {
  const u = new URL(url);
  return u.searchParams.get('v') || u.pathname.split('/').pop();
};

// Nothing loads from YouTube until the learner presses play.
export default function Video({ url, title, start, from, playing, onPlay }) {
  const id = videoId(url);
  const frame = {
    position: 'relative',
    display: 'block',
    width: '100%',
    boxSizing: 'border-box',
    aspectRatio: '16 / 9',
    borderRadius: 14,
    overflow: 'hidden',
    background: 'var(--asphalt)',
    color: '#ffffff',
    border: 0,
    padding: 0,
  };
  return (
    <div>
      {playing ? (
        <iframe
          key={start}
          title={`Video: ${title}`}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&start=${start}`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          style={frame}
        />
      ) : (
        <button type="button" onClick={onPlay} aria-label={`Play video: ${title}`} style={{ ...frame, font: 'inherit', cursor: 'pointer' }}>
          <svg
            aria-hidden="true"
            viewBox="0 0 640 360"
            preserveAspectRatio="xMidYMid slice"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          >
            <rect width="640" height="360" fill="#2a4a5e" />
            <path d="M0 200C110 150 230 160 330 188S540 200 640 160V360H0Z" fill="#28524c" />
            <path d="M270 206H370L600 360H40Z" fill="#2b3133" />
            <path d="M316 212h8l3 24h-14ZM311 254h18l5 36h-28ZM302 312h36l8 48h-52Z" fill="#f7f8f5" />
          </svg>
          <span style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
            <span style={{ width: 88, height: 88, borderRadius: '50%', background: '#ffffff', display: 'grid', placeItems: 'center' }}>
              <svg aria-hidden="true" width="34" height="38" viewBox="0 0 34 38">
                <path d="M4 2l28 17L4 36Z" fill="#00573f" />
              </svg>
            </span>
          </span>
        </button>
      )}
      <p style={{ ...S.textMuted, marginTop: 10, fontSize: 16 }}>
        Not playing?{' '}
        <a
          href={`https://www.youtube.com/watch?v=${id}&t=${start}s`}
          target="_blank"
          rel="noopener"
          style={{ color: 'var(--info)', fontWeight: 700 }}
        >
          Open it on YouTube{from && ` from ${from}`}
        </a>
      </p>
    </div>
  );
}
