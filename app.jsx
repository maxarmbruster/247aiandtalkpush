// Main app — wires everything together for 247.ai × Talkpush
const { useState, useEffect, useRef } = React;

const TWEAKS_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "blue",
  "heroAnim": "funnel",
  "tabFilterMode": "soft",
  "heroBg": "ink",
  "heroPoster": "stacked",
  "density": "comfortable",
  "showModuleImages": false,
  "showInternalCallouts": false
} /*EDITMODE-END*/;

const ACCENT_MAP = {
  pink:   { soft: 'var(--tp-pink-lighter)',   solid: 'var(--tp-pink)' },
  blue:   { soft: 'var(--tp-blue-lighter)',   solid: 'var(--tp-blue)' },
  green:  { soft: 'var(--tp-green-lighter)',  solid: 'var(--tp-green)' },
  orange: { soft: 'var(--tp-orange-lighter)', solid: 'var(--tp-orange)' }
};

// ─── Reusable: 247.ai wordmark (replaces the eClerx SVG since we don't
//     have a 247.ai brand logo file). Renders as styled text.
function Brand247({ size = 26, color = 'var(--tp-beige)' }) {
  return (
    <span style={{
      fontFamily: 'var(--font-display, var(--font-text))',
      fontWeight: 600,
      fontSize: size,
      letterSpacing: '-0.025em',
      color: color,
      lineHeight: 1,
      whiteSpace: 'nowrap'
    }}>
      247<span style={{ opacity: 0.55, fontWeight: 500 }}>.ai</span>
    </span>
  );
}

function TopNav({ search, setSearch }) {
  return (
    <div className="dr-topnav">
      <div className="lockup">
        <Brand247 size={15} color="var(--tp-beige)" />
        <span className="x">×</span>
        <img src="assets/talkpush-logo-white.svg" alt="Talkpush" />
      </div>
      <span className="meta" style={{ marginLeft: 16 }}>· Deal Room · May 2026</span>
      <div className="spacer"></div>
      <div className="search-wrap">
        <span className="search-icon">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
        </span>
        <input className="search" placeholder="Search this dossier" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
    </div>
  );
}

function Hero({ tweaks, eyebrow, title, subhead }) {
  const isLight = tweaks.heroBg === 'beige';
  const isGrad = tweaks.heroBg === 'gradient';

  // Title transformation: highlight the year ranges in italic.
  // Original: "Where we left off in 2022 — and where we go now ."
  // We'll italicise "where we go now"
  const renderTitle = (t) => {
    const marker = 'hires now';
    if (t.includes(marker)) {
      const [pre, post] = t.split(marker);
      return <h1>{pre}<em>{marker}</em>{post}</h1>;
    }
    return <h1>{t}</h1>;
  };

  return (
    <section className={`dr-hero ${isLight ? 'light' : ''} ${isGrad ? 'gradient' : ''}`} data-screen-label="Hero">
      <div className="dr-hero-inner">
        <div className="dr-hero-lockup centered">
          <Brand247 size={44} color={isLight ? 'var(--tp-ink)' : 'var(--tp-beige)'} />
          <span className="x" style={{
            margin: '0 4px',
            fontFamily: 'var(--font-text)',
            fontSize: 28,
            opacity: 0.5,
            fontWeight: 300
          }}>×</span>
          <img src={isLight ? 'assets/talkpush-logo-black.svg' : 'assets/talkpush-logo-white.svg'} alt="Talkpush" style={{ height: 32 }} />
        </div>
        <div className="dr-hero-copy centered">
          {eyebrow ? <div className="dr-hero-eyebrow">{eyebrow}</div> : null}
          {renderTitle(title)}
          <p className="subhead">{subhead}</p>
        </div>
      </div>
    </section>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button className={`dr-backtop ${show ? 'visible' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" /></svg>
    </button>
  );
}

function Footer() {
  return (
    <footer className="dr-footer">
      <div className="dr-footer-inner">
        <div className="lockup">
          <Brand247 size={18} color="var(--tp-beige)" />
          <span style={{ opacity: 0.4, fontSize: 16 }}>×</span>
          <img src="assets/talkpush-logo-white.svg" alt="Talkpush" />
        </div>
        <div className="meta">PREPARED FOR 247.AI · MAY 2026 · TALKPUSH.COM</div>
      </div>
      <div className="gradient-strip"></div>
    </footer>
  );
}

function TOC({ sections }) {
  const [activeId, setActiveId] = useState(sections[0]?.id);

  useEffect(() => {
    const els = sections.map(s => document.getElementById(s.id)).filter(Boolean);
    if (!els.length) return;
    const handler = () => {
      const trigger = window.innerHeight * 0.30;
      let current = els[0].id;
      for (const el of els) {
        const top = el.getBoundingClientRect().top;
        if (top - trigger <= 0) current = el.id;
        else break;
      }
      setActiveId(current);
    };
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    window.addEventListener('resize', handler);
    return () => {
      window.removeEventListener('scroll', handler);
      window.removeEventListener('resize', handler);
    };
  }, [sections.map(s => s.id).join(',')]);

  const onClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 24;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <nav className="dr-toc" aria-label="Section navigation">
      <div className="dr-toc-label">Contents</div>
      <ol className="dr-toc-list">
        {sections.map((s) => (
          <li key={s.id} className={`dr-toc-item ${activeId === s.id ? 'active' : ''}`}>
            <a href={`#${s.id}`} onClick={(e) => onClick(e, s.id)}>
              <span className="num">{s.num}</span>
              <span className="title">{s.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAKS_DEFAULTS);
  const [currentTab, setCurrentTab] = useState('overview');
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('philippines');

  // URL hash → section + region
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const [sec, params] = hash.split('?');
    if (sec) {
      const el = document.getElementById(sec);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200);
    }
    const r = new URLSearchParams(params || '').get('region');
    if (r) setRegion(r);
  }, []);

  const lcSearch = search.trim().toLowerCase();
  const matchingIds = lcSearch.length > 1 ?
    DR_DATA.sections.filter((s) =>
      s.title.toLowerCase().includes(lcSearch) ||
      s.summary.toLowerCase().includes(lcSearch)
    ).map((s) => s.id) :
    null;

  const accent = ACCENT_MAP[tweaks.accent] || ACCENT_MAP.blue;

  const renderSectionBody = (s) => {
    switch (s.kind) {
      case 'why-again':         return <SectionWhyAgain />;
      case 'we-owe':            return <SectionWeOwe />;
      case 'springboard':       return <SectionSpringboard />;
      case 'harver':            return <SectionHarver />;
      case 'talkscore':         return <SectionTalkScore />;
      case 'platform':          return <SectionPlatform />;
      case 'roles':             return <SectionRoles />;
      case 'whatsapp':          return <SectionWhatsApp />;
      case 'geo':               return <SectionGeo region={region} setRegion={setRegion} />;
      case 'resources':         return <SectionResources />;
      default:                  return <SectionStub note={`Unknown section kind: ${s.kind}`} />;
    }
  };

  const visibleSections = DR_DATA.sections;

  return (
    <div className={`dr-app ${tweaks.density === 'compact' ? 'compact' : ''} ${tweaks.showModuleImages !== true ? 'hide-module-images' : ''}`}
      style={{
        '--accent': accent.soft,
        '--accent-solid': accent.solid
      }}>
      <Hero tweaks={tweaks} {...DR_DATA.hero} eyebrow={DR_DATA.hero.eyebrow} />
      <TOC sections={visibleSections} />
      {visibleSections.map((s) => {
        const dimmed = tweaks.tabFilterMode === 'soft' && currentTab !== 'overview' && !s.tabs.includes(currentTab);
        const hideBySearch = matchingIds && !matchingIds.includes(s.id);
        if (hideBySearch) return null;
        return (
          <Section key={s.id} data={s} dimmed={dimmed} currentTab={currentTab}>
            {renderSectionBody(s)}
          </Section>
        );
      })}
      <Footer />
      <BackToTop />

      <TweaksPanel title="Tweaks" defaultPosition={{ right: 24, bottom: 24 }}>
        <TweakSection title="Visual">
          <TweakRadio label="Accent color" value={tweaks.accent} onChange={(v) => setTweak('accent', v)}
            options={[
              { label: 'Pink',   value: 'pink' },
              { label: 'Blue',   value: 'blue' },
              { label: 'Green',  value: 'green' },
              { label: 'Orange', value: 'orange' }
            ]} />
          <TweakRadio label="Hero background" value={tweaks.heroBg} onChange={(v) => setTweak('heroBg', v)}
            options={[
              { label: 'Ink',      value: 'ink' },
              { label: 'Beige',    value: 'beige' },
              { label: 'Gradient', value: 'gradient' }
            ]} />
          <TweakRadio label="Section density" value={tweaks.density} onChange={(v) => setTweak('density', v)}
            options={[
              { label: 'Compact',     value: 'compact' },
              { label: 'Comfortable', value: 'comfortable' }
            ]} />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
