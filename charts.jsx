// Chart components — all 6 stat visualizations
const { useEffect, useRef, useState } = React;

// Helper: enter-on-view
function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

// Animated number counter
function AnimatedNumber({ to, duration = 1400, suffix = "", prefix = "", decimals = 0 }) {
  const [val, setVal] = useState(0);
  const [ref, inView] = useInView();
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return <span ref={ref}>{prefix}{val.toFixed(decimals).toLocaleString ? Number(val.toFixed(decimals)).toLocaleString() : val.toFixed(decimals)}{suffix}</span>;
}

// 1. Single hero stat with sparkline (Concentrix 100K hires/year)
function StatHeroSparkline({ value, unit, label, caption, points }) {
  const [ref, inView] = useInView();
  return (
    <div className="dr-stat" ref={ref}>
      <div className="label">{label}</div>
      <div className="big">
        <AnimatedNumber to={value} suffix={unit} />
      </div>
      {caption && <div className="caption" style={{marginTop: 16}}>{caption}</div>}
    </div>
  );
}

// 2. Paired bar (Versant 92% agreement)
function StatPairedBar({ pairs, footnote }) {
  const [ref, inView] = useInView();
  return (
    <div className="dr-stat" ref={ref}>
      <div className="label">Agreement vs Versant — n=105 study</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 18 }}>
        {pairs.map((p, i) => (
          <div key={i}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6,
              fontFamily: 'var(--font-grotesk)', fontSize: 12, letterSpacing: '0.04em' }}>
              <span>{p.label}</span>
              <span style={{ fontWeight: 600 }}>{p.value}%</span>
            </div>
            <div style={{ height: 22, background: 'rgba(17,17,21,0.14)', borderRadius: 2, overflow: 'hidden', position: 'relative', boxShadow: 'inset 0 0 0 1px rgba(17,17,21,0.08)' }}>
              <div style={{
                height: '100%',
                width: inView ? `${p.value}%` : '0%',
                background: p.color || 'var(--tp-ink)',
                transition: `width 1200ms cubic-bezier(0.25, 0.1, 0.25, 1) ${i * 150}ms`
              }} />
            </div>
          </div>
        ))}
      </div>
      {footnote && <div className="caption">{footnote}</div>}
    </div>
  );
}

// 3. Three-stat band (Concentrix India)
function StatThreeBand({ items }) {
  return (
    <div className="dr-stat-grid cols-3">
      {items.map((it, i) => (
        <div key={i} className="dr-stat" style={{transitionDelay: `${i * 80}ms`}}>
          <div className="label">{it.label}</div>
          <div className="big">
            <AnimatedNumber to={it.value} suffix={it.suffix || ""} duration={1200 + i * 200} />
          </div>
          <div className="caption">{it.caption}</div>
        </div>
      ))}
    </div>
  );
}

// 4. Donut (e.g. iQor 76% within 24 hours)
function StatDonut({ value, label, caption, subtitle = '' }) {
  const [ref, inView] = useInView();
  const r = 64;
  const c = 2 * Math.PI * r;
  const offset = inView ? c - (c * value) / 100 : c;
  return (
    <div className="dr-stat" ref={ref} style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <div style={{ position: 'relative', width: 160, height: 160, flexShrink: 0 }}>
        <svg width="160" height="160" viewBox="0 0 160 160" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="80" cy="80" r={r} fill="none" stroke="rgba(17,17,21,0.18)" strokeWidth="14" />
          <circle cx="80" cy="80" r={r} fill="none" stroke="var(--tp-ink)" strokeWidth="14"
            strokeLinecap="butt" strokeDasharray={c} strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 1400ms cubic-bezier(0.25, 0.1, 0.25, 1)' }} />
        </svg>
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexDirection: 'column', fontFamily: 'var(--font-text)'
        }}>
          <span style={{ fontSize: 36, fontWeight: 500, letterSpacing: '-0.04em', lineHeight: 1 }}>
            <AnimatedNumber to={value} suffix="%" />
          </span>
          {subtitle && <span style={{ fontFamily: 'var(--font-grotesk)', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 4, opacity: 0.5 }}>{subtitle}</span>}
        </div>
      </div>
      <div>
        <div className="label">{label}</div>
        <div style={{ marginTop: 8, fontFamily: 'var(--font-text)', fontSize: 16, fontWeight: 500, lineHeight: 1.45 }}>
          {caption}
        </div>
      </div>
    </div>
  );
}

// 5. Before / After bar (7-Eleven 60% reduction)
function StatBeforeAfter({ before, after, unit, label, caption }) {
  const [ref, inView] = useInView();
  const max = Math.max(before, after);
  const Row = ({ tag, val, color, delay }) => (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6,
        fontFamily: 'var(--font-grotesk)', fontSize: 12, letterSpacing: '0.04em' }}>
        <span>{tag}</span>
        <span style={{ fontWeight: 600, fontFamily: 'var(--font-text)', fontSize: 14 }}>{val}{unit}</span>
      </div>
      <div style={{ height: 28, background: 'rgba(17,17,21,0.14)', borderRadius: 2, overflow: 'hidden', boxShadow: 'inset 0 0 0 1px rgba(17,17,21,0.08)' }}>
        <div style={{
          height: '100%',
          width: inView ? `${(val / max) * 100}%` : '0%',
          background: color,
          transition: `width 1200ms cubic-bezier(0.25, 0.1, 0.25, 1) ${delay}ms`,
          display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 10,
          fontFamily: 'var(--font-grotesk)', fontSize: 11, letterSpacing: '0.06em',
          textTransform: 'uppercase', color: 'var(--tp-ink)', fontWeight: 600
        }}>
        </div>
      </div>
    </div>
  );
  return (
    <div className="dr-stat" ref={ref}>
      <div className="label">{label}</div>
      <div style={{ marginTop: 18 }}>
        <Row tag="Before" val={before} color="rgba(17,17,21,0.35)" delay={0} />
        <Row tag="After Talkpush" val={after} color="var(--tp-ink)" delay={200} />
      </div>
      <div className="caption">{caption}</div>
    </div>
  );
}

// 6. Stepped bar / counter (TaskUs Egypt 500 → 1,000 in 30 days)
function StatStepped({ from, to, unit, days, label, caption }) {
  const [ref, inView] = useInView();
  return (
    <div className="dr-stat" ref={ref}>
      <div className="label">{label}</div>
      <div style={{
        display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 14, fontFamily: 'var(--font-text)',
        fontWeight: 500, letterSpacing: '-0.04em'
      }}>
        <span style={{ fontSize: 44, lineHeight: 1, color: 'rgba(17,17,21,0.4)' }}>{from}</span>
        <svg width="44" height="20" viewBox="0 0 44 20" style={{ flexShrink: 0 }}>
          <path d="M 2 10 L 38 10" stroke="currentColor" strokeWidth="1.5" fill="none"
            strokeDasharray="40" strokeDashoffset={inView ? 0 : 40}
            style={{ transition: 'stroke-dashoffset 800ms 200ms' }} />
          <path d="M 32 4 L 40 10 L 32 16" stroke="currentColor" strokeWidth="1.5" fill="none"
            opacity={inView ? 1 : 0} style={{ transition: 'opacity 200ms 1000ms' }} />
        </svg>
        <span style={{ fontSize: 64, lineHeight: 1, color: 'var(--tp-ink)' }}>
          <AnimatedNumber to={to} duration={1400} />
        </span>
        <span style={{ fontSize: 22, opacity: 0.55 }}>{unit}</span>
      </div>
      <div style={{
        marginTop: 18, display: 'flex', gap: 4
      }}>
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={i} style={{
            flex: 1, height: 18,
            background: 'var(--tp-ink)',
            opacity: inView ? Math.min(1, 0.3 + i * 0.025) : 0,
            transition: `opacity 30ms ${i * 30}ms ease-out`
          }} />
        ))}
      </div>
      <div className="caption">In {days} days, no recruiter headcount added. — {caption}</div>
    </div>
  );
}

Object.assign(window, {
  useInView, AnimatedNumber,
  StatHeroSparkline, StatPairedBar, StatThreeBand,
  StatDonut, StatBeforeAfter, StatStepped
});
