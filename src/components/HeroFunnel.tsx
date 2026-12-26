import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileCheck2, ShieldCheck, Sparkles } from 'lucide-react';
import { CyberDurgMark } from './Header';

type ViewKey = 'compliance' | 'testing' | 'privacy';

interface MetricBar {
  label: string;
  tag: string;
  pct: number;
  detail: string;
}

interface FeedEvent {
  title: string;
  meta: string;
  status: string;
}

const VIEW_DATA: Record<
  ViewKey,
  {
    score: number;
    scoreLabel: string;
    bars: MetricBar[];
    feed: FeedEvent[];
    summary: string;
  }
> = {
  compliance: {
    score: 98.4,
    scoreLabel: 'Audit Readiness Score',
    summary: 'Unified control library across security, privacy & AI',
    bars: [
      { label: 'ISO 27001:2022', tag: '93/93 controls', pct: 100, detail: 'ISMS Ready' },
      { label: 'SOC 2 Type II', tag: '5 TSC mapped', pct: 96, detail: 'In observation' },
      { label: 'ISO 42001 (AI)', tag: 'AIMS verified', pct: 91, detail: 'Red-team clear' },
      { label: 'PCI DSS v4.0', tag: 'CDE scoped', pct: 94, detail: 'QSA ready' },
    ],
    feed: [
      { title: 'Statement of Applicability approved', meta: 'ISO 27001 · Annex A', status: 'Verified' },
      { title: '82% SOC 2 ↔ ISO control overlap mapped', meta: 'Evidence Engine', status: 'Unified' },
      { title: 'Production AWS IAM policies hardened', meta: 'Cloud Posture', status: 'Passed' },
      { title: 'Quarterly access review signed off', meta: 'CC6.2 · Security', status: 'Logged' },
    ],
  },
  testing: {
    score: 99.1,
    scoreLabel: 'Remediation Closure',
    summary: 'Manual-first offensive testing with complimentary retests',
    bars: [
      { label: 'Web & API VAPT', tag: 'OWASP Top 10', pct: 100, detail: '0 criticals' },
      { label: 'AI Red Teaming', tag: 'LLM / RAG', pct: 95, detail: 'Guardrails on' },
      { label: 'CERT-In Readiness', tag: 'Empanelled', pct: 97, detail: 'Report queued' },
      { label: 'Cloud & Mobile', tag: 'AWS · MASVS', pct: 92, detail: 'Hardened' },
    ],
    feed: [
      { title: 'API authorization edge-case patched', meta: 'App PT · Retest', status: 'Closed' },
      { title: 'Prompt-injection suite executed (140 cases)', meta: 'AI Red Team', status: 'Cleared' },
      { title: 'Safe-to-host verification scheduled', meta: 'CERT-In Partner', status: 'Active' },
      { title: 'Critical container CVEs remediated', meta: 'Cloud Defense', status: 'Verified' },
    ],
  },
  privacy: {
    score: 95.8,
    scoreLabel: 'Privacy Compliance',
    summary: 'One operational privacy programme for DPDP, GDPR & HIPAA',
    bars: [
      { label: 'India DPDP Act', tag: 'May 2027 ready', pct: 96, detail: 'Consent live' },
      { label: 'EU / UK GDPR', tag: 'Art. 30 RoPA', pct: 94, detail: 'DPIAs filed' },
      { label: 'HIPAA Security', tag: 'ePHI scoped', pct: 98, detail: 'SRA complete' },
      { label: 'PDPL (KSA / UAE)', tag: 'Transfer map', pct: 91, detail: 'vDPO active' },
    ],
    feed: [
      { title: 'Bundled consent notices redesigned', meta: 'DPDP Act · s.5', status: 'Live' },
      { title: 'Data Principal rights workflow tested', meta: 'DSAR SLA < 48h', status: 'Passed' },
      { title: 'Processor BAA & DPA templates signed', meta: 'Vendor Privacy', status: 'Complete' },
      { title: '72-hr breach tabletop drill completed', meta: 'Incident Playbook', status: 'Signed' },
    ],
  },
};

const TABS: { key: ViewKey; label: string }[] = [
  { key: 'compliance', label: 'Compliance Frameworks' },
  { key: 'testing', label: 'VAPT & Testing' },
  { key: 'privacy', label: 'DPDP & Privacy' },
];

const TICKER_ITEMS = [
  'ISO 27001:2022',
  'SOC 2 Type II',
  'DPDP Act',
  'ISO 42001 (AI)',
  'Manual VAPT',
  'CERT-In Audits',
  'HIPAA SRA',
  'GDPR',
  'PCI DSS v4.0',
  'Cloud Security',
  'vCISO & vDPO',
  'AI Red Teaming',
];

function useSmoothScore(target: number, duration = 680) {
  const [val, setVal] = useState(0);
  const currentRef = useRef(0);

  useEffect(() => {
    const startVal = currentRef.current;
    const t0 = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      // Ease out quart — crisp, calm settle with zero bounce
      const eased = 1 - Math.pow(1 - p, 4);
      const next = startVal + (target - startVal) * eased;
      currentRef.current = next;
      setVal(next);
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return val;
}

export const HeroFunnel: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewKey>('compliance');
  const [barsReady, setBarsReady] = useState(false);
  const [sliderStyle, setSliderStyle] = useState<{ left: number; width: number }>({
    left: 4,
    width: 180,
  });

  const tabsWrapRef = useRef<HTMLDivElement>(null);
  const tabBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const shellRef = useRef<HTMLDivElement>(null);

  const data = VIEW_DATA[activeView];
  const score = useSmoothScore(data.score, 760);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const id2 = requestAnimationFrame(() => setBarsReady(true));
      return () => cancelAnimationFrame(id2);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // Measure active tab for silky sliding pill indicator
  useEffect(() => {
    const updateSlider = () => {
      const idx = TABS.findIndex((t) => t.key === activeView);
      const btn = tabBtnRefs.current[idx];
      const wrap = tabsWrapRef.current;
      if (!btn || !wrap) return;
      setSliderStyle({
        left: btn.offsetLeft,
        width: btn.offsetWidth,
      });
    };
    updateSlider();
    window.addEventListener('resize', updateSlider);
    return () => window.removeEventListener('resize', updateSlider);
  }, [activeView]);

  // Subtle GPU-zero-blur cursor spotlight strictly inside the glass card
  const onShellMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = shellRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  const onShellLeave = () => {
    const el = shellRef.current;
    if (!el) return;
    el.style.setProperty('--mx', '-999px');
    el.style.setProperty('--my', '-999px');
  };

  const ringRadius = 56;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc * (1 - score / 100);

  return (
    <section className="hero-v3" id="top">
      {/* Zero-blur lightweight radial atmosphere — locked 120fps! */}
      <div className="hero-v3-bg" aria-hidden="true" />
      <div className="hero-v3-grid" aria-hidden="true" />

      <div className="wrap hero-v3-inner">
        {/* Crisp centered editorial copy */}
        <div className="hero-v3-copy">
          <div className="hero-v3-badge hv3-in" style={{ animationDelay: '0ms' }}>
            <span className="hv3-led" />
            CyberDurg · Digital Defense &amp; Compliance
          </div>

          <h1 className="hv3-in" style={{ animationDelay: '90ms' }}>
            Security &amp; compliance,
            <br />
            <em>built to pass</em>
            <span className="hv3-stop">.</span>
          </h1>

          <p className="hero-v3-sub hv3-in" style={{ animationDelay: '170ms' }}>
            Auditor-led consulting, manual penetration testing, CERT-In audits, and cloud defense
            across 20+ frameworks — turning scattered gaps into calm, audit-ready proof.
          </p>

          <div className="hero-v3-cta hv3-in" style={{ animationDelay: '250ms' }}>
            <Link to="/contact" className="btn-primary">
              Book a free 30-min call <ArrowRight size={16} />
            </Link>
            <Link to="/frameworks" className="btn-outline-light">
              Explore 20+ frameworks
            </Link>
          </div>
        </div>

        {/* Clean, rock-solid Control Center with zero blur-lag & silky tab glide */}
        <div
          className="hv3-shell hv3-in"
          style={{ animationDelay: '330ms' }}
          ref={shellRef}
          onPointerMove={onShellMove}
          onPointerLeave={onShellLeave}
        >
          <div className="hv3-spotlight" aria-hidden="true" />

          {/* Header Bar with Sliding Pill Tabs */}
          <div className="hv3-bar">
            <div className="hv3-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>

            <div className="hv3-tabs" ref={tabsWrapRef} role="tablist" aria-label="Program view">
              <span
                className="hv3-tab-pill"
                style={{
                  width: `${sliderStyle.width}px`,
                  transform: `translate3d(${sliderStyle.left}px, 0, 0)`,
                }}
                aria-hidden="true"
              />
              {TABS.map((t, idx) => (
                <button
                  key={t.key}
                  ref={(el) => {
                    tabBtnRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={activeView === t.key}
                  className={`hv3-tab ${activeView === t.key ? 'active' : ''}`}
                  onClick={() => setActiveView(t.key)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="hv3-live">
              <span className="hv3-led" /> Live Posture
            </div>
          </div>

          {/* 3-Column Bento with Crisp Unified Crossfade */}
          <div className="hv3-grid" key={activeView}>
            {/* Left: Coverage Bars */}
            <div className="hv3-panel hv3-fade">
              <div className="hv3-panel-head">
                <span className="hv3-label">
                  <FileCheck2 size={14} /> Framework Coverage
                </span>
                <span className="hv3-chip">Unified</span>
              </div>
              <div className="hv3-bars">
                {data.bars.map((bar, i) => (
                  <div key={bar.label} className="hv3-bar-item">
                    <div className="hv3-bar-top">
                      <strong>{bar.label}</strong>
                      <span>{bar.pct}%</span>
                    </div>
                    <div className="hv3-track">
                      <div
                        className="hv3-fill"
                        style={{
                          width: barsReady ? `${bar.pct}%` : '0%',
                          transitionDelay: `${i * 55}ms`,
                        }}
                      />
                    </div>
                    <div className="hv3-bar-meta">
                      <span>{bar.tag}</span>
                      <span className="hv3-bar-state">{bar.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Center: Smooth Posture Score Ring */}
            <div className="hv3-panel hv3-center hv3-fade" style={{ animationDelay: '50ms' }}>
              <div className="hv3-score-wrap">
                <svg viewBox="0 0 140 140" className="hv3-ring-svg" aria-hidden="true">
                  <defs>
                    <linearGradient id="hv3RingGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#29DDA4" />
                      <stop offset="100%" stopColor="#6E97FF" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="70"
                    cy="70"
                    r={ringRadius}
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="7.5"
                  />
                  <circle
                    cx="70"
                    cy="70"
                    r={ringRadius}
                    fill="none"
                    stroke="url(#hv3RingGrad)"
                    strokeWidth="7.5"
                    strokeLinecap="round"
                    strokeDasharray={ringCirc}
                    strokeDashoffset={ringOffset}
                  />
                </svg>
                <div className="hv3-ring-inner">
                  <CyberDurgMark size={28} inverted />
                  <div className="hv3-score-val">{score.toFixed(1)}%</div>
                </div>
              </div>

              <div className="hv3-score-title">{data.scoreLabel}</div>
              <p className="hv3-score-desc">{data.summary}</p>
              <div className="hv3-verified-pill">
                <ShieldCheck size={14} /> Zero forced platform fees
              </div>
            </div>

            {/* Right: Clean Activity Feed */}
            <div className="hv3-panel hv3-fade" style={{ animationDelay: '100ms' }}>
              <div className="hv3-panel-head">
                <span className="hv3-label">
                  <Sparkles size={14} /> Verified Activity
                </span>
                <span className="hv3-chip">Audit Log</span>
              </div>
              <div className="hv3-feed">
                {data.feed.map((ev) => (
                  <div key={ev.title} className="hv3-feed-row">
                    <CheckCircle2 size={16} className="hv3-feed-ic" />
                    <div className="hv3-feed-copy">
                      <strong>{ev.title}</strong>
                      <span>{ev.meta}</span>
                    </div>
                    <span className="hv3-feed-status">{ev.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Silky Bottom Conveyor Strip — pure GPU translate3d */}
          <div className="hv3-ticker" aria-hidden="true">
            <div className="hv3-ticker-track">
              {TICKER_ITEMS.concat(TICKER_ITEMS).map((item, i) => (
                <span key={`${item}-${i}`} className="hv3-ticker-item">
                  <i /> {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
