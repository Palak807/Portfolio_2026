/* components.jsx — Cat, Lantern, Steam, ambient effects */
const { useState, useEffect, useMemo, useRef, useCallback } = React;

/* ===== CAT SVG FACE ===== */
function CatFace({ size = 40, color = '#4A3020', expression = 'neutral', hatColor = '#8B1A1A' }) {
  const s = size;
  const eyeOpen = expression !== 'blink';
  const mouthD = expression === 'happy'
    ? 'M42,65 Q47,70 50,66 Q53,70 58,65'
    : expression === 'surprised'
    ? 'M46,65 Q50,70 54,65'
    : 'M44,65 Q47,68 50,65 Q53,68 56,65';

  return (
    <svg viewBox="0 0 100 100" width={s} height={s} style={{ display: 'block' }}>
      {/* Ears */}
      <polygon points="18,32 33,8 40,36" fill={color} />
      <polygon points="82,32 67,8 60,36" fill={color} />
      <polygon points="23,32 33,14 38,34" fill="#E8B4B8" opacity="0.6" />
      <polygon points="77,32 67,14 62,34" fill="#E8B4B8" opacity="0.6" />
      {/* Head */}
      <circle cx="50" cy="56" r="36" fill={color} />
      {/* Hat */}
      <rect x="32" y="18" width="36" height="10" rx="2" fill={hatColor} />
      <rect x="28" y="26" width="44" height="5" rx="1.5" fill={hatColor} />
      {/* Eyes */}
      {eyeOpen ? (
        <>
          <ellipse cx="38" cy="52" rx="5.5" ry="6" fill="#FFF8F0" />
          <ellipse cx="62" cy="52" rx="5.5" ry="6" fill="#FFF8F0" />
          <circle cx="40" cy="53" r="3.5" fill="#1C1410" />
          <circle cx="64" cy="53" r="3.5" fill="#1C1410" />
          <circle cx="41.5" cy="51.5" r="1.2" fill="#FFF8F0" />
          <circle cx="65.5" cy="51.5" r="1.2" fill="#FFF8F0" />
        </>
      ) : (
        <>
          <path d="M32,52 Q38,56 44,52" fill="none" stroke="#1C1410" strokeWidth="2" strokeLinecap="round" />
          <path d="M56,52 Q62,56 68,52" fill="none" stroke="#1C1410" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {/* Nose */}
      <polygon points="50,59 47,63 53,63" fill="#E8B4B8" />
      {/* Mouth */}
      <path d={mouthD} fill="none" stroke="#1C1410" strokeWidth="1.5" strokeLinecap="round" />
      {/* Whiskers */}
      <line x1="12" y1="56" x2="32" y2="60" stroke={color} strokeWidth="1" opacity="0.5" />
      <line x1="12" y1="62" x2="32" y2="63" stroke={color} strokeWidth="1" opacity="0.5" />
      <line x1="88" y1="56" x2="68" y2="60" stroke={color} strokeWidth="1" opacity="0.5" />
      <line x1="88" y1="62" x2="68" y2="63" stroke={color} strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

/* ===== ELEVATOR CAT (full body, sitting) ===== */
function ElevatorCat({ currentFloor, floorCount, expression = 'neutral' }) {
  const catRef = useRef(null);
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 200);
    }, 3000 + Math.random() * 2000);
    return () => clearInterval(interval);
  }, []);

  /* Position cat next to the active floor button */
  const btnIndex = floorCount - 1 - currentFloor;
  const topOffset = btnIndex * 52 + 16; /* 48px button + 4px gap, centered */

  const expr = blinking ? 'blink' : expression;

  return (
    <div className="elevator-cat" style={{ top: topOffset }}>
      <svg viewBox="0 0 60 80" width="32" height="42">
        {/* Body */}
        <ellipse cx="30" cy="58" rx="18" ry="20" fill="#4A3020" />
        {/* Tail */}
        <path d="M48,60 Q60,45 52,35" fill="none" stroke="#4A3020" strokeWidth="5" strokeLinecap="round" />
        {/* Paws */}
        <ellipse cx="20" cy="72" rx="7" ry="4" fill="#3E2723" />
        <ellipse cx="40" cy="72" rx="7" ry="4" fill="#3E2723" />
      </svg>
      <div style={{ marginTop: -14, marginLeft: -4 }}>
        <CatFace size={40} expression={expr} />
      </div>
    </div>
  );
}

/* ===== SMALL DECORATIVE CAT (clickable!) ===== */
function SmallCat({ x, y, flip, message, color = '#4A3020' }) {
  const [clickCount, setClickCount] = useState(0);
  const [expr, setExpr] = useState('happy');
  const [msg, setMsg] = useState(message);
  const [popping, setPopping] = useState(false);

  const reactions = [
    { expr: 'surprised', msg: 'Meow!' },
    { expr: 'happy', msg: 'Purrrr~' },
    { expr: 'surprised', msg: 'Nya?!' },
    { expr: 'happy', msg: '*nuzzle*' },
    { expr: 'blink', msg: 'Mrrp...' },
    { expr: 'happy', msg: 'Pet me more!' },
  ];

  const handleClick = () => {
    const r = reactions[clickCount % reactions.length];
    setExpr(r.expr);
    setMsg(r.msg);
    setPopping(true);
    setClickCount(c => c + 1);
    setTimeout(() => setPopping(false), 400);
    setTimeout(() => { setExpr('happy'); setMsg(message); }, 2200);
  };

  const flipStyle = flip ? { transform: 'scaleX(-1)' } : {};
  return (
    <div
      style={{ position: 'absolute', left: x, top: y, zIndex: 3, cursor: 'pointer', ...flipStyle }}
      onClick={handleClick}
    >
      {msg && (
        <div style={{
          position: 'absolute',
          bottom: '100%',
          left: '50%',
          transform: `translateX(-50%) ${flip ? 'scaleX(-1)' : ''} ${popping ? 'scale(1.15)' : 'scale(1)'}`,
          background: 'rgba(28,20,16,0.85)',
          border: '1px solid rgba(212,168,67,0.25)',
          borderRadius: 8,
          padding: '6px 12px',
          fontSize: '0.7rem',
          color: '#F5E6D0',
          whiteSpace: 'nowrap',
          marginBottom: 6,
          fontFamily: 'Quicksand, sans-serif',
          transition: 'transform 0.2s ease',
        }}>
          {msg}
        </div>
      )}
      <div style={{ transition: 'transform 0.2s ease', transform: popping ? 'scale(1.2)' : 'scale(1)' }}>
        <CatFace size={32} color={color} expression={expr} />
      </div>
    </div>
  );
}

/* ===== LANTERNS ===== */
function Lanterns({ count = 6, seed = 0 }) {
  const lanterns = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? 'left' : 'right';
      const posX = side === 'left'
        ? 20 + ((i * 37 + seed * 13) % 120)
        : undefined;
      const posRight = side === 'right'
        ? 20 + ((i * 41 + seed * 17) % 120)
        : undefined;
      const posY = 40 + ((i * 97 + seed * 31) % 300);
      const delay = (i * 0.7 + seed * 0.3) % 4;
      const scale = 0.7 + ((i * 23 + seed) % 5) * 0.12;
      arr.push({ side, posX, posRight, posY, delay, scale, key: `l-${seed}-${i}` });
    }
    return arr;
  }, [count, seed]);

  return (
    <>
      {lanterns.map(l => (
        <div
          key={l.key}
          className="lantern"
          style={{
            ...(l.side === 'left' ? { left: l.posX } : { right: l.posRight }),
            top: l.posY,
            animationDelay: `${l.delay}s`,
            transform: `scale(${l.scale})`,
            opacity: 0.7 + l.scale * 0.2,
          }}
        />
      ))}
    </>
  );
}

/* ===== STEAM PARTICLES ===== */
function SteamParticles({ count = 12, seed = 0 }) {
  const particles = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const size = 4 + ((i * 17 + seed * 7) % 12);
      const posX = ((i * 83 + seed * 41) % 90) + 5;
      const posY = 60 + ((i * 67 + seed * 23) % 30);
      const dur = 6 + ((i * 13 + seed) % 8);
      const delay = (i * 1.3 + seed * 0.5) % 10;
      arr.push({ size, posX, posY, dur, delay, key: `s-${seed}-${i}` });
    }
    return arr;
  }, [count, seed]);

  return (
    <>
      {particles.map(p => (
        <div
          key={p.key}
          className="steam-particle"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.posX}%`,
            top: `${p.posY}%`,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </>
  );
}

/* ===== STARS (for contact/rooftop floor) ===== */
function Stars({ count = 40 }) {
  const stars = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const x = (i * 71 + 13) % 98 + 1;
      const y = (i * 43 + 7) % 60 + 2;
      const size = 1 + (i % 3);
      const delay = (i * 0.4) % 3;
      const dur = 2 + (i % 4);
      arr.push({ x, y, size, delay, dur, key: `star-${i}` });
    }
    return arr;
  }, [count]);

  return (
    <>
      {stars.map(s => (
        <div
          key={s.key}
          className="star"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
          }}
        />
      ))}
    </>
  );
}

/* ===== AMBIENT LAYER (combines lanterns + steam for a floor) ===== */
function AmbientEffects({ floorIndex, isContact }) {
  return (
    <div className="effects-layer">
      {isContact ? (
        <Stars count={50} />
      ) : (
        <>
          <Lanterns count={4 + (floorIndex % 3)} seed={floorIndex} />
          <SteamParticles count={10} seed={floorIndex} />
        </>
      )}
    </div>
  );
}

/* ===== CREATURE ICON (simple geometric spirit shapes) ===== */
function CreatureIcon({ type, color }) {
  const iconMap = {
    dragon: (
      <svg viewBox="0 0 40 40" width="28" height="28">
        <circle cx="20" cy="20" r="14" fill="none" stroke={color} strokeWidth="2" />
        <circle cx="20" cy="20" r="8" fill="none" stroke={color} strokeWidth="1.5" />
        <circle cx="20" cy="20" r="3" fill={color} />
      </svg>
    ),
    fox: (
      <svg viewBox="0 0 40 40" width="28" height="28">
        <polygon points="20,4 6,32 34,32" fill="none" stroke={color} strokeWidth="2" />
        <polygon points="20,14 13,28 27,28" fill={color} opacity="0.4" />
      </svg>
    ),
    bird: (
      <svg viewBox="0 0 40 40" width="28" height="28">
        <path d="M8,24 Q20,4 32,24" fill="none" stroke={color} strokeWidth="2" />
        <path d="M12,24 Q20,10 28,24" fill={color} opacity="0.3" />
        <circle cx="20" cy="26" r="3" fill={color} />
      </svg>
    ),
    fish: (
      <svg viewBox="0 0 40 40" width="28" height="28">
        <ellipse cx="18" cy="20" rx="12" ry="8" fill={color} opacity="0.3" />
        <ellipse cx="18" cy="20" rx="12" ry="8" fill="none" stroke={color} strokeWidth="2" />
        <polygon points="30,20 38,12 38,28" fill={color} opacity="0.5" />
      </svg>
    ),
    crane: (
      <svg viewBox="0 0 40 40" width="28" height="28">
        <circle cx="20" cy="14" r="6" fill="none" stroke={color} strokeWidth="2" />
        <line x1="20" y1="20" x2="20" y2="36" stroke={color} strokeWidth="2" />
        <line x1="14" y1="36" x2="26" y2="36" stroke={color} strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    river: (
      <svg viewBox="0 0 40 40" width="28" height="28">
        <path d="M6,16 Q14,10 22,16 Q30,22 38,16" fill="none" stroke={color} strokeWidth="2" />
        <path d="M6,24 Q14,18 22,24 Q30,30 38,24" fill="none" stroke={color} strokeWidth="2" />
        <path d="M6,32 Q14,26 22,32 Q30,38 38,32" fill="none" stroke={color} strokeWidth="1.5" opacity="0.5" />
      </svg>
    ),
    scroll: (
      <svg viewBox="0 0 40 40" width="28" height="28">
        <rect x="10" y="6" width="20" height="28" rx="3" fill="none" stroke={color} strokeWidth="2" />
        <line x1="15" y1="14" x2="25" y2="14" stroke={color} strokeWidth="1.5" opacity="0.5" />
        <line x1="15" y1="20" x2="25" y2="20" stroke={color} strokeWidth="1.5" opacity="0.5" />
        <line x1="15" y1="26" x2="22" y2="26" stroke={color} strokeWidth="1.5" opacity="0.5" />
      </svg>
    ),
  };
  return (
    <div className="creature-icon" style={{ borderColor: `${color}33` }}>
      {iconMap[type] || iconMap.dragon}
    </div>
  );
}

/* Export everything to window */
Object.assign(window, {
  CatFace,
  ElevatorCat,
  SmallCat,
  Lanterns,
  SteamParticles,
  Stars,
  AmbientEffects,
  CreatureIcon,
});
