// 247.ai × Talkpush — Sections 05, 06, 07, 08, 09 (numbered post-reorder)
// Note: section IDs unchanged. Only num field shifted by +1 in data.js.

// ─── 05 — TalkScore first, Harver where it fits (FULL — short & forward) ──

function CoverageStrip() {
  // Compact horizontal coverage strip — TalkScore on top, Harver second.
  // Just enough to make the "primary vs niche" framing visual without
  // a defensive feature-by-feature comparison.
  const rows = [
    {
      who: 'TalkScore',
      role: 'Primary',
      covers: 'CEFR proficiency · open-ended voice interview · soft skills · comprehension · active listening · per-role rubrics',
      mood: 'primary'
    },
    {
      who: 'Harver',
      role: 'Where it fits',
      covers: 'Typing speed · computer proficiency · pre-built personality archetypes · long-form written grammar',
      mood: 'fallback'
    }
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {rows.map((r, i) => (
        <div key={i} style={{
          background: r.mood === 'primary' ? 'var(--tp-white)' : 'rgba(17,17,21,0.025)',
          border: r.mood === 'primary' ? '1px solid var(--tp-ink)' : '1px solid rgba(17,17,21,0.10)',
          borderRadius: 4,
          padding: '18px 20px',
          display: 'grid',
          gridTemplateColumns: '120px 1fr',
          gap: 18,
          alignItems: 'start'
        }}>
          <div>
            <div style={{
              fontFamily: 'var(--font-text)',
              fontSize: 16,
              fontWeight: 600,
              color: 'var(--tp-ink)',
              letterSpacing: '-0.01em'
            }}>{r.who}</div>
            <div style={{
              fontFamily: 'var(--font-grotesk)',
              fontSize: 10.5,
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: r.mood === 'primary' ? 'var(--accent-solid, var(--tp-blue))' : 'rgba(17,17,21,0.5)',
              marginTop: 4
            }}>{r.role}</div>
          </div>
          <div style={{
            fontFamily: 'var(--font-text)',
            fontSize: 13.5,
            lineHeight: 1.55,
            color: 'rgba(17,17,21,0.78)'
          }}>{r.covers}</div>
        </div>
      ))}
    </div>
  );
}

function SectionHarver() {
  return (
    <>
      <div className="dr-twocol">
        <div className="left">
          <p className="claim">Live voice AI generates better candidate data than the old way of doing assessments. TalkScore is our primary recommendation for 247.ai's pre-screening — and it slots in alongside Harver, not against it.</p>
          <p className="lead">A 5–10 minute conversational interview produces a richer signal — fluency, comprehension, soft skills, real reasoning under pressure — than any static proficiency test, because candidates can't game it the same way. For most BPO role families it's the better assessment. For the specialised tests Harver does well — typing speed, computer proficiency, long-form written grammar — we plug Harver in and surface the results inside the same candidate record.</p>
        </div>
        <div className="right">
          <CoverageStrip />
        </div>
      </div>

      {/* Integration is real and live */}
      <div style={{ marginTop: 48 }}>
        <h3 style={{
          fontFamily: 'var(--font-text)',
          fontWeight: 600,
          fontSize: 22,
          letterSpacing: '-0.01em',
          margin: '0 0 6px'
        }}>Harver integration is in production today</h3>
        <p style={{
          fontFamily: 'var(--font-text)',
          fontSize: 14,
          color: 'rgba(17,17,21,0.6)',
          margin: '0 0 24px',
          maxWidth: 720
        }}>If 247.ai wants to retain Harver — for the specialised tests above, or anywhere else — the integration is live, documented, and operational. Not a roadmap promise.</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 14
        }}>
          <div className="dr-stat">
            <div className="label">Live customer regions</div>
            <ul style={{
              margin: '10px 0 0', padding: 0, listStyle: 'none',
              fontFamily: 'var(--font-text)', fontSize: 13, lineHeight: 1.5,
              color: 'rgba(17,17,21,0.78)',
              display: 'flex', flexDirection: 'column', gap: 4
            }}>
              <li>TaskUs Philippines</li>
              <li>TaskUs Malaysia</li>
              <li>TaskUs Egypt</li>
              <li>TaskUs Greece</li>
              <li>TaskUs Adria</li>
              <li>Concentrix Portugal</li>
              <li>Concentrix France</li>
            </ul>
          </div>

          <div className="dr-stat">
            <div className="label">Fields synced — Harver → Talkpush</div>
            <ul style={{
              margin: '10px 0 0', padding: 0, listStyle: 'none',
              fontFamily: 'var(--font-mono, ui-monospace, "SF Mono", Consolas, monospace)',
              fontSize: 11.5, lineHeight: 1.55,
              color: 'rgba(17,17,21,0.78)',
              display: 'flex', flexDirection: 'column', gap: 3
            }}>
              <li>harver_assessment_id</li>
              <li>harver_assessment_link</li>
              <li>harver_assessment_name</li>
              <li>harver_assessment_overall_score</li>
              <li>harver_assessment_matching_result</li>
              <li>harver_assessment_results_link</li>
              <li>harver_assessment_sync_status</li>
            </ul>
          </div>

          <div className="dr-stat">
            <div className="label">Matching indicators in production</div>
            <ul style={{
              margin: '10px 0 0', padding: 0, listStyle: 'none',
              fontFamily: 'var(--font-text)', fontSize: 13, lineHeight: 1.5,
              color: 'rgba(17,17,21,0.78)',
              display: 'flex', flexDirection: 'column', gap: 4
            }}>
              <li>Personality Fit — Customer Service</li>
              <li>Personality Fit — Sales</li>
              <li>Personality Fit — Tech Support</li>
              <li>Personality Fit — Content Moderator</li>
              <li>Typing &amp; Computer Proficiency</li>
              <li>Spoken &amp; Written English</li>
            </ul>
            <div className="caption" style={{ marginTop: 10 }}>Standard BPO rubric — same indicators 247.ai already configures.</div>
          </div>
        </div>
      </div>

      {/* Closing callout — TalkScore first, Harver as fit */}
      <div className="dr-info-card" style={{ marginTop: 48 }}>
        <div className="dr-info-card-head">
          <span className="ey">The recommendation</span>
          <h4>TalkScore as the primary screen for most role families. Harver where it earns its place.</h4>
        </div>
        <div className="dr-info-card-body">
          <div className="row">
            <span className="k">For voice and chat CSR</span>
            <span className="v">TalkScore alone is the better choice — the live voice interview produces richer signal than static assessments, and the data is configurable per role family. See §06 for the dimensions and the FAQ.</span>
          </div>
          <div className="row">
            <span className="k">For specialised role types</span>
            <span className="v">Harver continues to add value where typing speed, computer proficiency, or long-form written grammar are decision-grade — typically tech support, content moderation, and back-office roles. The integration surfaces both scores on the same candidate record.</span>
          </div>
          <div className="row">
            <span className="k">During the pilot</span>
            <span className="v">A short calibration period running both side-by-side on a sample of candidates is the cleanest way to confirm where each one earns its keep. We do this routinely with new customers.</span>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── 05 — TalkScore explained (FULL) ─────────────────────────────────────

function DimensionsTable() {
  const dims = [
    { d: "CEFR level", w: "Overall English proficiency", o: "A1 → C2" },
    { d: "Fluency", w: "Speech rate, pauses, hesitations", o: "0–100" },
    { d: "Pronunciation", w: "Phoneme accuracy, intelligibility", o: "0–100" },
    { d: "Grammar", w: "Sentence construction, tense, agreement", o: "0–100" },
    { d: "Vocabulary", w: "Range, appropriateness, precision", o: "0–100" },
    { d: "Active listening", w: "Did they answer the question asked?", o: "0–100" },
    { d: "Comprehension", w: "Did they understand context and nuance?", o: "0–100" },
    { d: "Soft skills (configurable)", w: "Empathy, problem-solving, integrity, customer focus, …", o: "0–100 each" },
  ];
  return (
    <table className="dr-table" style={{ marginBottom: 0 }}>
      <thead><tr><th>Dimension</th><th>What it measures</th><th>Output</th></tr></thead>
      <tbody>
        {dims.map(d => (
          <tr key={d.d}>
            <td><strong>{d.d}</strong></td>
            <td>{d.w}</td>
            <td><code style={{ background: 'rgba(17,17,21,0.06)', padding: '2px 6px', borderRadius: 2, fontSize: 11 }}>{d.o}</code></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// AI Interview Builder mockup — interactive role/skill picker → generated questions.
// Stylised to look like the real Builder at talkscore.live without being a live embed.
function InterviewBuilderMockup() {
  const roleFamilies = [
    { id: 'voice-csr',    label: 'Voice CSR',    skills: ['Customer Focus','Active Listening','Empathy','Problem Solving','Composure Under Pressure'], persona: 'Friendly, single follow-up' },
    { id: 'chat-csr',     label: 'Chat CSR',     skills: ['Written Clarity','Multitasking','Empathy','Speed','Customer Focus'],                       persona: 'Neutral, two follow-ups' },
    { id: 'banking',      label: 'Banking',      skills: ['Compliance Awareness','Accuracy','Customer Focus','Composure','Numerical Reasoning'],     persona: 'Strict, three follow-ups' },
    { id: 'healthcare',   label: 'Healthcare',   skills: ['Empathy','Active Listening','Privacy Awareness','Composure','Customer Focus'],            persona: 'Warm, two follow-ups' },
  ];
  const questions = {
    'voice-csr': [
      'Tell me about a time you turned an upset customer into a satisfied one.',
      'A customer is venting at you for something that wasn\'t your fault. Walk me through how you handle it.',
      'How do you keep your tone steady on the 30th call of the day?',
      'When you can\'t solve a customer\'s problem yourself, what do you do?',
    ],
    'chat-csr': [
      'You have three chats open at once and one is escalating. Which do you prioritise and why?',
      'A customer types in all caps and short words — they\'re frustrated. How does your reply change?',
      'Walk me through how you\'d explain a refund policy in writing without sounding cold.',
      'What\'s your approach when you don\'t immediately know the answer to a chat question?',
    ],
    banking: [
      'A customer asks you to do something that violates policy. How do you respond?',
      'You spot what looks like a potential fraud pattern on a customer\'s account. What\'s your next move?',
      'How do you communicate a denied transaction without making the customer feel accused?',
      'What\'s your process for double-checking accuracy when entering sensitive customer information?',
    ],
    healthcare: [
      'A patient is anxious about a procedure. How do you reassure them while keeping the call moving?',
      'You realise you mis-stated something to a patient earlier in the call. What do you do?',
      'How do you handle a call where the patient is clearly unwell and emotional?',
      'A family member calls asking for information you can\'t legally share. Walk me through that conversation.',
    ],
  };

  const [active, setActive] = React.useState('voice-csr');
  const [building, setBuilding] = React.useState(false);
  const cur = roleFamilies.find(r => r.id === active);

  const onBuild = () => {
    setBuilding(true);
    setTimeout(() => setBuilding(false), 1100);
  };

  return (
    <div style={{
      background: '#FAFAF6',
      border: '1px solid rgba(17,17,21,0.14)',
      borderRadius: 6,
      overflow: 'hidden'
    }}>
      {/* Toolbar */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '10px 14px',
        borderBottom: '1px solid rgba(17,17,21,0.10)',
        background: 'rgba(17,17,21,0.04)',
        fontFamily: 'var(--font-grotesk)',
        fontSize: 11,
        color: 'rgba(17,17,21,0.55)',
        letterSpacing: '0.06em'
      }}>
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F57' }}></span>
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FEBC2E' }}></span>
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#28C840' }}></span>
        <span style={{ marginLeft: 12 }}>talkscore.live  ·  AI Interview Builder</span>
      </div>

      {/* Body — two columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', minHeight: 380 }}>
        {/* LEFT: configuration panel */}
        <div style={{ padding: '20px 22px', borderRight: '1px solid rgba(17,17,21,0.10)' }}>
          <div style={{
            fontFamily: 'var(--font-grotesk)',
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'rgba(17,17,21,0.55)',
            marginBottom: 10
          }}>1. Role family</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 22 }}>
            {roleFamilies.map(rf => (
              <button key={rf.id} onClick={() => setActive(rf.id)} style={{
                fontFamily: 'var(--font-text)',
                fontSize: 12.5,
                fontWeight: rf.id === active ? 600 : 500,
                color: rf.id === active ? 'var(--tp-beige, white)' : 'var(--tp-ink)',
                background: rf.id === active ? 'var(--tp-ink)' : 'var(--tp-white, white)',
                border: '1px solid ' + (rf.id === active ? 'var(--tp-ink)' : 'rgba(17,17,21,0.18)'),
                padding: '8px 10px',
                borderRadius: 3,
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 120ms'
              }}>{rf.label}</button>
            ))}
          </div>

          <div style={{
            fontFamily: 'var(--font-grotesk)',
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'rgba(17,17,21,0.55)',
            marginBottom: 10
          }}>2. Soft skills to assess</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 22 }}>
            {cur.skills.map(s => (
              <span key={s} style={{
                fontFamily: 'var(--font-text)',
                fontSize: 11.5,
                fontWeight: 500,
                background: 'var(--accent, rgba(187,202,240,0.45))',
                color: 'var(--tp-ink)',
                padding: '4px 9px',
                borderRadius: 3,
                border: '1px solid rgba(17,17,21,0.12)'
              }}>✓ {s}</span>
            ))}
          </div>

          <div style={{
            fontFamily: 'var(--font-grotesk)',
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'rgba(17,17,21,0.55)',
            marginBottom: 10
          }}>3. Persona</div>
          <div style={{
            fontFamily: 'var(--font-text)',
            fontSize: 13,
            color: 'var(--tp-ink)',
            padding: '8px 12px',
            background: 'var(--tp-white, white)',
            border: '1px solid rgba(17,17,21,0.18)',
            borderRadius: 3,
            marginBottom: 22
          }}>{cur.persona}</div>

          <button onClick={onBuild} style={{
            width: '100%',
            background: 'var(--tp-ink)',
            color: 'var(--tp-beige, white)',
            border: 'none',
            padding: '11px 16px',
            borderRadius: 3,
            fontFamily: 'var(--font-grotesk)',
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '0.10em',
            textTransform: 'uppercase',
            cursor: 'pointer'
          }}>{building ? 'Generating…' : 'Build interview →'}</button>
        </div>

        {/* RIGHT: generated questions panel */}
        <div style={{
          padding: '20px 22px',
          background: 'var(--tp-white, white)',
          opacity: building ? 0.45 : 1,
          transition: 'opacity 200ms'
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginBottom: 14
          }}>
            <div style={{
              fontFamily: 'var(--font-grotesk)',
              fontSize: 10.5,
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'rgba(17,17,21,0.55)'
            }}>Generated interview · {cur.label}</div>
            <div style={{
              fontFamily: 'var(--font-grotesk)',
              fontSize: 10,
              color: 'rgba(17,17,21,0.45)',
              fontStyle: 'italic'
            }}>~5–10 min · async</div>
          </div>
          <ol style={{
            margin: 0, padding: 0, listStyle: 'none',
            display: 'flex', flexDirection: 'column', gap: 10
          }}>
            {questions[active].map((q, i) => (
              <li key={i} style={{
                display: 'grid',
                gridTemplateColumns: '24px 1fr',
                gap: 10,
                padding: '10px 12px',
                background: 'rgba(17,17,21,0.025)',
                borderLeft: '2px solid rgba(17,17,21,0.20)',
                borderRadius: 2,
                fontFamily: 'var(--font-text)',
                fontSize: 13,
                lineHeight: 1.5,
                color: 'var(--tp-ink)'
              }}>
                <span style={{
                  fontFamily: 'var(--font-grotesk)',
                  fontSize: 10,
                  letterSpacing: '0.06em',
                  color: 'rgba(17,17,21,0.55)',
                  fontWeight: 600,
                  paddingTop: 2
                }}>Q{i+1}</span>
                <span>{q}</span>
              </li>
            ))}
          </ol>
          <div style={{
            marginTop: 14,
            paddingTop: 12,
            borderTop: '1px solid rgba(17,17,21,0.08)',
            fontFamily: 'var(--font-text)',
            fontSize: 11.5,
            fontStyle: 'italic',
            color: 'rgba(17,17,21,0.55)',
            lineHeight: 1.5
          }}>The AI agent adapts each follow-up based on the candidate's answer. Same builder; per-role rubric. No engineering ticket.</div>
        </div>
      </div>
    </div>
  );
}

// Sample TalkScore Interview Report card — mocked candidate result.
// Click dimensions to see per-dimension reasoning.
function SampleInterviewReport() {
  const dimensions = [
    { id: 'fluency',       label: 'Fluency',          score: 82, comment: 'Speech rate steady at 145 wpm. Minimal hesitations. Comfortable with extended responses.' },
    { id: 'pronunciation', label: 'Pronunciation',    score: 74, comment: 'Mild Filipino accent (PH-EN). Phoneme distribution within target band; intelligibility high.' },
    { id: 'grammar',       label: 'Grammar',          score: 86, comment: 'Tense agreement consistent. Two minor article-omission errors. Complex constructions handled well.' },
    { id: 'vocabulary',    label: 'Vocabulary',       score: 80, comment: 'Range adequate for CSR role. Customer-service idioms used naturally. Some role-specific gaps.' },
    { id: 'comprehension', label: 'Comprehension',    score: 88, comment: 'Answered the question asked in 4 of 4 cases. Probed appropriately on ambiguous questions.' },
    { id: 'soft-skills',   label: 'Soft skills (CSR)', score: 79, comment: 'Empathy: strong (B+). Problem-solving: clear structured thinking. Composure under pressure: held tone in escalation scenario.' },
  ];
  const [active, setActive] = React.useState('fluency');
  const cur = dimensions.find(d => d.id === active);
  const overallCEFR = 'B2 (high)';

  return (
    <div style={{
      background: 'var(--tp-white, white)',
      border: '1px solid rgba(17,17,21,0.14)',
      borderRadius: 6,
      overflow: 'hidden'
    }}>
      {/* Header bar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 22px',
        borderBottom: '1px solid rgba(17,17,21,0.10)',
        background: 'rgba(17,17,21,0.025)'
      }}>
        <div>
          <div style={{
            fontFamily: 'var(--font-grotesk)',
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'rgba(17,17,21,0.55)'
          }}>TalkScore Hub · candidate report (sample)</div>
          <div style={{
            fontFamily: 'var(--font-text)',
            fontSize: 17,
            fontWeight: 600,
            color: 'var(--tp-ink)',
            marginTop: 2
          }}>Maria Santos · Voice CSR · Manila</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{
            fontFamily: 'var(--font-grotesk)',
            fontSize: 10,
            letterSpacing: '0.10em',
            color: 'rgba(17,17,21,0.55)',
            textTransform: 'uppercase'
          }}>Overall CEFR</div>
          <div style={{
            fontFamily: 'var(--font-text)',
            fontSize: 22,
            fontWeight: 600,
            color: 'var(--accent-solid, var(--tp-blue))',
            letterSpacing: '-0.01em',
            marginTop: 2
          }}>{overallCEFR}</div>
        </div>
      </div>

      {/* Dimensions grid + detail */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr' }}>
        {/* LEFT: dimensions with bars */}
        <div style={{ padding: '20px 22px', borderRight: '1px solid rgba(17,17,21,0.10)' }}>
          <div style={{
            fontFamily: 'var(--font-grotesk)',
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'rgba(17,17,21,0.55)',
            marginBottom: 12
          }}>Dimension breakdown · click to inspect</div>
          <ul style={{
            margin: 0, padding: 0, listStyle: 'none',
            display: 'flex', flexDirection: 'column', gap: 10
          }}>
            {dimensions.map(d => {
              const isActive = d.id === active;
              return (
                <li key={d.id} onClick={() => setActive(d.id)} style={{
                  cursor: 'pointer',
                  background: isActive ? 'rgba(187,202,240,0.25)' : 'transparent',
                  padding: '6px 8px',
                  borderRadius: 3,
                  border: '1px solid ' + (isActive ? 'rgba(187,202,240,0.6)' : 'transparent'),
                  transition: 'all 120ms'
                }}>
                  <div style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
                    marginBottom: 4
                  }}>
                    <span style={{
                      fontFamily: 'var(--font-text)',
                      fontSize: 13,
                      fontWeight: isActive ? 600 : 500,
                      color: 'var(--tp-ink)'
                    }}>{d.label}</span>
                    <span style={{
                      fontFamily: 'var(--font-grotesk)',
                      fontSize: 12,
                      fontWeight: 600,
                      color: 'var(--tp-ink)'
                    }}>{d.score}</span>
                  </div>
                  <div style={{
                    height: 6, background: 'rgba(17,17,21,0.10)', borderRadius: 1, overflow: 'hidden'
                  }}>
                    <div style={{
                      height: '100%',
                      width: `${d.score}%`,
                      background: isActive ? 'var(--accent-solid, var(--tp-blue))' : 'var(--tp-ink)',
                      transition: 'background 120ms'
                    }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* RIGHT: detail of clicked dimension + recommendation */}
        <div style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column' }}>
          <div style={{
            fontFamily: 'var(--font-grotesk)',
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'rgba(17,17,21,0.55)',
            marginBottom: 8
          }}>{cur.label} · model reasoning</div>
          <p style={{
            fontFamily: 'var(--font-text)',
            fontSize: 13.5,
            lineHeight: 1.6,
            color: 'var(--tp-ink)',
            margin: 0
          }}>{cur.comment}</p>

          <div style={{ flex: 1 }}></div>

          <div style={{
            marginTop: 22,
            paddingTop: 16,
            borderTop: '1px solid rgba(17,17,21,0.10)'
          }}>
            <div style={{
              fontFamily: 'var(--font-grotesk)',
              fontSize: 10.5,
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'rgba(17,17,21,0.55)',
              marginBottom: 6
            }}>Recommendation</div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10
            }}>
              <span style={{
                fontFamily: 'var(--font-grotesk)',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.10em',
                background: 'var(--tp-ink)',
                color: 'var(--tp-beige, white)',
                padding: '4px 10px',
                borderRadius: 2
              }}>PROCEED</span>
              <span style={{
                fontFamily: 'var(--font-text)',
                fontSize: 13,
                color: 'rgba(17,17,21,0.78)',
                lineHeight: 1.5
              }}>Strong fit for Voice CSR. Above threshold on 6 of 6 dimensions.</span>
            </div>
            <div style={{
              fontFamily: 'var(--font-text)',
              fontSize: 12,
              fontStyle: 'italic',
              color: 'rgba(17,17,21,0.55)',
              marginTop: 10,
              lineHeight: 1.5
            }}>Audio + transcript available in the Hub. AI does not make the final hiring decision — recommendations are advisory.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionTalkScore() {
  return (
    <>
      <div className="dr-twocol">
        <div className="left">
          <p className="claim">A 5–10 minute conversational interview, async, on the candidate's preferred channel — scoring 8 dimensions in real time.</p>
          <p className="lead">Per-role rubrics. Self-serve interview builder. Scores and full transcript appear in the recruiter hub within seconds. No batch processing, no overnight delays. The dimensions opposite are what TalkScore produces by default; the FAQ that follows covers the technical detail behind each — calibration, accent handling, proctoring, and how the rubric is configured per role.</p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
            <a className="dr-btn accent" href="https://talkscore.live/" target="_blank" rel="noopener">Try the Interview Builder →</a>
            <a className="dr-btn accent" href="https://talkscore-hub.talkpush.com/" target="_blank" rel="noopener">Try the Recruiter Dashboard →</a>
          </div>
        </div>
        <div className="right">
          <DimensionsTable />
        </div>
      </div>

      {/* Builder mockup */}
      <div style={{ marginTop: 56 }}>
        <h3 style={{
          fontFamily: 'var(--font-text)',
          fontWeight: 600,
          fontSize: 22,
          letterSpacing: '-0.01em',
          margin: '0 0 6px'
        }}>The AI Interview Builder — what it actually looks like</h3>
        <p style={{
          fontFamily: 'var(--font-text)',
          fontSize: 14,
          color: 'rgba(17,17,21,0.6)',
          margin: '0 0 20px',
          maxWidth: 720
        }}>Click between role families to see how the generated interview changes. Live version at <a href="https://talkscore.live" target="_blank" rel="noreferrer" style={{ color: 'var(--tp-ink)', borderBottom: '1px solid rgba(17,17,21,0.4)', textDecoration: 'none' }}>talkscore.live</a> — same builder, your account managers configure the rubrics, no engineering ticket.</p>
        <InterviewBuilderMockup />
      </div>

      {/* Sample report */}
      <div style={{ marginTop: 48 }}>
        <h3 style={{
          fontFamily: 'var(--font-text)',
          fontWeight: 600,
          fontSize: 22,
          letterSpacing: '-0.01em',
          margin: '0 0 6px'
        }}>What the recruiter sees back — sample candidate report</h3>
        <p style={{
          fontFamily: 'var(--font-text)',
          fontSize: 14,
          color: 'rgba(17,17,21,0.6)',
          margin: '0 0 20px',
          maxWidth: 720
        }}>Mocked candidate. Click any dimension on the left to see the model's reasoning. The real Hub adds audio playback with timestamps, full transcript, and score-distribution monitoring across cohorts.</p>
        <SampleInterviewReport />
      </div>

      {/* The FAQ — common technical questions */}
      <div style={{ marginTop: 56 }}>
        <h3 style={{
          fontFamily: 'var(--font-text)',
          fontWeight: 600,
          fontSize: 22,
          letterSpacing: '-0.01em',
          margin: '0 0 6px'
        }}>Five questions that come up on every assessment evaluation</h3>
        <p style={{
          fontFamily: 'var(--font-text)',
          fontSize: 14,
          color: 'rgba(17,17,21,0.6)',
          margin: '0 0 24px',
          maxWidth: 720
        }}>Accent handling, CEFR accuracy, vague-answer probing, proctoring, and written-language assessment — the technical detail buyers need before committing to an AI assessment vendor.</p>

        <details className="dr-expander">
          <summary>
            1. How does TalkScore handle accents and regional pronunciation?
            <span className="summary-meta">Phonetic-based · weighting is configurable</span>
            <span className="icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </span>
          </summary>
          <div className="body">
            <p style={{ margin: '0 0 12px' }}>Our voice scoring model uses phonetic analysis — pronunciation and fluency are scored against reference phoneme distributions. A candidate with a strong regional accent (Indian, Filipino, Guatemalan, Egyptian) will, by design, score lower on those two specific dimensions.</p>
            <p style={{ margin: '0 0 12px' }}>That's the technical reality. The configuration answer is: <strong>de-weight pronunciation in roles where it doesn't predict job success.</strong> For 247.ai's banking chat agents in India, where the candidate will be on chat (not voice) and regional accent is irrelevant, we'd recommend a comprehension- and grammar-weighted rubric with pronunciation contributing under 15% of the overall score. For voice roles where customer experience depends on intelligibility — banking voice, US-account telco — pronunciation stays material but we calibrate the threshold against your hiring outcomes, not a generic benchmark.</p>
            <p style={{ margin: 0, fontSize: 13.5, color: 'rgba(17,17,21,0.7)' }}>The Foundever India 2023 lesson is that defaults matter. Out of the box, TalkScore is pronunciation-heavy. For accent-rich markets, we change that during onboarding. Not a roadmap item — a configuration step.</p>
          </div>
        </details>

        <details className="dr-expander">
          <summary>
            2. What's the accuracy of CEFR evaluation?
            <span className="summary-meta">92% pass/fail agreement with Versant · 70% manual-audit appropriate</span>
            <span className="icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </span>
          </summary>
          <div className="body">
            <p style={{ margin: '0 0 12px' }}>Three lines of evidence:</p>
            <ol style={{ paddingLeft: 18, margin: '0 0 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <li><strong>Versant correlation studies (Philippines, 2024).</strong> 92% pass/fail agreement on hire/no-hire decisions (n=105). 94% probability that a TalkScore pass also achieved B1+ on Versant. 0.434 raw correlation coefficient on the n=80 study; above 0.6 with three audio-quality outliers removed.</li>
              <li><strong>Manual audit of CEFR assignments.</strong> 70% of TalkScore CEFR scores rated "appropriate" by human review. Of the remaining 30%, only one was a false positive (passed when should have failed). The rest were candidates who underperformed relative to their actual ability — they didn't follow instructions — meaning the model was doing its job correctly.</li>
              <li><strong>Iteration discipline.</strong> Every prompt revision is re-tested. Round 2 of the 2024 study moved correlation from 0.25 to 0.35; ongoing improvements ship continuously.</li>
            </ol>
            <p style={{ margin: 0, fontSize: 13.5, color: 'rgba(17,17,21,0.7)', fontStyle: 'italic' }}>Honest caveat: the existing studies were on Philippines candidates, not 247.ai's. As part of the pilot we'll run a third correlation study against your current Harver scores on 50–100 dual-tested candidates. Same methodology we propose for every new customer.</p>
          </div>
        </details>

        <details className="dr-expander">
          <summary>
            3. How does the bot handle vague or incorrect candidate responses?
            <span className="summary-meta">Persona-configurable · probing depth adjustable</span>
            <span className="icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </span>
          </summary>
          <div className="body">
            <p style={{ margin: '0 0 12px' }}>The default agent persona is friendly — it probes once or twice when answers are vague, then moves on. That's a configuration choice, not a fixed behaviour. The persona on the AI Interview Builder ranges from "friendly, single follow-up" to "strict, follow-up until the answer is concrete or the candidate visibly fails to answer."</p>
            <p style={{ margin: '0 0 12px' }}>For 247.ai's competency-based assessment use cases — where the question genuinely needs a substantive answer — the recommended configuration is strict mode with a follow-up cap of 3 probes per question. After three vague answers on a single question, the candidate is flagged and the dimension is scored low. The recruiter sees both the score and the flag, with audio and transcript available for review.</p>
            <p style={{ margin: 0, fontSize: 13.5, color: 'rgba(17,17,21,0.7)' }}>Same builder, different setting. Configurable per role, not per candidate.</p>
          </div>
        </details>

        <details className="dr-expander">
          <summary>
            4. What proctoring and anti-cheating measures are built in?
            <span className="summary-meta">Video · voice ID · multi-face · reading detection · 40% cheating drop</span>
            <span className="icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </span>
          </summary>
          <div className="body">
            <p style={{ margin: '0 0 12px' }}>Three layers, configurable per role:</p>
            <ul style={{ paddingLeft: 18, margin: '0 0 14px', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <li><strong>Identity verification</strong> — ID submission at the start of the session, with optional document validation. Available next month: live ID-in-front-of-camera check.</li>
              <li><strong>Behavioural during the interview</strong> — multi-face detection (someone else in frame), off-screen-glance detection, voice-mismatch detection (different person speaking than registered). Standardized instructions delivered identically to every candidate, removing desk-admin variance entirely.</li>
              <li><strong>Reading detection</strong> — speech-rate and prosody indicators flag candidates likely to be reading from a script. Surfaced as a flag on the recruiter side, not a hard reject.</li>
            </ul>
            <p style={{ margin: '0 0 12px' }}>One quantified result worth flagging: the conversational AI interface produces a <strong>40% drop in cheating-attempt rate</strong> compared to traditional Q&amp;A formats where the candidate sees the question on screen. The voice-only format makes ChatGPT-style real-time cheating much harder.</p>
            <p style={{ margin: 0, fontSize: 13.5, color: 'rgba(17,17,21,0.7)', fontStyle: 'italic' }}>Honest limit: in a fully remote setting, side-channel cheating (a second device feeding answers) is always possible. The only absolute defence is on-site assessment in a controlled room. We can significantly reduce risk; we can't eliminate it.</p>
          </div>
        </details>

        <details className="dr-expander">
          <summary>
            And one related — written language proficiency for chat candidates
            <span className="summary-meta">Why we don't do typing tests · third-party integration</span>
            <span className="icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </span>
          </summary>
          <div className="body">
            <p style={{ margin: '0 0 12px' }}>We don't run typing tests natively. The reason is structural, not technical: most candidates apply on phones in uncontrolled environments. A typing test in that setting measures device and bandwidth more than it measures the candidate. We'd rather not give 247.ai a metric that can't be trusted.</p>
            <p style={{ margin: '0 0 12px' }}>For reasoning, comprehension, and storytelling — the things that actually predict chat-agent performance — we believe open-ended voice or chat conversation gives a better assessment than a forced essay. The dynamic AI interview is the right modality for that.</p>
            <p style={{ margin: 0, fontSize: 13.5, color: 'rgba(17,17,21,0.7)' }}>If 247.ai wants typing-test data specifically, we can integrate a third-party tool (Harver does it well; several free alternatives exist) and surface the results inside the candidate record.</p>
          </div>
        </details>
      </div>

      {/* Configurability example block */}
      <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
        <div className="dr-stat">
          <div className="label">Career fair, India · single QR code</div>
          <div className="big"><AnimatedNumber to={800} /></div>
          <div className="caption">candidates screened in <strong>one day</strong>. 250 shortlisted instantly — about 31% moved into next-stage interviews on day one. The volume profile that matters for 247.ai's seasonal hiring peaks.</div>
        </div>
        <div className="dr-stat">
          <div className="label">Configurability for 247.ai's role mix</div>
          <ul style={{
            margin: '10px 0 0', padding: 0, listStyle: 'none',
            fontFamily: 'var(--font-text)', fontSize: 13.5, lineHeight: 1.5,
            display: 'flex', flexDirection: 'column', gap: 8
          }}>
            <li style={{ display: 'grid', gridTemplateColumns: '14px 1fr', gap: 8 }}>
              <span aria-hidden="true" style={{ color: 'rgba(17,17,21,0.4)' }}>—</span>
              <span><strong>Voice CSR</strong> — pronunciation 25%, fluency 25%, comprehension 20%, soft skills 30%.</span>
            </li>
            <li style={{ display: 'grid', gridTemplateColumns: '14px 1fr', gap: 8 }}>
              <span aria-hidden="true" style={{ color: 'rgba(17,17,21,0.4)' }}>—</span>
              <span><strong>Chat CSR</strong> — pronunciation 10%, grammar 25%, vocabulary 20%, comprehension 25%, soft skills 20%.</span>
            </li>
            <li style={{ display: 'grid', gridTemplateColumns: '14px 1fr', gap: 8 }}>
              <span aria-hidden="true" style={{ color: 'rgba(17,17,21,0.4)' }}>—</span>
              <span><strong>Banking</strong> — add "accuracy under pressure" and "compliance language" as configured soft skills.</span>
            </li>
            <li style={{ display: 'grid', gridTemplateColumns: '14px 1fr', gap: 8 }}>
              <span aria-hidden="true" style={{ color: 'rgba(17,17,21,0.4)' }}>—</span>
              <span><strong>Healthcare</strong> — add "empathy" and "active listening" weighting.</span>
            </li>
          </ul>
          <div className="caption" style={{ marginTop: 12 }}>Self-serve in the AI Interview Builder. Your account managers configure these. No engineering, no ticket.</div>
        </div>
      </div>

      {/* Closing — section summary */}
      <div className="dr-info-card" style={{ marginTop: 48 }}>
        <div className="dr-info-card-head">
          <span className="ey">How to validate this for 247.ai</span>
          <h4>The FAQ above + live self-serve access + a 247.ai-specific calibration plan during the pilot.</h4>
        </div>
        <div className="dr-info-card-body">
          <div className="row">
            <span className="k">Start with</span>
            <span className="v">The five FAQ expanders above. They cover the calibration, accent, proctoring, and probing questions every assessment buyer asks before commit.</span>
          </div>
          <div className="row">
            <span className="k">Try yourself</span>
            <span className="v">talkscore.live (build an interview in 5 minutes for one of 247.ai's role types) and talkscore-hub.talkpush.com (the recruiter dashboard with score distributions and outlier flagging).</span>
          </div>
          <div className="row">
            <span className="k">From us, in the pilot</span>
            <span className="v">A 247.ai-specific calibration study: 50–100 dual-tested candidates against existing Harver scores, audited recommendations on per-role rubric weighting (especially for accent-heavy markets), prompt adjustments documented and shared.</span>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── 06, 07, 08 — FULL ────────────────────────────────────────────────────

// Small visual: candidate funnel collapsing into one platform.
function FunnelCollapseDiagram() {
  const channels = [
    'Jobstreet', 'LinkedIn', 'Naukri', 'Facebook',
    'Instagram', 'TikTok', 'Indeed', 'Referrals', 'Career fairs'
  ];
  return (
    <div style={{
      padding: '20px 4px 4px',
    }}>
      {/* Channel chips on top */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 6,
        justifyContent: 'center',
        marginBottom: 18
      }}>
        {channels.map(c => (
          <span key={c} style={{
            fontFamily: 'var(--font-grotesk)',
            fontSize: 11,
            color: 'rgba(17,17,21,0.65)',
            padding: '3px 9px',
            background: 'rgba(17,17,21,0.04)',
            border: '1px solid rgba(17,17,21,0.10)',
            borderRadius: 2
          }}>{c}</span>
        ))}
      </div>

      {/* Converging lines (visual stand-in) */}
      <div style={{
        height: 36,
        position: 'relative',
        margin: '0 24px'
      }}>
        <svg viewBox="0 0 300 36" preserveAspectRatio="none" style={{
          width: '100%', height: '100%', display: 'block'
        }}>
          <line x1="20"  y1="0" x2="150" y2="36" stroke="rgba(17,17,21,0.20)" strokeWidth="0.75" />
          <line x1="80"  y1="0" x2="150" y2="36" stroke="rgba(17,17,21,0.20)" strokeWidth="0.75" />
          <line x1="150" y1="0" x2="150" y2="36" stroke="rgba(17,17,21,0.20)" strokeWidth="0.75" />
          <line x1="220" y1="0" x2="150" y2="36" stroke="rgba(17,17,21,0.20)" strokeWidth="0.75" />
          <line x1="280" y1="0" x2="150" y2="36" stroke="rgba(17,17,21,0.20)" strokeWidth="0.75" />
        </svg>
      </div>

      {/* Talkpush block */}
      <div style={{
        background: 'var(--tp-ink)',
        color: 'var(--tp-beige)',
        textAlign: 'center',
        padding: '10px 14px',
        fontFamily: 'var(--font-grotesk)',
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: '0.10em',
        borderRadius: 3,
        marginBottom: 14
      }}>TALKPUSH — sourcing · screening · interviewing · scheduling · onboarding</div>

      {/* Down arrow */}
      <div style={{
        textAlign: 'center',
        color: 'rgba(17,17,21,0.40)',
        fontSize: 16,
        marginBottom: 14
      }}>↓</div>

      {/* Springboard + HRIS row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 10
      }}>
        <div style={{
          background: 'var(--tp-white)',
          border: '1px solid rgba(17,17,21,0.30)',
          borderRadius: 3,
          padding: '8px 12px',
          textAlign: 'center',
          fontFamily: 'var(--font-text)',
          fontSize: 12,
          fontWeight: 500
        }}>Springboard (ATS)</div>
        <div style={{
          background: 'var(--tp-white)',
          border: '1px solid rgba(17,17,21,0.30)',
          borderRadius: 3,
          padding: '8px 12px',
          textAlign: 'center',
          fontFamily: 'var(--font-text)',
          fontSize: 12,
          fontWeight: 500
        }}>HRIS (Workday or equivalent)</div>
      </div>

      <div style={{
        fontFamily: 'var(--font-text)',
        fontSize: 12,
        color: 'rgba(17,17,21,0.62)',
        marginTop: 14,
        textAlign: 'center',
        lineHeight: 1.5
      }}>One inbox, one rubric, one platform — across PH, India, Guatemala, LATAM.</div>
    </div>
  );
}

function SectionPlatform() {
  return (
    <>
      <div className="dr-twocol">
        <div className="left">
          <p className="claim">Application to offer in 24 hours. The full three-aspect ask, end to end, on one platform — sourcing through document collection.</p>
          <p className="lead">More than 35% of a typical 247.ai recruiter's day goes to scheduling, calling, and pre-screening manually. That's the slice we automate first. Springboard stays as the system of record. Talkpush sits in front of it as the candidate-side platform — voice, chat, AI interview, scheduling, contract chase, document handoff.</p>
        </div>
        <div className="right">
          <FunnelCollapseDiagram />
        </div>
      </div>

      {/* Funnel table */}
      <div style={{ marginTop: 56 }}>
        <h3 style={{ fontFamily: 'var(--font-text)', fontWeight: 600, fontSize: 22, letterSpacing: '-0.01em', margin: '0 0 16px' }}>The funnel — what's manual today vs. what we automate</h3>
        <table className="dr-table">
          <thead><tr><th>Stage</th><th>Today (247.ai)</th><th>With Talkpush</th></tr></thead>
          <tbody>
            <tr><td><strong>Sourcing</strong></td><td>Manual collection across 8+ channels</td><td>Auto-ingest from Jobstreet, LinkedIn, Naukri, Facebook, Instagram, TikTok, referrals, career fairs — into one CRM</td></tr>
            <tr><td><strong>Pre-screening</strong></td><td>Recruiter call or simple form</td><td>AI conversational pre-screening on candidate's preferred channel — WhatsApp, Messenger, SMS</td></tr>
            <tr><td><strong>Knockout / qualifications</strong></td><td>Recruiter review</td><td>Automated against rules you define · 30 seconds, not 10 minutes</td></tr>
            <tr><td><strong>Resume parsing</strong></td><td>Manual review</td><td>Auto-parsed, structured, surfaced against role requirements</td></tr>
            <tr><td><strong>Language + soft skill</strong></td><td>Harver (current) · sometimes recruiter call</td><td>Harver continues + TalkScore AI interview adds the open-ended dimensions Harver doesn't cover (see §05)</td></tr>
            <tr><td><strong>Scheduling</strong></td><td>Manual back-and-forth</td><td>Auto-scheduled, calendar integration; SMS/WhatsApp/email reminders</td></tr>
            <tr><td><strong>Hiring manager interview</strong></td><td>Manual</td><td>Stays human — but with AI-prepared briefing notes per candidate</td></tr>
            <tr><td><strong>Offer + document collection</strong></td><td>Email/portal back-and-forth</td><td>WhatsApp-native contract chase, document submission, e-signature, completion tracking</td></tr>
            <tr><td><strong>Hand-off to Springboard</strong></td><td>Manual data entry or partial sync</td><td>Direct sync, or via the agentic-MCP architecture in §04</td></tr>
            <tr><td><strong>Onboarding format conversion</strong></td><td>Manual reformatting per region</td><td>AI-assisted document conversion to Springboard's expected schema · the third aspect of the operating ask</td></tr>
          </tbody>
        </table>
      </div>

      {/* Module suite */}
      <div style={{ marginTop: 64, paddingTop: 48, borderTop: '1px solid rgba(17,17,21,0.12)' }}>
        <h3 style={{ fontFamily: 'var(--font-text)', fontWeight: 600, fontSize: 22, letterSpacing: '-0.01em', margin: '0 0 6px' }}>Module suite — what's running across the funnel</h3>
        <p style={{ margin: '0 0 24px', color: 'rgba(17,17,21,0.65)', fontSize: 14 }}>Every product is available today. A 247.ai pilot starts focused; the rest activates as the rollout matures.</p>

        {[
          { stage: 'REQUEST', items: [
            { name: 'Requisitions Management', claim: 'Hiring managers submit requisitions; approved requisitions auto-spin a campaign. Replaces the spreadsheet handoff for headcount demand.', try: 'requisitions.talkpush.com' },
          ]},
          { stage: 'SOURCE', items: [
            { name: 'Agency Portal', claim: 'Structured submission portal for staffing-agency partners. Significant for India agency-channel hiring (35–40% of supply).', try: 'agencyportal.talkpush.com' },
            { name: 'Employee Referral Management', claim: 'Gamified, WhatsApp-native referral program. Consolidates the ad-hoc referral channel into a measurable funnel.', try: 'employeereferral.talkpush.com' },
          ]},
          { stage: 'EVALUATE', items: [
            { name: 'TalkScore Interview Builder', claim: 'Self-serve. Build a real AI interview in under 5 minutes — role, soft skills, persona. Configurable per voice CSR / chat CSR / banking / healthcare / telco rubric.', try: 'talkscore.live' },
            { name: 'TalkScore Hub', claim: 'Per-candidate breakdowns, score distributions, calibration audits, accuracy monitoring across cohorts and time.', try: 'talkscore-hub.talkpush.com' },
            { name: 'Voice Interaction Auditor', claim: 'External-vendor-grade audit layer over AI interviews and voice agents. Not a "trust us" black box.', try: 'aievalsdashboard.talkpush.com' },
          ]},
          { stage: 'HIRE', items: [
            { name: 'Forms', claim: 'Smart candidate-data forms with conditional logic and auto-dedupe across channels.', try: 'forms.talkpush.com' },
            { name: 'Interview Pass', claim: 'QR-code check-in for walk-in interviews. Replaces paper sign-in sheets — relevant for high-volume India career-fair hiring.', try: 'interviewpass.talkpush.com' },
            { name: 'Contract Hub', claim: 'E-signature for offers inside WhatsApp and SMS. Closes the gap between offer extended and accepted — especially in LATAM where WhatsApp is the candidate channel.', try: 'contract-hub.talkpush.com' },
            { name: 'Onboarding', claim: 'AI document collection. Extract + validate + convert to Springboard\'s schema. The third aspect of the operating ask, executed automatically.', try: 'products.talkpush.com/onboarding' },
            { name: 'Predictive Hiring', claim: 'Internal name "TalentIQ". Scores incoming candidates Green/Yellow/Red on retention. Up to 25% reduction in early attrition for customers with enough data flow.', try: 'predictivehiring.live' },
          ]},
          { stage: 'OPERATE', items: [
            { name: 'CRM', claim: 'The core platform. Messaging-first candidate management across WhatsApp, Messenger, SMS, email, voice — single timeline per candidate.', try: 'talkpush.com' },
            { name: 'Mobile App', claim: 'PWA — full pipeline accessible without an app store download. For account managers not always at a desk.', try: 'mobile.talkpush.com' },
            { name: 'Hypercare Dashboard', claim: 'Live operational surface during pilot launch windows. Replaces email-chain status updates during the riskiest weeks.', try: 'hypercare.talkpush.com' },
            { name: 'MCP', claim: 'Model Context Protocol — Springboard\'s AI agent operates Talkpush conversationally. 32 tools available. The architectural answer to your 2022 integration objection (see §04).', try: 'mcp.talkpush.com' },
          ]},
        ].map(cat => (
          <div className="dr-module-cat" key={cat.stage}>
            <div className="cat-head">
              <span className="cat-stage">{cat.stage}</span>
              <span className="cat-title">{
                {REQUEST: 'Headcount demand → live campaign',
                 SOURCE: 'Channel sprawl → one funnel',
                 EVALUATE: 'AI assessment + audit',
                 HIRE: 'Offer → onboarded',
                 OPERATE: 'Day-to-day recruiter platform'}[cat.stage]
              }</span>
            </div>
            <div className="dr-module-grid">
              {cat.items.map(it => (
                <div className="dr-module" key={it.name}>
                  <div className="head">
                    <div>
                      <h4>{it.name}</h4>
                    </div>
                  </div>
                  <p className="claim">{it.claim}</p>
                  <div className="actions">
                    <a className="dr-btn tiny" href={`https://${it.try}`} target="_blank" rel="noreferrer">Try it ↗</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Self-serve band */}
        <div className="dr-selfserve">
          <div className="item">
            <h5>talkscore.live</h5>
            <p>Build a working AI interview in under 5 minutes. Pick the role family, choose 2–6 soft skills, define the persona. The builder generates everything.</p>
            <a href="https://talkscore.live" target="_blank" rel="noreferrer">Open the builder ↗</a>
          </div>
          <div className="item">
            <h5>talkscore-hub.talkpush.com</h5>
            <p>The TalkScore Hub — per-candidate breakdowns, score distributions, anomaly detection. The recruiter dashboard your team would use day-to-day, with a built-in audit surface for the technical evaluation track.</p>
            <a href="https://talkscore-hub.talkpush.com" target="_blank" rel="noreferrer">Open the hub ↗</a>
          </div>
          <div className="item">
            <h5>products.talkpush.com</h5>
            <p>The full live product catalogue. 24/7 product demos. Use this to brief your India and Guatemala stakeholders before the next round of meetings.</p>
            <a href="https://products.talkpush.com" target="_blank" rel="noreferrer">Open the catalogue ↗</a>
          </div>
        </div>
      </div>
    </>
  );
}

function SectionRoles() {
  const roles = [
    {
      fam: 'Voice CSR (largest share)',
      screen: 'Open conversational ability, customer focus, integrity, attendance, policy adherence, retention.',
      weight: 'Pronunciation 25% · Fluency 25% · Comprehension 20% · Configured soft skills 30% (customer focus, integrity, situational judgement).'
    },
    {
      fam: 'Chat CSR',
      screen: 'Written reasoning, comprehension, multi-context handling, tone, empathy without voice cues.',
      weight: 'Pronunciation 10% · Grammar 25% · Vocabulary 20% · Comprehension 25% · Configured soft skills 20%.'
    },
    {
      fam: 'Banking vertical',
      screen: 'Accuracy under pressure, regulatory comprehension, careful language, compliance vocabulary.',
      weight: 'Standard CSR rubric + configured "accuracy under pressure" + "compliance language" soft skills with elevated weight.'
    },
    {
      fam: 'Healthcare vertical',
      screen: 'Empathy, active listening, careful pacing, clinical-context comprehension, calm under emotional load.',
      weight: 'Comprehension 25% · Active listening 20% · Configured "empathy" weighted heavily · pronunciation de-emphasised in favour of clarity.'
    },
    {
      fam: 'Telco vertical',
      screen: 'Technical-product comprehension, troubleshooting flow, escalation discipline.',
      weight: 'Standard CSR rubric + configured "troubleshooting" and "technical comms" soft skills. Per-account variation.'
    },
    {
      fam: 'Specialised non-CSR (smaller share)',
      screen: 'Functional/role-specific skills (e.g. data ops, content moderation, sales) plus baseline language.',
      weight: 'Lighter on pronunciation; balanced on grammar/vocab/comprehension; heavy on the role-specific soft skill rubric you configure.'
    },
  ];
  return (
    <>
      <div className="dr-twocol">
        <div className="left">
          <p className="claim">247.ai's role mix runs across voice, chat, and three sector verticals. The platform configures around it — different rubrics, different probing depth, different proctoring.</p>
          <p className="lead">Voice CSR is 247.ai's largest share. Banking, healthcare, and telco each have account-specific success criteria. Chat is growing across all of them. The AI Interview Builder makes per-role rubric configuration self-serve — 247.ai's account managers configure these in minutes, not engineering tickets.</p>
        </div>
        <div className="right">
          <table className="dr-table">
            <thead><tr><th>Role family</th><th>What you screen for</th><th>How TalkScore weights it</th></tr></thead>
            <tbody>
              {roles.map(r => (
                <tr key={r.fam}>
                  <td><strong>{r.fam}</strong></td>
                  <td>{r.screen}</td>
                  <td>{r.weight}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dynamic routing callout */}
      <div style={{
        marginTop: 56,
        background: 'var(--tp-white)',
        border: '1px solid rgba(17,17,21,0.18)',
        borderRadius: 4,
        padding: '24px 28px',
        display: 'grid',
        gridTemplateColumns: '1.2fr 1fr',
        gap: 28
      }} className="dr-routing-callout">
        <div>
          <div style={{
            fontFamily: 'var(--font-grotesk)',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'rgba(17,17,21,0.55)',
            marginBottom: 10
          }}>The dynamic-routing pattern</div>
          <div style={{
            fontFamily: 'var(--font-text)',
            fontSize: 16,
            fontWeight: 500,
            lineHeight: 1.5,
            color: 'var(--tp-ink)',
            marginBottom: 12
          }}>One dynamic AI agent. Routes candidates to the right pathway based on early answers.</div>
          <p style={{
            fontSize: 14,
            lineHeight: 1.6,
            color: 'rgba(17,17,21,0.78)',
            margin: 0
          }}>Single intake interview asks for role preference and reads early signal — accent, pace, vocabulary, prior experience. Routes to the right deeper rubric. Voice CSR candidates get conversational scenario probing; chat candidates get reasoning-heavy written prompts; banking candidates get a compliance scenario. The recruiter sees one consolidated record.</p>
        </div>
        <div style={{
          background: 'rgba(17,17,21,0.025)',
          border: '1px solid rgba(17,17,21,0.10)',
          borderRadius: 3,
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          fontFamily: 'var(--font-text)',
          fontSize: 13,
          lineHeight: 1.5,
          color: 'rgba(17,17,21,0.78)'
        }}>
          <div style={{
            fontFamily: 'var(--font-grotesk)',
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'rgba(17,17,21,0.55)',
            marginBottom: 4
          }}>Sample routing flow</div>
          <div>1. Intake — role preference, region, experience.</div>
          <div>2. CEFR + persona signal from first 90s of speech.</div>
          <div>3. Branch — voice / chat / banking / healthcare / telco.</div>
          <div>4. Per-branch competency probes with adjustable depth.</div>
          <div>5. Single record handed back to Springboard.</div>
        </div>
      </div>

      {/* How to configure — short */}
      <div style={{ marginTop: 48, maxWidth: 920 }}>
        <h3 style={{
          fontFamily: 'var(--font-text)', fontWeight: 700, fontSize: 22,
          letterSpacing: '-0.01em', margin: '0 0 14px', color: 'var(--tp-ink)'
        }}>
          How <mark style={{ background: 'var(--accent-solid, var(--tp-blue))', padding: '0 6px', color: 'var(--tp-ink)' }}>rubric configuration</mark> works
        </h3>
        <p style={{
          fontFamily: 'var(--font-text)', fontSize: 15.5, lineHeight: 1.6,
          color: 'rgba(17,17,21,0.78)', margin: 0
        }}>
          Self-serve in the AI Interview Builder. Account managers configure rubrics — choose questions, weight dimensions, set pass thresholds, set the persona's probing depth. No engineering tickets, no Talkpush bottleneck. Talkpush's CSM team supports the initial build for each role family during onboarding, then your team owns it.
        </p>
      </div>
    </>
  );
}

function SectionWhatsApp() {
  const journey = [
    { stage: 'Apply',     channel: 'WhatsApp message',    note: 'No web form, no app download. Candidate replies to a job ad with one tap.' },
    { stage: 'Screen',    channel: 'WhatsApp chat',       note: 'Conversational pre-screening. Knockouts on distance, shift fit, salary alignment happen instantly.' },
    { stage: 'Interview', channel: 'WhatsApp voice/AI',   note: 'AI voice agent on a real WhatsApp call. Spanish-then-English handoff for LATAM bilinguals.' },
    { stage: 'Schedule',  channel: 'WhatsApp message',    note: 'Calendar booking, in-chat reminders, reschedule without leaving the conversation.' },
    { stage: 'Contract',  channel: 'WhatsApp + e-sig',    note: 'Offer letter inside WhatsApp. E-signature in the same thread. No portal redirect, no email chase.' },
    { stage: 'Documents', channel: 'WhatsApp upload',     note: 'IDs, signed forms, supporting documents — submitted as photos. AI validates and reformats.' },
    { stage: 'Onboard',   channel: 'WhatsApp + agent',    note: 'AI agent walks candidate through onboarding steps · Day 1 readiness checked in-chat.' },
  ];

  return (
    <>
      <div className="dr-twocol">
        <div className="left">
          <p className="claim">In Guatemala, Mexico, and across most of LATAM, WhatsApp isn't a channel. It's the only channel candidates use. We do every step on it.</p>
          <p className="lead">Voice calls, video, contract signing, AI voice interviews, document submission, onboarding — all inside WhatsApp. No separate app, no portal, no email. The candidates who'd otherwise drop off at the careers-page redirect stay engaged because the entire experience lives where they already are. Same architecture works for Filipino candidates on Messenger and Indian candidates on WhatsApp at India's typical 535M-user scale.</p>
        </div>
        <div className="right">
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
            }}>The 7-step candidate journey, all on WhatsApp</div>
            <ol style={{
              margin: 0,
              padding: 0,
              listStyle: 'none',
              counterReset: 'wapp',
              display: 'flex',
              flexDirection: 'column',
              gap: 11
            }}>
              {journey.map((j, i) => (
                <li key={i} style={{
                  display: 'grid',
                  gridTemplateColumns: '24px 1fr',
                  gap: 12,
                  paddingBottom: i < journey.length - 1 ? 11 : 0,
                  borderBottom: i < journey.length - 1 ? '1px solid rgba(17,17,21,0.08)' : 'none'
                }}>
                  <span style={{
                    fontFamily: 'var(--font-grotesk)',
                    fontSize: 11,
                    fontWeight: 600,
                    color: 'rgba(17,17,21,0.55)'
                  }}>0{i + 1}</span>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                      <span style={{
                        fontFamily: 'var(--font-text)',
                        fontSize: 13.5,
                        fontWeight: 500,
                        color: 'var(--tp-ink)'
                      }}>{j.stage}</span>
                      <span style={{
                        fontFamily: 'var(--font-grotesk)',
                        fontSize: 10.5,
                        color: 'rgba(17,17,21,0.55)',
                        letterSpacing: '0.04em'
                      }}>{j.channel}</span>
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-text)',
                      fontSize: 12.5,
                      color: 'rgba(17,17,21,0.65)',
                      marginTop: 3,
                      lineHeight: 1.5
                    }}>{j.note}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Three modality breakdown */}
      <div style={{ marginTop: 56 }}>
        <h3 style={{
          fontFamily: 'var(--font-text)',
          fontWeight: 600,
          fontSize: 22,
          letterSpacing: '-0.01em',
          margin: '0 0 6px'
        }}>The four WhatsApp modalities — voice, video, contract, AI calling</h3>
        <p style={{
          fontFamily: 'var(--font-text)',
          fontSize: 14,
          color: 'rgba(17,17,21,0.6)',
          margin: '0 0 24px',
          maxWidth: 720
        }}>From the April 28 demo. Each one is in production at LATAM customers today.</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 14
        }}>
          {[
            {
              title: 'AI voice interview, on a real WhatsApp call',
              note: 'Native-accent voice agent in Spanish (Guatemalan, Mexican, Colombian variants), Portuguese, English, plus Egyptian Arabic and Filipino English. Conducts conversational screening on a normal WhatsApp voice call — same UX the candidate uses to call family. CEFR-level results back in seconds.',
              proof: 'Live: Foundever LATAM, TaskUs Mexico (Spanish), TaskUs Egypt (Arabic).'
            },
            {
              title: 'Spanish-then-English handoff',
              note: 'Candidate starts in Spanish — comfortable, low drop-off. Halfway through, AI agent switches to English: "Now let\'s see how you handle a customer call in English…" Same conversation, same call, language switch. Drops the friction of a separate language test.',
              proof: 'Live: TaskUs Mexico — the Spanish-then-English handoff pattern in production today.'
            },
            {
              title: 'Contract chase via WhatsApp',
              note: 'Offer letter sent as a structured WhatsApp message with a tap-to-sign link. Recruiter sees signed/unsigned status in real time. Reminders sent in-thread. Closes the gap between offer extended and offer accepted — in LATAM markets where email open rates are below 30%.',
              proof: 'Live: CMI, Alorica Guatemala.'
            },
            {
              title: 'Document collection + onboarding format conversion',
              note: 'Candidate sends ID photos, signed forms, supporting docs as WhatsApp uploads. AI extracts the fields, validates against rules, converts to the expected schema for handoff into Springboard or the HRIS. The third aspect of the operating ask, executed entirely through WhatsApp.',
              proof: 'Live: CMI custom "Kit de Ingreso" PDF-merge feature, shipped specifically for them.'
            },
          ].map((m, i) => (
            <div key={i} style={{
              background: 'var(--tp-white)',
              border: '1px solid rgba(17,17,21,0.10)',
              borderRadius: 4,
              padding: '22px 22px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12
            }}>
              <div style={{
                fontFamily: 'var(--font-text)',
                fontSize: 15,
                fontWeight: 500,
                lineHeight: 1.4,
                color: 'var(--tp-ink)'
              }}>{m.title}</div>
              <div style={{
                fontFamily: 'var(--font-text)',
                fontSize: 13.5,
                lineHeight: 1.55,
                color: 'rgba(17,17,21,0.78)'
              }}>{m.note}</div>
              <div style={{
                marginTop: 'auto',
                paddingTop: 12,
                borderTop: '1px solid rgba(17,17,21,0.08)',
                fontFamily: 'var(--font-grotesk)',
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: '0.05em',
                color: 'rgba(17,17,21,0.55)'
              }}>{m.proof}</div>
            </div>
          ))}
        </div>
      </div>

      {/* LATAM customer references */}
      <div style={{ marginTop: 56 }}>
        <h3 style={{
          fontFamily: 'var(--font-text)',
          fontWeight: 600,
          fontSize: 22,
          letterSpacing: '-0.01em',
          margin: '0 0 6px'
        }}>LATAM customer references — same channel, same architecture</h3>
        <p style={{
          fontFamily: 'var(--font-text)',
          fontSize: 14,
          color: 'rgba(17,17,21,0.6)',
          margin: '0 0 24px',
          maxWidth: 720
        }}>Three reference customers we can introduce 247.ai to as part of the pilot scoping — all running WhatsApp-native pipelines at meaningful scale.</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 14
        }}>
          <div className="dr-stat">
            <div className="label">CMI · Guatemala &amp; Central America</div>
            <div className="big">5</div>
            <div className="caption">countries on Talkpush — Guatemala, El Salvador, Honduras, Costa Rica, Dominican Republic. Largest domestic employer in Guatemala. Integrated with AuraQuantic HRIS · custom "Kit de Ingreso" PDF onboarding feature shipped for them.</div>
          </div>
          <div className="dr-stat">
            <div className="label">Foundever · LATAM</div>
            <div className="big">25K</div>
            <div className="caption">hires per year across 7 LATAM countries on the WhatsApp pipeline. The same architecture deploys for 247.ai's Guatemala/Mexico/Colombia operations.</div>
          </div>
          <div className="dr-stat">
            <div className="label">Alorica · Guatemala</div>
            <div className="big">Live</div>
            <div className="caption">Same-country reference. Direct comparator on the ground for any 247.ai Guatemala pilot. We can arrange a peer-to-peer call with their TA leadership as part of the pilot reference checks.</div>
          </div>
        </div>
      </div>

      {/* Closing — points to §10 */}
      <div className="dr-info-card" style={{ marginTop: 48 }}>
        <div className="dr-info-card-head">
          <span className="ey">Where this connects</span>
          <h4>This section is the channel layer. §10 (Geo) is the regional layer. Read them together for the LATAM rollout case.</h4>
        </div>
        <div className="dr-info-card-body">
          <div className="row">
            <span className="k">For LATAM rollout</span>
            <span className="v">§10 has the Guatemala/LATAM tab with case-study depth on each of the three references above (CMI, Foundever, Alorica Guatemala).</span>
          </div>
          <div className="row">
            <span className="k">For onboarding</span>
            <span className="v">The third aspect of the operating ask — document collection + onboarding format conversion — runs natively through WhatsApp uploads + AI conversion. The same pattern works in India and the Philippines.</span>
          </div>
          <div className="row">
            <span className="k">For Philippines</span>
            <span className="v">The PH operation can adopt the same WhatsApp/Messenger pattern — Filipino candidates use both channels heavily, and the integration code path is identical.</span>
          </div>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { SectionHarver, SectionTalkScore, SectionPlatform, SectionRoles, SectionWhatsApp });
