// 247.ai × Talkpush — Geo (§10) and Resources (§02 — TOC) — FULL

// ─── §10 — Geo: PH · India · Guatemala/LATAM (FULL) ─────────────────────

function RegionPanel({ visual, blurb, blurbTitle, configBlocks }) {
  return (
    <>
      <div className="dr-twocol" style={{ marginTop: 28 }}>
        <div className="left">
          <p className="claim" style={{ fontSize: 22 }}>{blurbTitle}</p>
          <p className="lead">{blurb}</p>
        </div>
        <div className="right">
          {visual}
        </div>
      </div>

      {configBlocks && configBlocks.length > 0 && (
        <div style={{ marginTop: 40 }}>
          <h3 style={{
            fontFamily: 'var(--font-text)',
            fontWeight: 600,
            fontSize: 20,
            letterSpacing: '-0.01em',
            margin: '0 0 16px'
          }}>Region-specific configuration</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 14
          }}>
            {configBlocks.map((c, i) => (
              <div key={i} style={{
                background: 'rgba(17,17,21,0.025)',
                border: '1px solid rgba(17,17,21,0.10)',
                borderRadius: 4,
                padding: '18px 20px'
              }}>
                <div style={{
                  fontFamily: 'var(--font-grotesk)',
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.10em',
                  textTransform: 'uppercase',
                  color: 'var(--tp-ink)',
                  marginBottom: 8
                }}>{c.name}</div>
                <div style={{
                  fontFamily: 'var(--font-text)',
                  fontSize: 13.5,
                  lineHeight: 1.55,
                  color: 'rgba(17,17,21,0.78)'
                }}>{c.detail}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

// Custom region-specific stat visual: India 70K candidates across 8 weeks
function IndiaVolumeStat() {
  const [ref, inView] = useInView();
  return (
    <div className="dr-stat" ref={ref}>
      <div className="label">Concentrix India — flagship deployment</div>
      <div style={{
        display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 14,
        fontFamily: 'var(--font-text)', fontWeight: 500, letterSpacing: '-0.04em'
      }}>
        <span style={{ fontSize: 64, lineHeight: 1, color: 'var(--tp-ink)' }}>
          <AnimatedNumber to={70} suffix="K" />
        </span>
        <span style={{ fontSize: 22, opacity: 0.55 }}>candidates</span>
      </div>
      <div style={{ marginTop: 14, display: 'flex', gap: 4 }}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={{
            flex: 1, height: 18,
            background: 'var(--tp-ink)',
            opacity: inView ? Math.min(1, 0.30 + i * 0.08) : 0,
            transition: `opacity 60ms ${i * 80}ms ease-out`
          }} />
        ))}
      </div>
      <div style={{
        marginTop: 6, display: 'flex', justifyContent: 'space-between',
        fontFamily: 'var(--font-grotesk)', fontSize: 10, letterSpacing: '0.10em', color: 'rgba(17,17,21,0.55)'
      }}>
        <span>WK 1</span><span>WK 8</span>
      </div>
      <div className="caption" style={{ marginTop: 12 }}>3 recruiters running it · 45% reduction in time-to-hire · published case study, peer reference call available.</div>
    </div>
  );
}

// LATAM headline visual: 25K hires across 7 countries
function LatamFootprintStat() {
  const [ref, inView] = useInView();
  const countries = ['GT','SV','HN','CR','DO','MX','CO'];
  return (
    <div className="dr-stat" ref={ref}>
      <div className="label">Foundever — LATAM at scale</div>
      <div style={{
        display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 14,
        fontFamily: 'var(--font-text)', fontWeight: 500, letterSpacing: '-0.04em'
      }}>
        <span style={{ fontSize: 64, lineHeight: 1, color: 'var(--tp-ink)' }}>
          <AnimatedNumber to={25} suffix="K" />
        </span>
        <span style={{ fontSize: 22, opacity: 0.55 }}>hires / yr</span>
      </div>
      <div style={{
        marginTop: 16, display: 'flex', gap: 6, alignItems: 'stretch'
      }}>
        {countries.map((cc, i) => (
          <div key={cc} style={{
            flex: 1,
            background: 'var(--tp-ink)',
            opacity: inView ? (0.30 + i * 0.10) : 0,
            transition: `opacity 200ms ${i * 80}ms ease-out`,
            color: 'var(--tp-beige, white)',
            padding: '8px 4px',
            textAlign: 'center',
            fontFamily: 'var(--font-grotesk)',
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: '0.08em',
            borderRadius: 2
          }}>{cc}</div>
        ))}
      </div>
      <div className="caption" style={{ marginTop: 12 }}>7 LATAM countries on a single WhatsApp-first pipeline. Same architecture deploys for 247.ai's Guatemala / Mexico / Colombia operations.</div>
    </div>
  );
}

function SectionGeo({ region, setRegion }) {
  const regionMap = {
    philippines: {
      label: 'Philippines',
      visual: (
        <StatDonut
          value={76}
          subtitle="iQor"
          label="iQor — Philippines · TalkScore at scale"
          caption="76% of applications processed within 24 hours. iQor runs Talkpush in production with TalkScore as the assessment layer across CSR voice and chat hiring — the closest precedent for what 247.ai PH would deploy."
        />
      ),
      blurbTitle: 'iQor — Philippines. TalkScore at scale on the home turf.',
      blurb: 'PH is where the original 2017 relationship lived. Talkpush has been live in the Philippines since 2014, and the platform was designed for the Filipino candidate channel mix — Messenger and WhatsApp-first, with native Facebook integration as a sourcing accelerator. iQor is the closest reference for the TalkScore-led pre-screening pattern 247.ai PH would inherit.',
      configBlocks: [
        { name: 'Native Facebook integration', detail: 'Direct connection to Facebook Lead Ads — candidates flow straight from the ad into a Messenger pre-screening conversation, no landing page in between. Conversion rates step-change because the friction of a redirect and a new form is removed entirely.' },
        { name: 'Outbound voice scheduling', detail: 'Automated phone calls to pre-screened candidates to schedule on-site interviews. Significantly improves show-up rates compared with text-only reminders, because Filipino candidates respond to direct voice contact on hiring matters.' },
        { name: 'CEFR assessment, live or async', detail: 'TalkScore CEFR scoring on live voice or async voice-note submissions, on the candidate\'s preferred channel. Per-role rubric configuration — pronunciation weighting calibrated for the Filipino accent profile.' },
      ]
    },
    india: {
      label: 'India',
      visual: <IndiaVolumeStat />,
      blurbTitle: 'Concentrix India — 70K candidates, 8 weeks, 3 recruiters.',
      blurb: 'India hiring has its own profile: enormous application volumes, heavy agency-channel dependency (35–40% of hires), high fraud rates, and a Gen-Z candidate pool used to applying through WhatsApp first. The India configuration is the same platform PH gets, with India-specific modules turned on.',
      configBlocks: [
        { name: 'Agency Portal', detail: 'Turns the 35–40% agency channel into a structured, auditable funnel. Each partner gets a portal login; duplicates and recycled candidates are flagged automatically.' },
        { name: 'Fraud Shield', detail: 'Aadhaar validation, no-hire college and company databases, duplicate detection, video proctoring with multi-face and voice-mismatch detection. Blocks up to 20% of fraudulent candidates before recruiter time is spent.' },
        { name: 'Multilingual TalkScore', detail: 'Configurable rubric per regional accent — pronunciation weighting calibrated lower for Indian regional accents, comprehension and grammar weighted higher. WhatsApp-first; structured outputs in English for recruiters.' },
      ]
    },
    latam: {
      label: 'Guatemala & LATAM',
      visual: <LatamFootprintStat />,
      blurbTitle: 'Foundever LATAM — 25,000 hires/year on the WhatsApp pipeline.',
      blurb: 'In Guatemala, Mexico, Colombia, and across most of LATAM, WhatsApp is the candidate journey end-to-end — sourcing, voice/video assessment, AI voice calls, contract signing, document collection. The Spanish-then-English handoff (§09) is in production for TaskUs Mexico. Foundever is the regional reference at scale; CMI and Alorica Guatemala are same-country comparators on the ground.',
      configBlocks: [
        { name: 'WhatsApp-first funnel', detail: 'Candidates land in WhatsApp directly from any ad. No forms, no uploads. Knockouts on distance, shift fit, salary alignment happen instantly. Scheduling, recruiter assignment, reminders all in-chat.' },
        { name: 'Spanish-then-English handoff', detail: 'AI voice agent opens in Spanish to set the candidate at ease, then switches to English mid-interview to assess fluency under realistic conditions. Live for TaskUs Mexico — directly portable to 247.ai\'s LATAM operations.' },
        { name: 'Document collection + HRIS handoff', detail: 'Candidate sends ID photos and signed forms as WhatsApp uploads. AI extracts the fields, validates against rules, converts to the HRIS\'s expected schema. Pattern proven at CMI; portable to whatever HRIS sits behind 247.ai\'s LATAM operations.' },
      ]
    }
  };

  // Map UI region key → GeoMapDiagram region key
  const mapRegionKey = {
    philippines: 'philippines',
    india: 'india',
    latam: 'latam'
  }[region] || 'philippines';

  const r = regionMap[region] || regionMap.philippines;
  const order = ['philippines', 'india', 'latam'];

  return (
    <>
      <div className="dr-twocol">
        <div className="left">
          <p className="claim">Three regions where 247.ai operates. Three regions where Talkpush already has direct customer proof at scale.</p>
          <p className="lead">Each region runs the same platform underneath. The configuration on top — channel mix, language defaults, fraud detection, accent weighting — is what makes each region work for the local hiring profile. Toggle the regions below to inspect the per-region case study and configuration.</p>
        </div>
        <div className="right">
          <GeoMapDiagram activeRegion={mapRegionKey} />
        </div>
      </div>

      {/* Region toggle */}
      <div className="dr-region-toggle" role="tablist" style={{ marginTop: 36 }}>
        {order.map(rid => (
          <button
            key={rid}
            className={rid === region ? 'active' : ''}
            onClick={() => setRegion(rid)}
          >{regionMap[rid].label}</button>
        ))}
      </div>

      <RegionPanel
        visual={r.visual}
        blurbTitle={r.blurbTitle}
        blurb={r.blurb}
        configBlocks={r.configBlocks}
      />
    </>
  );
}

// ─── §02 — Resources by audience (TOC, full) ─────────────────────────────

function SectionResources() {
  const cards = [
    {
      audience: 'leadership',
      title: 'Leadership',
      subtitle: 'Strategic and commercial buyers',
      items: [
        { href: '#we-owe',      label: '§03 — What we owe you from last time. The relationship reset.' },
        { href: '#springboard', label: '§04 — Springboard, made agentic. The architectural answer to the 2022 integration objection.' },
        { href: '#harver',      label: '§05 — TalkScore-first, Harver where it fits. The screening recommendation.' },
        { href: '#geo',         label: '§10 — Geo. Per-region case studies and configuration.' },
      ]
    },
    {
      audience: 'ops',
      title: 'Recruitment Ops',
      subtitle: 'Day-to-day platform users',
      items: [
        { href: '#platform', label: '§07 — End-to-end platform. The full operating chain, sourcing through onboarding.' },
        { href: '#roles',    label: '§08 — Built for your role mix. Per-role rubric configuration self-serve.' },
        { href: '#whatsapp', label: '§09 — WhatsApp as 100% channel. The candidate journey for LATAM and emerging markets.' },
        { href: '#geo',      label: '§10 — Geo. Toggle to whichever region is most relevant.' },
      ]
    },
    {
      audience: 'tech',
      title: 'Technical',
      subtitle: 'Due diligence and architecture',
      items: [
        { href: '#talkscore',   label: '§06 — TalkScore explained. Calibration, accents, proctoring, probing, written language.' },
        { href: '#springboard', label: '§04 — MCP architecture. The 32 tools, agent integration pattern, what setup looks like.' },
        { href: '#harver',      label: '§05 — Harver integration. Fields synced, indicators, live deployments.' },
      ]
    },
    {
      audience: 'latam',
      title: 'LATAM',
      subtitle: 'Guatemala / Mexico / Colombia operations',
      items: [
        { href: '#whatsapp', label: '§09 — WhatsApp as 100% channel. Voice / video / contract / AI calling all in WhatsApp.' },
        { href: '#geo',      label: '§10 — Guatemala / LATAM regional tab. Foundever, CMI, Alorica references.' },
      ]
    },
  ];

  return (
    <>
      <div className="dr-twocol">
        <div className="left">
          <p className="claim">Different teams inside 247.ai will read different parts. Each section below is self-contained — forward whichever ones are relevant.</p>
          <p className="lead">The four cards below map dossier sections to the audience and use case they best serve. Pulled out so reviewers can route directly to what matters and skip the rest. Plus self-serve product surfaces below — every team can try the core products without a meeting.</p>
        </div>
        <div className="right">
          <div className="dr-stat" style={{ padding: '20px 22px' }}>
            <div className="label">If you only read three sections</div>
            <ul style={{ margin: '10px 0 0', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <li style={{ display: 'grid', gridTemplateColumns: '14px 1fr', gap: 8, fontSize: 13.5, lineHeight: 1.5, color: 'rgba(17,17,21,0.78)' }}>
                <span aria-hidden="true" style={{ color: 'rgba(17,17,21,0.4)' }}>—</span>
                <span><strong>§04</strong> — Springboard, made agentic. The architectural difference between 2022 and 2026.</span>
              </li>
              <li style={{ display: 'grid', gridTemplateColumns: '14px 1fr', gap: 8, fontSize: 13.5, lineHeight: 1.5, color: 'rgba(17,17,21,0.78)' }}>
                <span aria-hidden="true" style={{ color: 'rgba(17,17,21,0.4)' }}>—</span>
                <span><strong>§05</strong> — TalkScore first, Harver where it fits. The pre-screening recommendation.</span>
              </li>
              <li style={{ display: 'grid', gridTemplateColumns: '14px 1fr', gap: 8, fontSize: 13.5, lineHeight: 1.5, color: 'rgba(17,17,21,0.78)' }}>
                <span aria-hidden="true" style={{ color: 'rgba(17,17,21,0.4)' }}>—</span>
                <span><strong>§10</strong> — Geo. Whichever region is most relevant — proof in all three.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Four-card audience layout */}
      <div className="dr-resources" style={{
        marginTop: 40,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: 14
      }}>
        {cards.map(c => (
          <div key={c.audience} className="dr-resource-card" style={{
            background: 'var(--tp-white)',
            border: '1px solid rgba(17,17,21,0.10)',
            borderRadius: 4,
            padding: '22px 22px'
          }}>
            <div style={{
              fontFamily: 'var(--font-grotesk)',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'rgba(17,17,21,0.55)',
              marginBottom: 4
            }}>For</div>
            <h4 style={{
              fontFamily: 'var(--font-text)',
              fontSize: 17,
              fontWeight: 600,
              letterSpacing: '-0.01em',
              margin: '0 0 4px',
              color: 'var(--tp-ink)'
            }}>{c.title}</h4>
            <div style={{
              fontFamily: 'var(--font-text)',
              fontSize: 12.5,
              fontStyle: 'italic',
              color: 'rgba(17,17,21,0.55)',
              marginBottom: 14
            }}>{c.subtitle}</div>
            <ul style={{
              margin: 0, padding: 0, listStyle: 'none',
              display: 'flex', flexDirection: 'column', gap: 10
            }}>
              {c.items.map((item, i) => (
                <li key={i} style={{
                  fontFamily: 'var(--font-text)',
                  fontSize: 13,
                  lineHeight: 1.5
                }}>
                  <a
                    href={item.href}
                    style={{
                      color: 'rgba(17,17,21,0.85)',
                      textDecoration: 'none',
                      borderBottom: '1px solid rgba(17,17,21,0.18)',
                      paddingBottom: 1
                    }}
                  >{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Self-serve band */}
      <div className="dr-selfserve" style={{ marginTop: 40 }}>
        <div className="item">
          <h5>talkscore.live</h5>
          <p>Build a working AI interview in under 5 minutes. Pick the role, choose 2–6 soft skills, define the persona. The builder generates everything.</p>
          <a href="https://talkscore.live" target="_blank" rel="noreferrer">Open the builder ↗</a>
        </div>
        <div className="item">
          <h5>talkscore-hub.talkpush.com</h5>
          <p>The recruiter dashboard — per-candidate breakdowns, score distributions, anomaly detection, calibration audit. The day-to-day surface a 247.ai recruiter would use.</p>
          <a href="https://talkscore-hub.talkpush.com" target="_blank" rel="noreferrer">Open the hub ↗</a>
        </div>
        <div className="item">
          <h5>products.talkpush.com</h5>
          <p>Live product catalogue. 24/7 product demos. Use it to brief any team inside 247.ai before a follow-up meeting — zero scheduling friction.</p>
          <a href="https://products.talkpush.com" target="_blank" rel="noreferrer">Open the catalogue ↗</a>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { SectionGeo, SectionResources });
