import { memo, useMemo } from 'react';
import { drift } from '../lib/season.js';

function Weather({ season, count, seed, fade = 1 }) {
  const layers = useMemo(() => (season === 'off' ? [] : drift(season, count, seed)), [season, count, seed]);
  return layers.map((layer, i) => (
    <div
      key={i}
      className="sky"
      aria-hidden="true"
      style={{ position: 'absolute', left: 0, right: 0, top: '-100%', height: '200%', pointerEvents: 'none', animation: layer.a }}
    >
      {layer.f.map((k, j) => (
        <span
          key={j}
          style={{
            position: 'absolute',
            left: k.x,
            top: k.y,
            width: k.w,
            height: k.h,
            borderRadius: k.r,
            background: k.c,
            opacity: k.o * fade,
            transform: `rotate(${k.t})`,
          }}
        />
      ))}
    </div>
  ));
}

export default memo(Weather);
