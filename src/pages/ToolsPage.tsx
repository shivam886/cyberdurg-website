import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Calculator, CheckCircle2, Compass, ShieldCheck, ShieldQuestion } from 'lucide-react';
import { ContactSection } from '../components/ContactSection';

type ToolKey = 'estimator' | 'selector' | 'dpdp' | 'quiz';

const QUIZ_QUESTIONS = [
  {
    q: 'Do you enforce SSO + Multi-Factor Authentication (MFA) for all production systems?',
    opts: ['Yes, everywhere', 'Partially', 'Not yet'],
    scores: [25, 12, 0],
  },
  {
    q: 'Do you run formal onboarding/offboarding checklists and revoke access within 24 hours?',
    opts: ['Yes, tracked', 'Informally', 'No process'],
    scores: [25, 12, 0],
  },
  {
    q: 'Have you completed a manual penetration test (VAPT) within the last 12 months?',
    opts: ['Yes, with retest', 'Scanner only', 'Not yet'],
    scores: [25, 10, 0],
  },
  {
    q: 'Are security policies signed, distributed, and acknowledged by employees?',
    opts: ['Yes, annually', 'Drafts only', 'None yet'],
    scores: [25, 10, 0],
  },
];

export const ToolsPage: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const initialTool = (params.get('tool') as ToolKey) || 'estimator';
  const [active, setActive] = useState<ToolKey>(
    ['estimator', 'selector', 'dpdp', 'quiz'].includes(initialTool) ? initialTool : 'estimator'
  );

  // Cost Estimator
  const [fwCount, setFwCount] = useState(1);
  const [teamSize, setTeamSize] = useState(30);
  const [includeVapt, setIncludeVapt] = useState(true);
  const baseINR = (fwCount === 1 ? 2.2 : fwCount === 2 ? 3.8 : 5.4) + (teamSize > 100 ? 1.8 : teamSize > 40 ? 0.8 : 0) + (includeVapt ? 0.65 : 0);
  const highINR = baseINR * 1.38;

  // Framework Selector
  const [sellUS, setSellUS] = useState(true);
  const [sellIndia, setSellIndia] = useState(true);
  const [handlesHealth, setHandlesHealth] = useState(false);
  const [buildsAI, setBuildsAI] = useState(false);
  const [handlesCards, setHandlesCards] = useState(false);
  const recommendations: string[] = [];
  if (sellUS) recommendations.push('SOC 2 Type I / II');
  recommendations.push('ISO 27001:2022');
  if (sellIndia) recommendations.push('DPDP Act Readiness');
  if (handlesHealth) recommendations.push('HIPAA Security Rule');
  if (buildsAI) recommendations.push('ISO 42001 (AI) + AI Red Teaming');
  if (handlesCards) recommendations.push('PCI DSS v4.0');

  // DPDP Applicability Check
  const [dpProcessesIndia, setDpProcessesIndia] = useState<boolean | null>(null);
  const [dpDigital, setDpDigital] = useState<boolean | null>(null);
  const [dpPersonal, setDpPersonal] = useState<boolean | null>(null);

  // Quiz
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null, null]);
  const quizComplete = answers.every((a) => a !== null);
  const quizScore = answers.reduce<number>((sum, a, idx) => (a === null ? sum : sum + QUIZ_QUESTIONS[idx].scores[a]), 0);

  const selectTool = (key: ToolKey) => {
    setActive(key);
    setParams({ tool: key });
  };

  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Free Compliance Tools</span>
          </div>
          <div className="eyebrow" style={{ color: 'var(--ok)' }}>
            <span className="eyebrow-dot" /> INTERACTIVE AUDITOR TOOLS
          </div>
          <h1>Scope your compliance journey in minutes.</h1>
          <p>
            Free, instant-answer tools built by CyberDurg — no email gate required. Estimate budgets,
            select the right frameworks, check DPDP applicability, and score your SOC 2 readiness.
          </p>
        </div>
      </section>

      <section className="sub-sec-pale" data-nav-light>
        <div className="wrap">
          <div className="svd-tabs" style={{ marginTop: 0 }}>
            <button type="button" className={`svd-tab ${active === 'estimator' ? 'active' : ''}`} onClick={() => selectTool('estimator')}>
              <Calculator size={15} /> Cost Estimator
            </button>
            <button type="button" className={`svd-tab ${active === 'selector' ? 'active' : ''}`} onClick={() => selectTool('selector')}>
              <Compass size={15} /> Framework Selector
            </button>
            <button type="button" className={`svd-tab ${active === 'dpdp' ? 'active' : ''}`} onClick={() => selectTool('dpdp')}>
              <ShieldQuestion size={15} /> DPDP Applicability
            </button>
            <button type="button" className={`svd-tab ${active === 'quiz' ? 'active' : ''}`} onClick={() => selectTool('quiz')}>
              <ShieldCheck size={15} /> SOC 2 Readiness Quiz
            </button>
          </div>

          <div style={{ background: '#fff', border: '1px solid var(--rule-l)', padding: '38px 36px' }}>
            {active === 'estimator' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 36, alignItems: 'center' }}>
                <div>
                  <h2 className="h3" style={{ marginBottom: 10 }}>Compliance Cost Estimator</h2>
                  <p style={{ margin: '0 0 24px', color: 'var(--ink-2)', fontSize: 15 }}>
                    Adjust your scope to preview an approximate fixed-fee Year 1 budget (INR &amp; USD).
                  </p>
                  <div className="field">
                    <label>Frameworks in scope: {fwCount}</label>
                    <input type="range" min={1} max={3} value={fwCount} onChange={(e) => setFwCount(Number(e.target.value))} />
                  </div>
                  <div className="field">
                    <label>Team size: {teamSize} employees</label>
                    <input type="range" min={5} max={250} step={5} value={teamSize} onChange={(e) => setTeamSize(Number(e.target.value))} />
                  </div>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: 9, fontSize: 14.5, fontWeight: 600, color: 'var(--navy-2)', marginTop: 8, cursor: 'pointer' }}>
                    <input type="checkbox" checked={includeVapt} onChange={(e) => setIncludeVapt(e.target.checked)} />
                    Include manual Web/API VAPT + retest
                  </label>
                </div>

                <div style={{ background: 'var(--navy-2)', color: '#fff', padding: 34 }}>
                  <div className="eyebrow" style={{ color: 'var(--ok)' }}>ESTIMATED YEAR 1 RANGE</div>
                  <div style={{ fontFamily: 'var(--fd)', fontSize: 38, fontWeight: 600, letterSpacing: '-0.02em', marginBottom: 8 }}>
                    ₹{baseINR.toFixed(1)}L – ₹{highINR.toFixed(1)}L
                  </div>
                  <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.78)', marginBottom: 22 }}>
                    Approx. ${(baseINR * 1200).toLocaleString()} – ${(highINR * 1200).toLocaleString()} USD · ₹0 platform fee
                  </div>
                  <a href="#contact" className="btn-primary" style={{ justifyContent: 'center', width: '100%' }}>
                    Lock in exact written quote <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            )}

            {active === 'selector' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 36 }}>
                <div>
                  <h2 className="h3" style={{ marginBottom: 10 }}>Framework Selector</h2>
                  <p style={{ margin: '0 0 22px', color: 'var(--ink-2)', fontSize: 15 }}>
                    Tick what describes your business to see the recommended compliance stack.
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {[
                      { label: 'We sell to US / global enterprise clients', val: sellUS, set: setSellUS },
                      { label: 'We serve users or store data in India', val: sellIndia, set: setSellIndia },
                      { label: 'We process healthcare or patient data (ePHI)', val: handlesHealth, set: setHandlesHealth },
                      { label: 'We build or deploy AI / LLM products', val: buildsAI, set: setBuildsAI },
                      { label: 'We process credit/debit cardholder data', val: handlesCards, set: setHandlesCards },
                    ].map((opt) => (
                      <label key={opt.label} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', background: 'var(--pale)', border: '1px solid var(--rule-l)', cursor: 'pointer', fontSize: 14.5, fontWeight: 500 }}>
                        <input type="checkbox" checked={opt.val} onChange={(e) => opt.set(e.target.checked)} />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </div>
                <div style={{ background: 'var(--pale)', border: '1px solid var(--rule-l)', padding: 32 }}>
                  <div className="eyebrow" style={{ color: 'var(--blue-bright)' }}>RECOMMENDED STACK</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
                    {recommendations.map((rec) => (
                      <div key={rec} style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#fff', border: '1px solid var(--rule-l)', padding: '12px 14px', fontWeight: 600, color: 'var(--navy-2)' }}>
                        <CheckCircle2 size={18} style={{ color: 'var(--ok-dark)' }} />
                        {rec}
                      </div>
                    ))}
                  </div>
                  <a href="#contact" className="btn-primary">
                    Scope this unified stack <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            )}

            {active === 'dpdp' && (
              <div>
                <h2 className="h3" style={{ marginBottom: 10 }}>DPDP Act Applicability Check</h2>
                <p style={{ margin: '0 0 24px', color: 'var(--ink-2)', fontSize: 15 }}>
                  Answer three quick questions to check whether India&apos;s Digital Personal Data Protection Act applies to your organization.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 24 }}>
                  {[
                    { q: '1. Do you collect data in India OR offer goods/services to individuals in India?', val: dpProcessesIndia, set: setDpProcessesIndia },
                    { q: '2. Is the data processed in digital form (or later digitized)?', val: dpDigital, set: setDpDigital },
                    { q: '3. Can the data identify an individual (name, email, phone, device ID)?', val: dpPersonal, set: setDpPersonal },
                  ].map((item) => (
                    <div key={item.q} style={{ background: 'var(--pale)', border: '1px solid var(--rule-l)', padding: 20 }}>
                      <p style={{ margin: '0 0 14px', fontSize: 14.5, fontWeight: 600, color: 'var(--navy-2)' }}>{item.q}</p>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button type="button" className={`topic-chip ${item.val === true ? 'selected' : ''}`} onClick={() => item.set(true)}>Yes</button>
                        <button type="button" className={`topic-chip ${item.val === false ? 'selected' : ''}`} onClick={() => item.set(false)}>No</button>
                      </div>
                    </div>
                  ))}
                </div>
                {dpProcessesIndia !== null && dpDigital !== null && dpPersonal !== null && (
                  <div style={{ padding: 24, background: dpProcessesIndia && dpDigital && dpPersonal ? '#fff5f2' : '#eefaf5', border: `1px solid ${dpProcessesIndia && dpDigital && dpPersonal ? 'var(--orange)' : 'var(--ok-dark)'}` }}>
                    <strong style={{ fontSize: 17, display: 'block', marginBottom: 6 }}>
                      {dpProcessesIndia && dpDigital && dpPersonal
                        ? 'Yes — India’s DPDP Act likely applies to your organization.'
                        : 'Likely outside direct scope — verify edge cases with a privacy specialist.'}
                    </strong>
                    <p style={{ margin: '0 0 14px', fontSize: 14.5, color: 'var(--ink-2)' }}>
                      {dpProcessesIndia && dpDigital && dpPersonal
                        ? 'You will need lawful consent notices, Data Principal rights workflows, security safeguards, processor agreements, and a breach notification playbook.'
                        : 'If your business later expands to Indian users or digitizes records, re-evaluate applicability.'}
                    </p>
                    <Link to="/frameworks/dpdp" className="arrow-link" style={{ color: 'var(--blue-bright)' }}>
                      Explore CyberDurg DPDP readiness <ArrowRight size={14} />
                    </Link>
                  </div>
                )}
              </div>
            )}

            {active === 'quiz' && (
              <div>
                <h2 className="h3" style={{ marginBottom: 10 }}>SOC 2 Readiness Quiz</h2>
                <p style={{ margin: '0 0 24px', color: 'var(--ink-2)', fontSize: 15 }}>
                  Check your baseline posture in under 60 seconds.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {QUIZ_QUESTIONS.map((item, qi) => (
                    <div key={item.q} style={{ background: 'var(--pale)', border: '1px solid var(--rule-l)', padding: 20 }}>
                      <p style={{ margin: '0 0 12px', fontSize: 15, fontWeight: 600, color: 'var(--navy-2)' }}>
                        {qi + 1}. {item.q}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {item.opts.map((opt, oi) => (
                          <button
                            key={opt}
                            type="button"
                            className={`topic-chip ${answers[qi] === oi ? 'selected' : ''}`}
                            onClick={() => setAnswers((prev) => prev.map((v, idx) => (idx === qi ? oi : v)))}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                {quizComplete && (
                  <div style={{ marginTop: 24, background: 'var(--navy-2)', color: '#fff', padding: 28, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
                    <div>
                      <div className="eyebrow" style={{ color: 'var(--ok)' }}>YOUR READINESS SCORE</div>
                      <div style={{ fontFamily: 'var(--fd)', fontSize: 42, fontWeight: 600 }}>{quizScore} / 100</div>
                      <p style={{ margin: '6px 0 0', fontSize: 14.5, color: 'rgba(255,255,255,0.82)' }}>
                        {quizScore >= 80
                          ? 'Strong foundation — ready to enter audit prep within 3–4 weeks.'
                          : quizScore >= 50
                          ? 'Solid start — focused policy & VAPT sprints will close your remaining gaps.'
                          : 'Early stage — a structured gap assessment will save months of rework.'}
                      </p>
                    </div>
                    <a href="#contact" className="btn-primary">
                      Review score with an auditor <ArrowRight size={15} />
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
};
