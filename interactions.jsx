/* interactions.jsx — Cursor trail, companion cat, scroll reveal, parallax */

/* ===== CURSOR TRAIL (canvas-based) ===== */
function CursorTrail() {
  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let w, h;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
    };
    resize();

    let mx = -200, my = -200;
    const trail = [];
    const MAX = 24;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      trail.push({
        x: mx + (Math.random() - 0.5) * 6,
        y: my + (Math.random() - 0.5) * 6,
        life: 1,
        size: 2 + Math.random() * 3.5,
      });
      if (trail.length > MAX) trail.shift();
    };

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      /* Main lantern glow around cursor */
      if (mx > 0) {
        const g = ctx.createRadialGradient(mx, my, 0, mx, my, 90);
        g.addColorStop(0, 'rgba(255,170,0,0.06)');
        g.addColorStop(0.35, 'rgba(255,140,0,0.02)');
        g.addColorStop(1, 'transparent');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(mx, my, 90, 0, Math.PI * 2);
        ctx.fill();
      }

      /* Trail sparks */
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.life -= 0.025;
        p.y -= 0.5;
        p.x += (Math.random() - 0.5) * 0.3;
        if (p.life <= 0) { trail.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,170,0,${p.life * 0.35})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('resize', resize);
    draw();

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={canvasRef} className="cursor-trail-canvas" />;
}

/* ===== COMPANION CAT (floating left-side guide) ===== */
const COMPANION_DATA = [
  { msg: 'Hi there!',     expr: 'happy' },
  { msg: 'Great work!',   expr: 'neutral' },
  { msg: 'Cool builds!',  expr: 'happy' },
  { msg: 'Big brain!',    expr: 'surprised' },
  { msg: 'So skilled!',   expr: 'neutral' },
  { msg: 'Top marks!',    expr: 'happy' },
  { msg: "Let's talk!",   expr: 'happy' },
];

function CompanionCat({ activeFloor }) {
  const [blinking, setBlinking] = React.useState(false);
  const [bouncing, setBouncing] = React.useState(false);
  const [showBubble, setShowBubble] = React.useState(true);
  const prev = React.useRef(activeFloor);

  /* Periodic blink */
  React.useEffect(() => {
    const id = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 180);
    }, 3000 + Math.random() * 2000);
    return () => clearInterval(id);
  }, []);

  /* Bounce + show bubble on floor change */
  React.useEffect(() => {
    if (activeFloor !== prev.current) {
      setBouncing(true);
      setShowBubble(true);
      setTimeout(() => setBouncing(false), 600);
      const hideTimer = setTimeout(() => setShowBubble(false), 3000);
      prev.current = activeFloor;
      return () => clearTimeout(hideTimer);
    }
  }, [activeFloor]);

  const data = COMPANION_DATA[activeFloor] || COMPANION_DATA[0];
  const expr = blinking ? 'blink' : data.expr;

  return (
    <div className={`companion-cat ${bouncing ? 'companion-bounce' : ''}`}>
      <div className={`companion-bubble ${showBubble ? 'visible' : ''}`}>
        {data.msg}
      </div>
      <div className="companion-body">
        <svg viewBox="0 0 60 90" width="36" height="54">
          <ellipse cx="30" cy="62" rx="18" ry="20" fill="#4A3020" />
          <path className="companion-tail" d="M10,65 Q-5,48 5,35" fill="none" stroke="#4A3020" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="18" cy="76" rx="7" ry="3.5" fill="#3E2723" />
          <ellipse cx="42" cy="76" rx="7" ry="3.5" fill="#3E2723" />
        </svg>
        <div style={{ marginTop: -14 }}>
          <CatFace size={40} expression={expr} hatColor="#C44125" />
        </div>
      </div>
    </div>
  );
}

/* ===== SCROLL REVEAL HOOK ===== */
function useScrollReveal(containerRef) {
  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const selectors = '.exp-card, .creature-card, .paper-card, .skills-section, .edu-card, .achievement-card, .contact-card';
    const items = container.querySelectorAll(selectors);

    /* Add reveal-item class + staggered delay per section */
    items.forEach(el => {
      el.classList.add('reveal-item');
      const section = el.closest('.floor-section');
      if (section) {
        const siblings = section.querySelectorAll(selectors);
        const idx = Array.from(siblings).indexOf(el);
        el.style.transitionDelay = `${idx * 0.09}s`;
      }
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, {
      root: container,
      rootMargin: '0px 0px -6% 0px',
      threshold: 0.01,
    });

    items.forEach(el => observer.observe(el));

    /* Fallback: immediately reveal any items already visible */
    requestAnimationFrame(() => {
      const cRect = container.getBoundingClientRect();
      items.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < cRect.bottom && r.bottom > cRect.top) {
          el.classList.add('revealed');
        }
      });
    });

    return () => observer.disconnect();
  }, []);
}

/* ===== PARALLAX SCROLL HANDLER ===== */
function useParallax(containerRef) {
  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onScroll = () => {
      const scrollTop = container.scrollTop;
      const layers = container.querySelectorAll('.effects-layer');

      layers.forEach(layer => {
        const section = layer.closest('.floor-section') || layer.closest('.floor');
        if (!section) return;
        const sectionTop = section.offsetTop;
        const delta = (scrollTop - sectionTop);
        /* Lanterns move at 0.06x, steam at 0.1x — different depth */
        const lanterns = layer.querySelectorAll('.lantern');
        const steam = layer.querySelectorAll('.steam-particle');
        const stars = layer.querySelectorAll('.star');

        lanterns.forEach(l => {
          l.style.transform = l.style.transform.replace(/translateY\([^)]*\)/, '') +
            ` translateY(${delta * 0.06}px)`;
        });
        steam.forEach(s => {
          /* Don't override the main animation, use a wrapper approach via margin */
          s.style.marginTop = `${delta * 0.12}px`;
        });
        stars.forEach(s => {
          s.style.marginTop = `${delta * 0.04}px`;
        });
      });
    };

    container.addEventListener('scroll', onScroll, { passive: true });
    return () => container.removeEventListener('scroll', onScroll);
  }, []);
}

/* Export */
Object.assign(window, {
  CursorTrail,
  CompanionCat,
  useScrollReveal,
  useParallax,
});
