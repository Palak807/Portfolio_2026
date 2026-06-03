/* app.jsx — Scrollable layout with sticky elevator nav */

const FLOORS = [
  { key: 'welcome',    label: 'Home',       component: WelcomeFloor },
  { key: 'experience', label: 'Work',       component: ExperienceFloor },
  { key: 'projects',   label: 'Projects',   component: ProjectsFloor },
  { key: 'papers',     label: 'Papers',     component: PapersFloor },
  { key: 'skills',     label: 'Skills',     component: SkillsFloor },
  { key: 'education',  label: 'Education',  component: EducationFloor },
  { key: 'contact',    label: 'Contact',    component: ContactFloor },
];

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "ambientIntensity": "normal",
  "catExpressions": true,
  "accentHue": "gold"
}/*EDITMODE-END*/;

/* ===== ELEVATOR NAV (sticky sidebar) ===== */
function ElevatorNav({ activeFloor, onNavigate }) {
  const [blinking, setBlinking] = React.useState(false);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 200);
    }, 3000 + Math.random() * 2000);
    return () => clearInterval(interval);
  }, []);

  const activeIndex = activeFloor;

  return (
    <nav className="elevator-panel">
      <div className="elevator-track">
        {/* Cat indicator */}
        <div className="elevator-cat" style={{ top: activeIndex * 44 + 12 }}>
          <svg viewBox="0 0 60 80" width="28" height="36">
            <ellipse cx="30" cy="58" rx="18" ry="20" fill="#4A3020" />
            <path d="M48,60 Q60,45 52,35" fill="none" stroke="#4A3020" strokeWidth="5" strokeLinecap="round" />
            <ellipse cx="20" cy="72" rx="7" ry="4" fill="#3E2723" />
            <ellipse cx="40" cy="72" rx="7" ry="4" fill="#3E2723" />
          </svg>
          <div style={{ marginTop: -12, marginLeft: -2 }}>
            <CatFace size={34} expression={blinking ? 'blink' : (activeFloor === 0 ? 'happy' : 'neutral')} />
          </div>
        </div>

        {FLOORS.map((floor, i) => {
          return (
            <button
              key={floor.key}
              className={`elevator-btn ${activeFloor === i ? 'active' : ''}`}
              onClick={() => onNavigate(floor.key)}
              title={floor.label}
            >
              {floor.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

/* ===== MAIN APP ===== */
function PortfolioApp() {
  const [activeFloor, setActiveFloor] = React.useState(0);
  const scrollRef = React.useRef(null);
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  /* Scroll-spy: track which section is in view */
  React.useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const sections = FLOORS.map(f => document.getElementById(`floor-${f.key}`));

    /* Scroll-spy observer */
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const idx = sections.indexOf(entry.target);
          if (idx >= 0) setActiveFloor(idx);
        }
      });
    }, {
      root: container,
      rootMargin: '-40% 0px -55% 0px',
      threshold: 0,
    });

    /* Reveal observer — adds .in-view class when section enters viewport */
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, {
      root: container,
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.05,
    });

    sections.forEach(s => {
      if (s) {
        spyObserver.observe(s);
        revealObserver.observe(s);
      }
    });

    return () => {
      spyObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  /* Scroll reveal for individual cards */
  useScrollReveal(scrollRef);

  /* Parallax on lanterns/steam */
  useParallax(scrollRef);

  /* Navigate to section */
  const handleNavigate = React.useCallback((key) => {
    const el = document.getElementById(`floor-${key}`);
    if (el) {
      el.scrollIntoView
      const container = scrollRef.current;
      if (container) {
        const top = el.offsetTop - container.offsetTop;
        container.scrollTo({ top, behavior: 'smooth' });
      }
    }
  }, []);

  /* Apply accent hue */
  const accentFilter = t.accentHue === 'gold' ? '' :
    t.accentHue === 'red' ? 'hue-rotate(-30deg)' :
    t.accentHue === 'teal' ? 'hue-rotate(140deg)' : '';

  return (
    <div className="portfolio-app" style={{ filter: accentFilter || undefined }}>
      <CursorTrail />
      <CompanionCat activeFloor={activeFloor} />
      <div className="scroll-container" ref={scrollRef}>
        {FLOORS.map((floor, i) => {
          const FloorComp = floor.component;
          return (
            <section id={`floor-${floor.key}`} key={floor.key} className="floor-section">
              <FloorComp />
            </section>
          );
        })}
      </div>
      <ElevatorNav activeFloor={activeFloor} onNavigate={handleNavigate} />
      <TweaksPanel>
        <TweakSection label="Atmosphere" />
        <TweakRadio
          label="Ambient effects"
          value={t.ambientIntensity}
          options={['minimal', 'normal', 'rich']}
          onChange={(v) => setTweak('ambientIntensity', v)}
        />
        <TweakToggle
          label="Cat expressions"
          value={t.catExpressions}
          onChange={(v) => setTweak('catExpressions', v)}
        />
        <TweakSection label="Color" />
        <TweakRadio
          label="Accent hue"
          value={t.accentHue}
          options={['gold', 'red', 'teal']}
          onChange={(v) => setTweak('accentHue', v)}
        />
      </TweaksPanel>
    </div>
  );
}

/* ===== MOUNT ===== */
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(PortfolioApp));
