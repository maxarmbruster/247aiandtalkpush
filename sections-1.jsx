// 247.ai × Talkpush — Sections 01, 02, 03

// ─── Generic section wrapper (unchanged from eClerx scaffold) ─────────────
function Section({ data, children, dark = false, dimmed = false, currentTab }) {
  const isVisible = data.tabs.includes(currentTab) || currentTab === 'overview';
  return (
    <section
      id={data.id}
      className={`dr-section ${dark ? 'dark' : ''} ${dimmed && !isVisible ? 'dimmed' : ''}`}
      data-section-kind={data.kind}
      data-screen-label={`${data.num} ${data.title}`}
    >
      <div className="dr-section-inner">
        <div className="dr-section-head">
          <div>
            <h2>{data.title}</h2>
          </div>
        </div>
        <div className="dr-section-body">{children}</div>
      </div>
    </section>
  );
}

// ─── Generic stub (used while sections are still being drafted) ────────────
function SectionStub({ note }) {
  return (
    <div style={{
      padding: '48px 32px',
      border: '1px dashed rgba(17,17,21,0.22)',
      borderRadius: 4,
      background: 'rgba(17,17,21,0.025)',
      textAlign: 'center'
    }}>
      <div style={{
        fontFamily: 'var(--font-grotesk)',
        fontSize: 11,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: 'rgba(17,17,21,0.45)',
        marginBottom: 10
      }}>Section draft in progress</div>
      {note && <div style={{
        fontFamily: 'var(--font-text)',
        fontSize: 14.5,
        lineHeight: 1.55,
        color: 'rgba(17,17,21,0.62)',
        maxWidth: 720,
        margin: '0 auto'
      }}>{note}</div>}
    </div>
  );
}

// ─── 01 — Why we're talking again (FULL) ──────────────────────────────────

function CompanyContextPanel() {
  const ctx = [
    { label: 'Active ATS',                value: 'Springboard',                   note: 'No swap proposed. See §04.' },
    { label: 'Active assessment vendor',  value: 'Harver',                        note: 'TalkScore-first; Harver where it fits. See §05.' },
    { label: 'Active geographies',        value: 'PH · India · Guatemala / LATAM', note: 'Plus an emerging South Africa footprint.' },
    { label: 'Strategic direction',       value: 'Global, agentic, parallel',      note: 'Multi-region rollout — not phased.' },
  ];
  return (
    <div style={{
      background: 'var(--tp-white)',
      border: '1px solid rgba(17,17,21,0.10)',
      borderRadius: 4,
      padding: '20px 22px'
    }}>
      <div style={{
        fontFamily: 'var(--font-grotesk)',
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: 'rgba(17,17,21,0.55)',
        marginBottom: 14
      }}>247.ai today — context for this dossier</div>
      <ul style={{
        margin: 0,
        padding: 0,
        listStyle: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }}>
        {ctx.map((c, i) => (
          <li key={i} style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            paddingBottom: i < ctx.length - 1 ? 12 : 0,
            borderBottom: i < ctx.length - 1 ? '1px solid rgba(17,17,21,0.08)' : 'none',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'baseline' }}>
              <span style={{
                fontFamily: 'var(--font-grotesk)',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.10em',
                textTransform: 'uppercase',
                color: 'rgba(17,17,21,0.55)'
              }}>{c.label}</span>
              <span style={{
                fontFamily: 'var(--font-text)',
                fontSize: 13.5,
                fontWeight: 500,
                color: 'var(--tp-ink)',
                textAlign: 'right'
              }}>{c.value}</span>
            </div>
            <div style={{
              fontFamily: 'var(--font-text)',
              fontSize: 12.5,
              fontStyle: 'italic',
              color: 'rgba(17,17,21,0.55)',
              marginTop: 4,
              lineHeight: 1.45
            }}>{c.note}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AspectCard({ num, title, ask, dossier }) {
  return (
    <div style={{
      background: 'var(--tp-white)',
      border: '1px solid rgba(17,17,21,0.10)',
      borderRadius: 4,
      padding: '24px 22px',
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }}>
      <div>
        <div style={{
          fontFamily: 'var(--font-grotesk)',
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--tp-ink)',
          marginBottom: 8
        }}>
          <span style={{
            display: 'inline-block', background: 'var(--tp-ink)', color: 'var(--tp-beige)',
            padding: '2px 7px', marginRight: 10, borderRadius: 2, letterSpacing: '0.08em'
          }}>{num}</span>
          {title}
        </div>
        <div style={{
          fontFamily: 'var(--font-text)',
          fontSize: 14.5,
          fontWeight: 500,
          lineHeight: 1.45,
          color: 'var(--tp-ink)'
        }}>{ask}</div>
      </div>
      <div style={{
        marginTop: 'auto',
        paddingTop: 12,
        borderTop: '1px solid rgba(17,17,21,0.08)',
        fontFamily: 'var(--font-text)',
        fontSize: 12.5,
        lineHeight: 1.5,
        color: 'rgba(17,17,21,0.65)',
      }}>
        <span style={{
          fontFamily: 'var(--font-grotesk)',
          fontSize: 10.5,
          fontWeight: 600,
          letterSpacing: '0.10em',
          textTransform: 'uppercase',
          color: 'rgba(17,17,21,0.55)',
          marginRight: 8
        }}>Answered in</span>
        {dossier}
      </div>
    </div>
  );
}

function SectionWhyAgain() {
  return (
    <>
      <div className="dr-twocol">
        <div className="left">
          <p className="claim">In April 2026, 247.ai reopened a conversation that had been quiet for three years. The April 28 demo brought together teams across the Philippines, India, Guatemala, and a technical track — five participants, three regions, one cross-functional ask.</p>
          <p className="lead">The structure 247.ai brought to that conversation was clean: pre-screening with CEFR proof, AI-led interview matched to specific role competencies, then document collection and onboarding format conversion. Three aspects, end to end. This dossier is the formal answer — to that ask, and to the back-history that gets us here. Sections 02 and 03 cover the relationship reset and the architectural answer to the 2022 integration objection. Sections 04 onward address the three-aspect ask in detail.</p>
        </div>
        <div className="right">
          <CompanyContextPanel />
        </div>
      </div>

      {/* Three-aspect cards */}
      <div style={{ marginTop: 56 }}>
        <h3 style={{
          fontFamily: 'var(--font-text)',
          fontWeight: 600,
          fontSize: 22,
          letterSpacing: '-0.01em',
          margin: '0 0 6px'
        }}>The three-aspect ask — and where each one is answered</h3>
        <p style={{
          fontFamily: 'var(--font-text)',
          fontSize: 14,
          color: 'rgba(17,17,21,0.6)',
          margin: '0 0 24px',
          maxWidth: 720
        }}>This is the structure 247.ai brought to the demo. The dossier is matched to it directly.</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 14
        }}>
          <AspectCard
            num="01"
            title="Pre-screening with CEFR proof"
            ask="Filter candidates at the top of the funnel against a defensible CEFR benchmark, in volume, before any human time is spent."
            dossier={<span>§05 (TalkScore + Harver) · §06 (TalkScore explained)</span>}
          />
          <AspectCard
            num="02"
            title="AI-led interview matched to competencies"
            ask="A dynamic interview that adapts to the role family — voice CSR, chat CSR, banking, healthcare, telco — and routes candidates to the right pathway."
            dossier={<span>§06 (TalkScore) · §08 (Built for your role mix)</span>}
          />
          <AspectCard
            num="03"
            title="Document collection &amp; onboarding format conversion"
            ask="Collect IDs, signed contracts, and supporting documents through whatever channel the candidate is on — convert them into Springboard's expected format."
            dossier={<span>§07 (End-to-end platform) · §04 (Springboard agentic)</span>}
          />
        </div>
      </div>

      {/* §02 immediately follows with the full audience TOC, so §01 ends here */}
    </>
  );
}

// ─── 02 — What we owe you from last time (FULLY BUILT — calibration sample) ─

function PartnershipTimeline() {
  // Three nodes: 2017 partnership, 2022 break, 2026 reconnect.
  // Quiet, elegant — a fact-based illustration, not a marketing graphic.
  const nodeColor = 'rgba(17,17,21,0.85)';
  const lineColor = 'rgba(17,17,21,0.20)';
  return (
    <div style={{
      padding: '32px 4px 4px',
    }}>
      <div style={{
        position: 'relative',
        height: 8,
        margin: '0 28px',
      }}>
        {/* the line */}
        <div style={{
          position: 'absolute', left: 0, right: 0, top: '50%',
          height: 1, background: lineColor, transform: 'translateY(-0.5px)'
        }}></div>

        {/* the three nodes — positioned at ~10%, ~50%, ~90% */}
        {[
          { left: '8%', label: '2017' },
          { left: '50%', label: '2022' },
          { left: '92%', label: '2026' },
        ].map((n, i) => (
          <div key={i} style={{
            position: 'absolute', left: n.left, top: '50%',
            transform: 'translate(-50%, -50%)',
            width: 9, height: 9, borderRadius: '50%',
            background: nodeColor
          }}></div>
        ))}
      </div>

      {/* Year + caption columns under each node */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: 16,
        marginTop: 18,
        padding: '0 4px'
      }}>
        {[
          {
            year: '2017',
            title: 'First customer',
            sub: '247.ai PH became the first customer of our first conversational AI chatbot — built that year.',
            mood: 'beginning'
          },
          {
            year: '2022',
            title: 'Partnership ended',
            sub: 'After 5 years. Three reasons named in writing: ramp-up downtime, manual reporting, and a strategic pivot to in-house tooling.',
            mood: 'middle'
          },
          {
            year: '2026',
            title: 'Reconnect',
            sub: '247.ai reopened the conversation. Multi-team April demo across PH, India, and LATAM. Five days of follow-up — and this dossier.',
            mood: 'end'
          },
        ].map((n, i) => (
          <div key={i} style={{
            textAlign: 'center',
            padding: '0 4px'
          }}>
            <div style={{
              fontFamily: 'var(--font-grotesk)',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.14em',
              color: 'rgba(17,17,21,0.55)',
              marginBottom: 6
            }}>{n.year}</div>
            <div style={{
              fontFamily: 'var(--font-text)',
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--tp-ink)',
              marginBottom: 4
            }}>{n.title}</div>
            <div style={{
              fontFamily: 'var(--font-text)',
              fontSize: 12.5,
              lineHeight: 1.5,
              color: 'rgba(17,17,21,0.62)'
            }}>{n.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ThenNowCard({ num, eyebrow, thenQuote, thenAttrib, thenContext, nowHead, nowPoints }) {
  return (
    <div style={{
      background: 'var(--tp-white)',
      border: '1px solid rgba(17,17,21,0.10)',
      borderRadius: 4,
      padding: '28px 26px',
      display: 'flex',
      flexDirection: 'column',
      gap: 18,
      minHeight: 0
    }}>
      <div style={{
        fontFamily: 'var(--font-grotesk)',
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: 'var(--tp-ink)',
      }}>
        <span style={{
          display: 'inline-block',
          background: 'var(--tp-ink)',
          color: 'var(--tp-beige)',
          padding: '2px 7px',
          marginRight: 10,
          borderRadius: 2,
          letterSpacing: '0.08em'
        }}>{num}</span>
        {eyebrow}
      </div>

      {/* THEN block */}
      <div>
        <div style={{
          fontFamily: 'var(--font-grotesk)',
          fontSize: 10.5,
          fontWeight: 600,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'rgba(17,17,21,0.5)',
          marginBottom: 10
        }}>Then — 2021 / 2022</div>
        <blockquote style={{
          margin: 0,
          fontFamily: 'var(--font-text)',
          fontSize: 15,
          lineHeight: 1.45,
          color: 'var(--tp-ink)',
          fontStyle: 'italic',
          paddingLeft: 14,
          borderLeft: '2px solid rgba(17,17,21,0.25)'
        }}>"{thenQuote}"</blockquote>
        <div style={{
          fontFamily: 'var(--font-grotesk)',
          fontSize: 11.5,
          color: 'rgba(17,17,21,0.55)',
          marginTop: 8,
          paddingLeft: 14
        }}>— {thenAttrib}</div>
        <p style={{
          fontFamily: 'var(--font-text)',
          fontSize: 14,
          lineHeight: 1.55,
          color: 'rgba(17,17,21,0.78)',
          margin: '14px 0 0'
        }}>{thenContext}</p>
      </div>

      {/* divider */}
      <div style={{
        height: 1,
        background: 'rgba(17,17,21,0.08)'
      }}></div>

      {/* NOW block */}
      <div>
        <div style={{
          fontFamily: 'var(--font-grotesk)',
          fontSize: 10.5,
          fontWeight: 600,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--tp-ink)',
          marginBottom: 10
        }}>
          <span style={{
            display: 'inline-block',
            width: 6, height: 6, borderRadius: '50%',
            background: 'var(--accent-solid, var(--tp-orange))',
            marginRight: 8,
            verticalAlign: 'middle'
          }}></span>
          Now — 2026
        </div>
        <p style={{
          fontFamily: 'var(--font-text)',
          fontSize: 14.5,
          lineHeight: 1.55,
          color: 'var(--tp-ink)',
          margin: '0 0 10px',
          fontWeight: 500
        }}>{nowHead}</p>
        <ul style={{
          margin: 0,
          padding: 0,
          listStyle: 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: 8
        }}>
          {nowPoints.map((p, i) => (
            <li key={i} style={{
              display: 'grid',
              gridTemplateColumns: '14px 1fr',
              gap: 8,
              fontFamily: 'var(--font-text)',
              fontSize: 13.5,
              lineHeight: 1.55,
              color: 'rgba(17,17,21,0.78)'
            }}>
              <span aria-hidden="true" style={{
                color: 'rgba(17,17,21,0.4)',
                lineHeight: 1.55
              }}>—</span>
              <span dangerouslySetInnerHTML={{__html: p}} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SectionWeOwe() {
  return (
    <>
      {/* Top: claim + lead, with partnership timeline on right */}
      <div className="dr-twocol">
        <div className="left">
          <p className="claim">In March 2017, 247.ai PH became the first customer of Talkpush's first conversational chatbot. In March 2022, after five years, the partnership ended. We don't want to gloss over that.</p>
          <p className="lead">247.ai's non-renewal email named three reasons: downtime under ramp, shallow integration with manual reporting, and a strategic move to in-house tooling. The cards below address each one — not in marketing language, but with architecture proof.</p>
        </div>
        <div className="right">
          <PartnershipTimeline />
        </div>
      </div>

      {/* Three then-now cards */}
      <div style={{ marginTop: 56 }}>
        <h3 style={{
          fontFamily: 'var(--font-text)',
          fontWeight: 600,
          fontSize: 22,
          letterSpacing: '-0.01em',
          margin: '0 0 6px'
        }}>Three things were broken in 2021. Here's where they are now.</h3>
        <p style={{
          fontFamily: 'var(--font-text)',
          fontSize: 14,
          color: 'rgba(17,17,21,0.6)',
          margin: '0 0 24px',
          maxWidth: 720
        }}>Each card pairs a real quote from the 2021 / 2022 record with the specific architectural change that addresses it in 2026. Sections 03, 06 and 09 prove these claims with the customer references behind them.</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
        }} className="dr-thennow-grid">
          <ThenNowCard
            num="01"
            eyebrow="Performance under ramp"
            thenQuote="Bulk movements get executed after 12 hours… we are at our peak of peak in hiring."
            thenAttrib="Lin Bautista, 247.ai PH · September 24, 2021 · cc'd to the CEO"
            thenContext="Latency at peak forced the team to revert to per-candidate manual operations. The platform couldn't keep up with the ramp it had been promised to support."
            nowHead="The platform processes more than 1M hires per year, and the volume profile has lapped itself."
            nowPoints={[
              '<strong>Concentrix India:</strong> 70,000 candidates screened in 8 weeks · 3 recruiters running it.',
              '<strong>Foundever:</strong> 25,000 hires/year across 7 LATAM countries on the same WhatsApp pipeline.',
              '<strong>TaskUs Egypt:</strong> 500 → 1,000 hires in 30 days without adding recruiters.',
              "None of this volume was technically achievable on the 2021 platform you remember."
            ]}
          />

          <ThenNowCard
            num="02"
            eyebrow="Integration depth"
            thenQuote="Integration, while possible, was not in our direction. We have decided to leverage on our existing tool that can allow us to do customization and align reporting."
            thenAttrib="Me-Ann Batallones, 247.ai · non-renewal email, March 28, 2022"
            thenContext="The Talkpush–Applicare integration was open-API only. Reporting was manual. A deeper custom integration was technically feasible but not a priority — and the friction made staying with us harder than leaving."
            nowHead="MCP changes the integration question entirely — see Section 04."
            nowPoints={[
              "Model Context Protocol exposes Talkpush as <strong>32 tools</strong> any AI agent can call directly: candidate search, campaign management, messaging, resume analysis, pipeline movement.",
              "Your <strong>Springboard team builds an agent</strong> on top of Springboard. Via MCP, that agent operates Talkpush conversationally — sourcing, screening, scheduling, status updates.",
              "No custom point-to-point integration project. No manual reporting layer. The reporting <em>is</em> the conversation.",
              "This is the architecture difference. It's not a feature — it's a new way to plug in."
            ]}
          />

          <ThenNowCard
            num="03"
            eyebrow="Operating model"
            thenQuote="We had challenges especially when we shifted to a virtual process… many days of unproductive time due to the technical issues from Talkpush's end."
            thenAttrib="Me-Ann Batallones · non-renewal email, March 28, 2022"
            thenContext="In 2021, Talkpush was a recruitment chatbot — useful, focused, narrow. Reporting and analytics had to be assembled by hand. When something broke, it broke loudly."
            nowHead="The platform is now a suite — assessment, audit, hypercare, retention scoring, agentic — sitting on the same data layer."
            nowPoints={[
              '<strong>TalkScore</strong> for AI-driven CEFR assessment, validated against Versant at 92% pass/fail agreement.',
              '<strong>Voice Interaction Auditor</strong> — external-grade audit layer over AI interviews. Not a "trust us" black box.',
              '<strong>Hypercare Dashboard</strong> — live operational surface during go-live windows, used by Concentrix, TaskUs, Alorica.',
              '<strong>Predictive Hiring</strong> — 25% reduction in early attrition for customers with enough data flowing through the platform.'
            ]}
          />
        </div>
      </div>

      {/* Closing callout */}
      <div className="dr-info-card" style={{ marginTop: 48 }}>
        <div className="dr-info-card-head">
          <span className="ey">What this means for the 2026 conversation</span>
          <h4>This isn't an ask to forget what happened. It's an invitation to see what's now possible.</h4>
        </div>
        <div className="dr-info-card-body">
          <div className="row">
            <span className="k">Architecture</span>
            <span className="v">Section 04 (Springboard, made agentic) is the structural answer to the 2022 integration objection. The 2022 ask required a custom integration project; the 2026 architecture removes that requirement entirely.</span>
          </div>
          <div className="row">
            <span className="k">Operating model</span>
            <span className="v">Sections 07 (platform) and 09 (WhatsApp) show how the full operating chain — pre-screening, AI interview, document collection, onboarding — runs end-to-end on a system that scales differently from 2021.</span>
          </div>
          <div className="row">
            <span className="k">Assessment</span>
            <span className="v">Section 06 (TalkScore explained) covers calibration, proctoring, accent handling, and per-role rubric configuration — the technical detail that determines whether the assessment fits 247.ai's role mix.</span>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── 03 — Springboard, made agentic (FULL) ───────────────────────────────

function MCPArchDiagram() {
  // Two stacked architecture pictures: 2022 model vs 2026 model.
  // Quiet, factual — no marketing flourish. Same visual register as PartnershipTimeline.
  const inkSoft = 'rgba(17,17,21,0.82)';
  const ruleColor = 'rgba(17,17,21,0.30)';
  const labelColor = 'rgba(17,17,21,0.55)';

  const Box = ({ children, dim }) => (
    <div style={{
      background: dim ? 'rgba(17,17,21,0.04)' : 'var(--tp-white)',
      border: `1px solid ${dim ? 'rgba(17,17,21,0.18)' : 'rgba(17,17,21,0.30)'}`,
      borderRadius: 3,
      padding: '8px 12px',
      fontFamily: 'var(--font-text)',
      fontSize: 12,
      fontWeight: 500,
      color: dim ? 'rgba(17,17,21,0.55)' : 'var(--tp-ink)',
      textAlign: 'center'
    }}>{children}</div>
  );

  const VLine = () => (
    <div style={{
      width: 1, height: 14, background: ruleColor, margin: '0 auto'
    }}></div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* 2022 — TRADITIONAL MODEL */}
      <div style={{
        border: '1px solid rgba(17,17,21,0.10)',
        borderRadius: 4,
        padding: '14px 16px 18px',
        background: 'rgba(17,17,21,0.015)'
      }}>
        <div style={{
          fontFamily: 'var(--font-grotesk)',
          fontSize: 10.5,
          fontWeight: 600,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: labelColor,
          marginBottom: 12
        }}>2022 — Traditional integration</div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ flex: 1 }}><Box>Springboard</Box></div>
          <div style={{
            flex: '0 0 auto',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: 4, minWidth: 110
          }}>
            <div style={{
              width: '100%',
              fontFamily: 'var(--font-grotesk)',
              fontSize: 10,
              color: labelColor,
              textAlign: 'center',
              padding: '5px 8px',
              border: `1px dashed ${ruleColor}`,
              borderRadius: 2
            }}>Custom API project</div>
            <div style={{
              fontFamily: 'var(--font-text)',
              fontSize: 10.5,
              color: 'rgba(17,17,21,0.5)',
              fontStyle: 'italic'
            }}>↔</div>
          </div>
          <div style={{ flex: 1 }}><Box dim>Talkpush</Box></div>
        </div>
        <div style={{
          fontFamily: 'var(--font-text)',
          fontSize: 11.5,
          color: 'rgba(17,17,21,0.6)',
          marginTop: 10,
          textAlign: 'center',
          lineHeight: 1.5
        }}>Reporting layer assembled by hand · brittle to either side changing · engineering-led</div>
      </div>

      {/* 2026 — AGENTIC MODEL */}
      <div style={{
        border: `1px solid ${inkSoft}`,
        borderRadius: 4,
        padding: '14px 16px 18px',
        background: 'var(--tp-white)'
      }}>
        <div style={{
          fontFamily: 'var(--font-grotesk)',
          fontSize: 10.5,
          fontWeight: 600,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--tp-ink)',
          marginBottom: 12
        }}>
          <span style={{
            display: 'inline-block', width: 6, height: 6, borderRadius: '50%',
            background: 'var(--accent-solid, var(--tp-blue))',
            marginRight: 8, verticalAlign: 'middle'
          }}></span>
          2026 — Agentic via MCP
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          <Box>Recruiter (natural language)</Box>
          <VLine />
          <Box>AI Agent (Claude / Springboard's choice)</Box>
          <VLine />
          <div style={{
            fontFamily: 'var(--font-grotesk)',
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: '0.10em',
            color: 'var(--tp-ink)',
            background: 'var(--accent, var(--tp-blue-lighter))',
            padding: '5px 10px',
            borderRadius: 2
          }}>MCP — 32 tools</div>
          <VLine />
          <div style={{ display: 'flex', gap: 12, width: '100%' }}>
            <div style={{ flex: 1 }}><Box>Springboard</Box></div>
            <div style={{ flex: 1 }}><Box>Talkpush</Box></div>
          </div>
        </div>
        <div style={{
          fontFamily: 'var(--font-text)',
          fontSize: 11.5,
          color: 'rgba(17,17,21,0.7)',
          marginTop: 12,
          textAlign: 'center',
          lineHeight: 1.5
        }}>The agent does the integrating · the conversation IS the report · 1-day setup</div>
      </div>
    </div>
  );
}

function WorkflowExample({ ask, calls, result }) {
  return (
    <div style={{
      background: 'var(--tp-white)',
      border: '1px solid rgba(17,17,21,0.10)',
      borderRadius: 4,
      padding: '20px 22px',
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }}>
      {/* The recruiter's natural-language ask */}
      <div>
        <div style={{
          fontFamily: 'var(--font-grotesk)',
          fontSize: 10.5,
          fontWeight: 600,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'rgba(17,17,21,0.5)',
          marginBottom: 8
        }}>Recruiter says</div>
        <div style={{
          fontFamily: 'var(--font-text)',
          fontSize: 14.5,
          fontWeight: 500,
          lineHeight: 1.45,
          color: 'var(--tp-ink)',
          padding: '10px 14px',
          background: 'rgba(17,17,21,0.04)',
          borderRadius: 3
        }}>"{ask}"</div>
      </div>

      {/* What the agent does */}
      <div>
        <div style={{
          fontFamily: 'var(--font-grotesk)',
          fontSize: 10.5,
          fontWeight: 600,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'rgba(17,17,21,0.5)',
          marginBottom: 8
        }}>Agent calls (MCP)</div>
        <div style={{
          fontFamily: 'var(--font-mono, ui-monospace, "SF Mono", Consolas, monospace)',
          fontSize: 12,
          color: 'rgba(17,17,21,0.78)',
          lineHeight: 1.55
        }}>
          {calls.map((c, i) => (
            <div key={i} style={{ marginBottom: i < calls.length - 1 ? 4 : 0 }}>
              <span style={{ color: 'rgba(17,17,21,0.4)' }}>›</span> {c}
            </div>
          ))}
        </div>
      </div>

      {/* What comes back */}
      <div>
        <div style={{
          fontFamily: 'var(--font-grotesk)',
          fontSize: 10.5,
          fontWeight: 600,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--tp-ink)',
          marginBottom: 8
        }}>
          <span style={{
            display: 'inline-block', width: 6, height: 6, borderRadius: '50%',
            background: 'var(--accent-solid, var(--tp-blue))',
            marginRight: 8, verticalAlign: 'middle'
          }}></span>
          Recruiter sees
        </div>
        <div style={{
          fontFamily: 'var(--font-text)',
          fontSize: 13.5,
          lineHeight: 1.55,
          color: 'rgba(17,17,21,0.78)'
        }}>{result}</div>
      </div>
    </div>
  );
}

function SectionSpringboard() {
  return (
    <>
      {/* Top: claim + lead, with arch comparison on right */}
      <div className="dr-twocol">
        <div className="left">
          <p className="claim">You're keeping Springboard. We're not asking you to swap it. We're asking what becomes possible when MCP turns Talkpush into 32 tools any AI agent can drive.</p>
          <p className="lead">MCP — Model Context Protocol — is an open standard for letting AI agents call external tools. We've built it. It's live at <a href="https://mcp.talkpush.com" target="_blank" rel="noreferrer" style={{color: 'var(--tp-ink)', borderBottom: '1px solid rgba(17,17,21,0.4)', textDecoration: 'none'}}>mcp.talkpush.com</a> today. For 247.ai, it's the structural answer to the 2022 objection: there's no integration project to push back on, because the agent does the integrating.</p>
        </div>
        <div className="right">
          <MCPArchDiagram />
        </div>
      </div>

      {/* Three concrete workflow examples */}
      <div style={{ marginTop: 56 }}>
        <h3 style={{
          fontFamily: 'var(--font-text)',
          fontWeight: 600,
          fontSize: 22,
          letterSpacing: '-0.01em',
          margin: '0 0 6px'
        }}>What this looks like in practice</h3>
        <p style={{
          fontFamily: 'var(--font-text)',
          fontSize: 14,
          color: 'rgba(17,17,21,0.6)',
          margin: '0 0 24px',
          maxWidth: 720
        }}>Three workflows your recruiters could run today. The agent figures out which tools to call, calls them, and synthesises the result. No UI navigation. No engineering ticket. No reporting layer to maintain.</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 14
        }}>
          <WorkflowExample
            ask="Find me 10 strong banking candidates from this week's pipeline who haven't been contacted yet."
            calls={[
              "candidate_search(campaign='banking', status='AI-passed')",
              "filter(date='last 7 days', contacted=false)",
              "rank(by='TalkScore overall')"
            ]}
            result="A ranked list of 10 candidates with their AI interview scores, phone numbers, and the reason each was surfaced — pasted straight into the chat so the recruiter can act."
          />

          <WorkflowExample
            ask="Move all candidates who passed today's AI interview into the hiring manager queue and send each one the WhatsApp scheduling link."
            calls={[
              "candidate_search(date='today', talkscore_pass=true)",
              "move_candidates(to_folder='hiring-manager-queue')",
              "send_message_template(template='schedule_link', channel='whatsapp')"
            ]}
            result="Confirmation that 47 candidates were moved and WhatsApp messages sent. Failures (e.g. opted-out numbers) listed for manual review."
          />

          <WorkflowExample
            ask="Why did Anjali get a B1 score? Show me the audio and break down her dimensions."
            calls={[
              "get_candidate(name='Anjali')",
              "get_assessment_detail(candidate_id, dimensions=all)",
            ]}
            result="Anjali's CEFR breakdown by dimension (fluency, pronunciation, grammar, vocab, listening), the audio file with timestamps, the AI's per-dimension reasoning, and the question prompts she answered."
          />
        </div>
      </div>

      {/* What's different from a traditional integration */}
      <div style={{ marginTop: 56 }}>
        <h3 style={{
          fontFamily: 'var(--font-text)',
          fontWeight: 600,
          fontSize: 22,
          letterSpacing: '-0.01em',
          margin: '0 0 16px'
        }}>What's different from a traditional integration</h3>
        <table className="dr-table">
          <thead>
            <tr>
              <th>Dimension</th>
              <th>Traditional API integration</th>
              <th>Agentic via MCP</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Build effort</strong></td>
              <td>Custom code per workflow. Engineering project. Quarters, not weeks.</td>
              <td>Connect once. All 32 tools available. 1-day setup.</td>
            </tr>
            <tr>
              <td><strong>Resilience</strong></td>
              <td>Brittle. Either system changing breaks the pipe.</td>
              <td>Self-healing. The agent adapts to schema and naming changes.</td>
            </tr>
            <tr>
              <td><strong>Reporting</strong></td>
              <td>Build a separate analytics layer on top.</td>
              <td>The conversation <em>is</em> the report.</td>
            </tr>
            <tr>
              <td><strong>Workflow flexibility</strong></td>
              <td>Each new workflow needs a new spec, new ticket, new release.</td>
              <td>Recruiter asks. Agent decides. No ticket.</td>
            </tr>
            <tr>
              <td><strong>Who drives it</strong></td>
              <td>Engineering bottleneck.</td>
              <td>Whoever's at the keyboard.</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* The 32 tools — what they cover */}
      <div style={{ marginTop: 48 }}>
        <details className="dr-expander">
          <summary>
            What's in the 32 tools — the full surface area
            <span className="summary-meta">candidate · campaign · messaging · assessment · pipeline</span>
            <span className="icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </span>
          </summary>
          <div className="body">
            <p style={{margin: '0 0 14px'}}>The MCP server exposes 32 distinct tools today. They group into five categories — each tool is callable independently, and the agent composes them into workflows.</p>
            <ul style={{paddingLeft: 18, margin: 0}}>
              <li><strong>Candidate operations</strong> — search, filter, fetch detail, get history, find duplicates, bulk-update status.</li>
              <li><strong>Campaign management</strong> — list campaigns, get config, create campaigns, update knockout rules, manage folder structure.</li>
              <li><strong>Messaging &amp; outreach</strong> — send templates across WhatsApp / Messenger / SMS / email, schedule sequences, check delivery status.</li>
              <li><strong>Assessment &amp; AI interview</strong> — fetch TalkScore reports, get full transcripts, run dimension breakdowns, audit calibration.</li>
              <li><strong>Pipeline movement</strong> — move candidates between stages, trigger Autoflow rules, export decisions to downstream systems including Springboard.</li>
            </ul>
            <p style={{margin: '14px 0 0', fontSize: 13.5, color: 'rgba(17,17,21,0.65)'}}>Browse the live tool list at <a href="https://mcp.talkpush.com" target="_blank" rel="noreferrer" style={{color: 'var(--tp-ink)'}}>mcp.talkpush.com</a>.</p>
          </div>
        </details>
        <details className="dr-expander">
          <summary>
            What setup looks like for 247.ai
            <span className="summary-meta">1-day · auth · scoping · zero engineering on your side</span>
            <span className="icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </span>
          </summary>
          <div className="body">
            <ol style={{paddingLeft: 18, margin: 0}}>
              <li><strong>We turn on MCP</strong> for your Talkpush instance — issue auth credentials, define tool scopes per role, set rate limits.</li>
              <li><strong>Your Springboard team</strong> — given 247.ai's stated GenAI direction, this team likely already exists — points its agent at our MCP endpoint.</li>
              <li><strong>The agent gets access</strong> to the 32 tools alongside whatever Springboard tools it already exposes. Recruiters interact with one assistant; it drives both systems.</li>
              <li><strong>That's it.</strong> No custom integration project. No middleware. No long-running engineering ticket. The 2022 objection — "integration was not in our direction" — doesn't apply here, because there's no integration project to budget for.</li>
            </ol>
          </div>
        </details>
        <details className="dr-expander">
          <summary>
            Customers running on this today
            <span className="summary-meta">production use, not a roadmap promise</span>
            <span className="icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </span>
          </summary>
          <div className="body">
            <p style={{margin: 0}}>MCP is in production at multiple Talkpush customers in the BPO sector. The agentic-recruiter workflows above aren't speculative — they're patterns we've already seen recruiters adopt. We can introduce 247.ai to any of these reference customers as part of the pilot scoping conversation.</p>
          </div>
        </details>
      </div>

      {/* Closing callout */}
      <div className="dr-info-card" style={{ marginTop: 48 }}>
        <div className="dr-info-card-head">
          <span className="ey">Why this section is the structural answer to 2022</span>
          <h4>The complaint wasn't that integration didn't exist. It was that integration wasn't worth the project cost. MCP changes the cost equation.</h4>
        </div>
        <div className="dr-info-card-body">
          <div className="row">
            <span className="k">Then</span>
            <span className="v">"Integration, while possible, was not in our direction." A traditional API integration was technically feasible but didn't justify the engineering investment.</span>
          </div>
          <div className="row">
            <span className="k">Now</span>
            <span className="v">There's no investment to justify. MCP is one configuration step on our side and one agent-target switch on yours. Your Springboard team owns the relationship; we own the platform.</span>
          </div>
          <div className="row">
            <span className="k">The pitch</span>
            <span className="v">We're not asking you to fund an integration project. We're asking you to point an agent at us.</span>
          </div>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { Section, SectionStub, SectionWhyAgain, SectionWeOwe, SectionSpringboard });
