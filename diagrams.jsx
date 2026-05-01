// Diagrams: sourcing 8→1, Oracle architecture, three-region map
const { useEffect, useState } = React;

function SourcingCollapseDiagram() {
  const [ref, inView] = useInView();
  const sources = [
    "Jobstreet", "LinkedIn", "Facebook", "Instagram",
    "TikTok", "Referrals", "eClerx ERP", "Website leads"
  ];
  return (
    <div ref={ref} style={{ background: 'rgba(17,17,21,0.02)', border: '1px solid rgba(17,17,21,0.12)', borderRadius: 8, padding: 24 }}>
      <div style={{ fontFamily: 'var(--font-grotesk)', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(17,17,21,0.5)', marginBottom: 18 }}>
        From channel sprawl to one inbox
      </div>
      <svg viewBox="0 0 600 320" style={{ width: '100%', display: 'block' }}>
        <defs>
          <marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 z" fill="rgba(17,17,21,0.45)" />
          </marker>
        </defs>
        {/* Source labels left side */}
        {sources.map((s, i) => {
          const y = 30 + i * 32;
          const opacity = inView ? 1 : 0;
          const delay = i * 80;
          return (
            <g key={s} style={{ opacity, transition: `opacity 400ms ${delay}ms` }}>
              <rect x="20" y={y} width="140" height="22" rx="2"
                fill="var(--tp-beige)" stroke="rgba(17,17,21,0.25)" strokeWidth="1" />
              <text x="30" y={y + 15} fontFamily="var(--font-text)" fontWeight="500" fontSize="12" fill="var(--tp-ink)">
                {s}
              </text>
              <path d={`M 160 ${y + 11} C 280 ${y + 11}, 320 160, 420 160`}
                stroke="rgba(17,17,21,0.3)" strokeWidth="1.2" fill="none"
                markerEnd="url(#arr)"
                strokeDasharray="500"
                strokeDashoffset={inView ? 0 : 500}
                style={{ transition: `stroke-dashoffset 1000ms ${300 + delay}ms ease-out` }}
              />
            </g>
          );
        })}
        {/* CRM destination */}
        <g style={{ opacity: inView ? 1 : 0, transition: 'opacity 600ms 1100ms' }}>
          <rect x="420" y="125" width="160" height="80" rx="4"
            fill="var(--tp-ink)" stroke="var(--tp-ink)" />
          <text x="500" y="155" textAnchor="middle"
            fontFamily="var(--font-grotesk)" fontSize="10" letterSpacing="0.12em" fill="rgba(255,255,245,0.6)">
            ONE INBOX
          </text>
          <text x="500" y="180" textAnchor="middle"
            fontFamily="var(--font-text)" fontWeight="600" fontSize="16" fill="var(--tp-beige)">
            Talkpush CRM
          </text>
          <text x="500" y="200" textAnchor="middle"
            fontFamily="var(--font-text)" fontSize="11" fill="rgba(255,255,245,0.5)">
            dedupe · routed · scored
          </text>
        </g>
      </svg>
    </div>
  );
}

function OracleArchDiagram() {
  const [ref, inView] = useInView();
  const items = [
    "Candidate records & statuses", "Application data + resumes",
    "AI interview scores + transcripts", "Documents · IDs · signed offers",
    "Hire / no-hire decisions", "Source attribution"
  ];
  return (
    <div ref={ref} style={{ background: 'rgba(17,17,21,0.02)', border: '1px solid rgba(17,17,21,0.12)', borderRadius: 8, padding: 24 }}>
      <div style={{ fontFamily: 'var(--font-grotesk)', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(17,17,21,0.5)', marginBottom: 18 }}>
        Bidirectional sync · API · SSO (SAML/OIDC) · configurable data residency
      </div>
      <svg viewBox="0 0 600 280" style={{ width: '100%', display: 'block' }}>
        <defs>
          <marker id="arr2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 z" fill="var(--accent)" />
          </marker>
          <marker id="arr2b" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 z" fill="rgba(17,17,21,0.5)" />
          </marker>
        </defs>
        {/* Talkpush box */}
        <rect x="20" y="100" width="180" height="80" rx="4" fill="var(--tp-ink)" />
        <text x="110" y="130" textAnchor="middle" fontFamily="var(--font-grotesk)" fontSize="10" letterSpacing="0.12em" fill="rgba(255,255,245,0.5)">PLATFORM</text>
        <text x="110" y="155" textAnchor="middle" fontFamily="var(--font-text)" fontWeight="600" fontSize="16" fill="var(--tp-beige)">Talkpush CRM</text>
        <text x="110" y="173" textAnchor="middle" fontFamily="var(--font-text)" fontSize="11" fill="rgba(255,255,245,0.5)">Source · Screen · Hire</text>

        {/* Oracle box */}
        <rect x="400" y="100" width="180" height="80" rx="4" fill="var(--tp-beige)" stroke="rgba(17,17,21,0.4)" />
        <text x="490" y="130" textAnchor="middle" fontFamily="var(--font-grotesk)" fontSize="10" letterSpacing="0.12em" fill="rgba(17,17,21,0.5)">HRIS</text>
        <text x="490" y="155" textAnchor="middle" fontFamily="var(--font-text)" fontWeight="600" fontSize="16" fill="var(--tp-ink)">Oracle</text>
        <text x="490" y="173" textAnchor="middle" fontFamily="var(--font-text)" fontSize="11" fill="rgba(17,17,21,0.5)">eClerx HR system of record</text>

        {/* Arrows */}
        <line x1="200" y1="130" x2="400" y2="130" stroke="var(--accent)" strokeWidth="2"
          markerEnd="url(#arr2)"
          strokeDasharray="200" strokeDashoffset={inView ? 0 : 200}
          style={{ transition: 'stroke-dashoffset 800ms 200ms' }} />
        <line x1="400" y1="155" x2="200" y2="155" stroke="rgba(17,17,21,0.5)" strokeWidth="1.5"
          markerEnd="url(#arr2b)"
          strokeDasharray="200" strokeDashoffset={inView ? 0 : 200}
          style={{ transition: 'stroke-dashoffset 800ms 600ms' }} />

        {/* Sync labels */}
        <text x="300" y="120" textAnchor="middle" fontFamily="var(--font-grotesk)" fontSize="10" letterSpacing="0.08em" fill="var(--accent)" opacity={inView ? 1 : 0} style={{ transition: 'opacity 400ms 600ms' }}>HIRES + SCORES →</text>
        <text x="300" y="173" textAnchor="middle" fontFamily="var(--font-grotesk)" fontSize="10" letterSpacing="0.08em" fill="rgba(17,17,21,0.6)" opacity={inView ? 1 : 0} style={{ transition: 'opacity 400ms 1000ms' }}>← REQUISITIONS · ROLES</text>

        {/* Items */}
        {items.map((it, i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const x = 30 + col * 190;
          const y = 220 + row * 26;
          return (
            <g key={i} style={{ opacity: inView ? 1 : 0, transition: `opacity 400ms ${1100 + i * 80}ms` }}>
              <circle cx={x} cy={y - 4} r="2.5" fill="var(--accent)" />
              <text x={x + 10} y={y} fontFamily="var(--font-text)" fontSize="11.5" fill="var(--tp-ink)">{it}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function GeoMapDiagram({ activeRegion }) {
  // Stylized world map with the four regions 247.ai operates in.
  // Uses a dot-grid background to suggest landmass without drawing real continents.
  // Mercator-ish positioning (longitude → x, latitude → y) on an 800×360 canvas.
  const cities = {
    philippines: { x: 668, y: 165, name: 'Manila', country: 'Philippines',         stat: 'iQor · 76% in 24h' },
    india:       { x: 574, y: 162, name: 'Hyderabad', country: 'India',            stat: 'Concentrix · 70K / 8 wks' },
    latam:       { x: 195, y: 175, name: 'Guatemala City', country: 'Guatemala',   stat: 'Foundever · 25K / yr LATAM' },
    southafrica: { x: 433, y: 245, name: 'Cape Town', country: 'South Africa',     stat: 'Emerging — joins when ready', faded: true },
  };

  // Background dot grid — gives stippled "land" feel without being a real map.
  // Dots are denser where landmasses roughly are: Americas (left), EMEA (center), Asia (right).
  const landMask = [
    // [xStart, xEnd, yStart, yEnd, density]
    { x1: 80, x2: 220, y1: 60,  y2: 200, dens: 0.50 }, // North America
    { x1: 165, x2: 250, y1: 180, y2: 290, dens: 0.45 }, // South America
    { x1: 380, x2: 480, y1: 60,  y2: 130, dens: 0.45 }, // Europe
    { x1: 400, x2: 510, y1: 130, y2: 280, dens: 0.55 }, // Africa
    { x1: 510, x2: 700, y1: 70,  y2: 200, dens: 0.55 }, // Asia
    { x1: 670, x2: 740, y1: 220, y2: 280, dens: 0.45 }, // Oceania
  ];
  const dots = [];
  let seed = 1;
  const rand = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (const m of landMask) {
    const w = m.x2 - m.x1, h = m.y2 - m.y1;
    const count = Math.floor(w * h * m.dens / 100);
    for (let i = 0; i < count; i++) {
      dots.push({ x: m.x1 + rand() * w, y: m.y1 + rand() * h });
    }
  }

  return (
    <div style={{
      background: 'rgba(17,17,21,0.025)',
      border: '1px solid rgba(17,17,21,0.10)',
      borderRadius: 6,
      padding: '14px 14px 8px',
    }}>
      <div style={{
        fontFamily: 'var(--font-grotesk)',
        fontSize: 10.5,
        fontWeight: 600,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: 'rgba(17,17,21,0.55)',
        marginBottom: 10,
        paddingLeft: 4
      }}>247.ai · Talkpush — global presence</div>

      <svg viewBox="0 0 800 360" style={{ width: '100%', height: 'auto', display: 'block' }}>
        {/* Faint equator line */}
        <line x1="0" y1="180" x2="800" y2="180" stroke="rgba(17,17,21,0.08)" strokeWidth="1" strokeDasharray="2 6" />

        {/* Stippled land dots */}
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={1.2} fill="rgba(17,17,21,0.18)" />
        ))}

        {/* Connection arcs between active region and the others */}
        {activeRegion && cities[activeRegion] && Object.entries(cities).filter(([k]) => k !== activeRegion && !cities[k].faded).map(([k, c]) => {
          const a = cities[activeRegion];
          const midX = (a.x + c.x) / 2;
          const midY = Math.min(a.y, c.y) - 30;
          return (
            <path key={k}
              d={`M ${a.x} ${a.y} Q ${midX} ${midY} ${c.x} ${c.y}`}
              stroke="var(--accent-solid, var(--tp-blue))"
              strokeWidth="1"
              fill="none"
              strokeDasharray="3 4"
              opacity="0.55"
            />
          );
        })}

        {/* City pins */}
        {Object.entries(cities).map(([key, c]) => {
          const isActive = key === activeRegion;
          const isFaded = c.faded;
          const pinColor = isActive ? 'var(--accent-solid, var(--tp-blue))' :
                          isFaded   ? 'rgba(17,17,21,0.30)' :
                                      'var(--tp-ink)';
          const ringR = isActive ? 16 : 0;
          return (
            <g key={key}>
              {/* Pulse ring on active */}
              {isActive && (
                <>
                  <circle cx={c.x} cy={c.y} r={ringR} fill="var(--accent-solid, var(--tp-blue))" opacity="0.18">
                    <animate attributeName="r" values={`${ringR};${ringR + 8};${ringR}`} dur="2.2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.18;0.05;0.18" dur="2.2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx={c.x} cy={c.y} r={ringR - 4} fill="var(--accent-solid, var(--tp-blue))" opacity="0.30" />
                </>
              )}
              {/* The pin itself */}
              <circle cx={c.x} cy={c.y} r={isActive ? 6 : 5} fill={pinColor}
                stroke="var(--tp-white, white)" strokeWidth="2" />

              {/* City name + country */}
              <text x={c.x} y={c.y - (isActive ? 24 : 18)} textAnchor="middle"
                fontFamily="var(--font-text)"
                fontSize={isActive ? 13 : 11.5}
                fontWeight={isActive ? 600 : 500}
                fill={isFaded ? 'rgba(17,17,21,0.4)' : 'var(--tp-ink)'}>
                {c.name}
              </text>

              {/* Stat under active city */}
              {isActive && (
                <text x={c.x} y={c.y + 22} textAnchor="middle"
                  fontFamily="var(--font-grotesk)"
                  fontSize="10.5"
                  fontWeight="600"
                  letterSpacing="0.06em"
                  fill="var(--accent-solid, var(--tp-blue))">
                  {c.stat}
                </text>
              )}

              {/* Country label small under inactive */}
              {!isActive && (
                <text x={c.x} y={c.y + (isFaded ? 16 : 16)} textAnchor="middle"
                  fontFamily="var(--font-grotesk)"
                  fontSize="9.5"
                  letterSpacing="0.08em"
                  fill={isFaded ? 'rgba(17,17,21,0.35)' : 'rgba(17,17,21,0.5)'}>
                  {c.country.toUpperCase()}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

Object.assign(window, { SourcingCollapseDiagram, OracleArchDiagram, GeoMapDiagram });
