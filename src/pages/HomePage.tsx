import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Headphones,
  Pause,
  Play,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {
  APPROACH_PILLARS,
  CASE_STUDIES,
  CLIENT_SECTORS,
  FRAMEWORKS,
  METHODOLOGY,
  RESOURCES,
  REVIEWS,
  SERVICE_CATEGORY_META,
  SERVICES,
  ServiceCategory,
  TRACK_RECORD,
} from '../data/siteData';
import { HeroFunnel } from '../components/HeroFunnel';
import { ServiceIcon } from '../components/ServiceIcon';
import { ContactSection } from '../components/ContactSection';

// Animated count-up hook
function useCountUp(target: number, start: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const dur = 1200;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start]);
  return val;
}

const StatCell: React.FC<{ value: number; suffix: string; label: string; active: boolean }> = ({
  value,
  suffix,
  label,
  active,
}) => {
  const n = useCountUp(value, active);
  return (
    <div className="sco-cell">
      <div className="sco-num">
        {n.toLocaleString()}
        <span>{suffix}</span>
      </div>
      <div className="sco-label">{label}</div>
    </div>
  );
};

export const HomePage: React.FC = () => {
  const [logosPaused, setLogosPaused] = useState(false);
  const [reviewsPaused, setReviewsPaused] = useState(false);

  // Track Record scroll trigger
  const scoRef = useRef<HTMLElement>(null);
  const [scoVisible, setScoVisible] = useState(false);
  useEffect(() => {
    const el = scoRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setScoVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Frameworks Carousel (4 visible per page)
  const [fwOffset, setFwOffset] = useState(0);
  const fwVisible = 4;
  const maxFwOffset = Math.max(0, FRAMEWORKS.length - fwVisible);
  const displayedFrameworks = FRAMEWORKS.slice(fwOffset, fwOffset + fwVisible);

  // Services Filter
  const [svcFilter, setSvcFilter] = useState<'ALL' | ServiceCategory>('ALL');
  const filteredServices =
    svcFilter === 'ALL' ? SERVICES : SERVICES.filter((s) => s.category === svcFilter);

  // Client Stories tabs
  const [activeStory, setActiveStory] = useState(0);
  const story = CASE_STUDIES[activeStory];

  // Resources Carousel (3 visible)
  const [resOffset, setResOffset] = useState(0);
  const resVisible = 3;
  const maxResOffset = Math.max(0, RESOURCES.length - resVisible);
  const displayedResources = RESOURCES.slice(resOffset, resOffset + resVisible);

  const fmtRange = (start: number, count: number, total: number) =>
    `${String(start + 1).padStart(2, '0')}–${String(Math.min(start + count, total)).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <main>
      {/* 1. EXACT TCSA-STYLE PARABOLIC FUNNEL HERO */}
      <HeroFunnel />

      {/* 2. TRACK RECORD (.sco) */}
      <section className="sco" id="proof" ref={scoRef} aria-labelledby="sco-h">
        <div className="wrap">
          <div className="eyebrow" style={{ color: 'var(--ok)' }}>
            <span className="eyebrow-dot" /> TRACK RECORD
          </div>
          <h2 className="h2" id="sco-h">
            By the numbers.
          </h2>
          <div className="sco-ruled">
            {TRACK_RECORD.map((item) => (
              <StatCell
                key={item.label}
                value={item.value}
                suffix={item.suffix}
                label={item.label}
                active={scoVisible}
              />
            ))}
          </div>
          <div className="sco-foot">
            <span>Serving ambitious teams across India, the USA, the UK, Australia and the UAE.</span>
            <Link to="/case-studies" className="arrow-link" style={{ color: '#fff' }}>
              Explore client stories <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. FRAMEWORKS CAROUSEL (.fwc) */}
      <section className="fwc" id="frameworks" aria-labelledby="fwc-h" data-nav-light>
        <div className="wrap">
          <div className="fwc-head">
            <div className="fwc-hl">
              <div className="eyebrow">
                <span className="eyebrow-dot" /> GET COMPLIANT
              </div>
              <h2 className="h2" id="fwc-h">
                One partner for all your frameworks.
              </h2>
            </div>
            <div className="fwc-hr">
              <p className="lead">
                Our senior auditors work across 20+ global security, privacy, and AI frameworks.
                Evidence gathered for one is mapped cleanly to the next — zero duplicate effort.
              </p>
              <div>
                <Link to="/frameworks" className="arrow-link" style={{ color: 'var(--blue-bright)' }}>
                  View all 20+ frameworks <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>

          <div className="fwc-controls">
            <span className="fwc-counter">
              {fmtRange(fwOffset, fwVisible, FRAMEWORKS.length)}
            </span>
            <div className="fwc-arrows">
              <button
                type="button"
                className="arrow-btn"
                aria-label="Previous frameworks"
                disabled={fwOffset === 0}
                onClick={() => setFwOffset((o) => Math.max(0, o - 1))}
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                className="arrow-btn"
                aria-label="Next frameworks"
                disabled={fwOffset >= maxFwOffset}
                onClick={() => setFwOffset((o) => Math.min(maxFwOffset, o + 1))}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div className="fwc-track">
            {displayedFrameworks.map((fw) => (
              <article key={fw.slug} className="fwc-card">
                <div className="fwc-badge-row">
                  <div className="fwc-mark">{fw.code}</div>
                  <span className="fwc-tag">{fw.badge}</span>
                </div>
                <h3>{fw.name}</h3>
                <p>{fw.summary}</p>
                <Link to={`/frameworks/${fw.slug}`} className="fwc-link">
                  Learn more about {fw.code === '20+' ? 'all frameworks' : fw.name}{' '}
                  <ArrowRight size={14} />
                </Link>
              </article>
            ))}
          </div>

          <div className="fwc-note">
            We get you ready and see you through every audit session. Formal certificates and CPA
            attestations are issued by independent accredited bodies.
          </div>
        </div>
      </section>

      {/* 4. SERVICES DIRECTORY (.svd) */}
      <section className="svd" id="services" aria-labelledby="svc-h" data-nav-light>
        <div className="wrap">
          <div className="svd-top">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" /> GET TESTED &amp; DEFENDED
              </div>
              <h2 className="h2" id="svc-h">
                Choose your service.
              </h2>
            </div>
            <Link to="/services" className="arrow-link" style={{ color: 'var(--blue-bright)' }}>
              Explore full catalog <ArrowRight size={15} />
            </Link>
          </div>

          <div className="svd-tabs" role="tablist" aria-label="Filter services by category">
            <button
              type="button"
              role="tab"
              aria-selected={svcFilter === 'ALL'}
              className={`svd-tab ${svcFilter === 'ALL' ? 'active' : ''}`}
              onClick={() => setSvcFilter('ALL')}
            >
              All services · {SERVICES.length}
            </button>
            {(Object.keys(SERVICE_CATEGORY_META) as ServiceCategory[]).map((cat) => {
              const count = SERVICES.filter((s) => s.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={svcFilter === cat}
                  className={`svd-tab ${svcFilter === cat ? 'active' : ''}`}
                  onClick={() => setSvcFilter(cat)}
                >
                  <i style={{ background: SERVICE_CATEGORY_META[cat].color }} />
                  {SERVICE_CATEGORY_META[cat].label} · {count}
                </button>
              );
            })}
          </div>

          <div className="svd-grid" key={svcFilter}>
            {filteredServices.map((svc, idx) => {
              const meta = SERVICE_CATEGORY_META[svc.category];
              return (
                <Link
                  key={svc.slug}
                  to={`/services/${svc.slug}`}
                  className="svd-card"
                  style={
                    {
                      '--svc-accent': meta.color,
                      '--svc-delay': `${Math.min(idx * 35, 320)}ms`,
                    } as React.CSSProperties
                  }
                >
                  <span className="svd-accent-bar" aria-hidden="true" />
                  <div className="svd-cat-row">
                    <span className="svd-cat-badge">
                      <i />
                      {svc.category}
                    </span>
                    <div className="svd-icon-box">
                      <ServiceIcon name={svc.icon} size={19} />
                    </div>
                  </div>
                  <h3>{svc.title}</h3>
                  <p>{svc.shortDesc}</p>
                  <div className="svd-meta">
                    <span>{svc.outputLabel}</span>
                    <ArrowRight size={16} className="svd-arrow" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. APPROACH / WHY CYBERDURG (.approach) */}
      <section className="approach" id="approach">
        <div className="wrap">
          <div className="approach-head">
            <div>
              <div className="eyebrow" style={{ color: 'var(--ok)' }}>
                <span className="eyebrow-dot" /> WHY CYBERDURG
              </div>
              <h2 className="h2">Our approach to audit readiness.</h2>
            </div>
            <div className="approach-copy">
              <p>
                CyberDurg is where senior security engineers, lead auditors, and a written,
                fixed-fee process work as one. Compliance pain does not come from the framework —
                it comes from a chaotic process. We own scoping, policies, testing, and every
                auditor request through final decision without trading rigor for speed.
              </p>
              <Link to="/about" className="arrow-link" style={{ color: '#fff' }}>
                Learn more about CyberDurg <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="approach-pillars">
            {APPROACH_PILLARS.map((p) => (
              <div key={p.label} className="pillar-card">
                <div className="pillar-label">{p.label}</div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. METHODOLOGY (.m-tiles) */}
      <section className="m-tiles" id="process">
        <div className="wrap">
          <div className="eyebrow" style={{ color: 'var(--ok)' }}>
            <span className="eyebrow-dot" /> METHODOLOGY
          </div>
          <h2 className="h2">From scratch to compliance.</h2>
          <div className="m-grid">
            {METHODOLOGY.map((m) => (
              <div key={m.num} className="m-tile">
                <div className="m-num">
                  <span>{m.num}</span>
                  <span>{m.phase}</span>
                </div>
                <h3>{m.title}</h3>
                <p>{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLIENTS MARQUEE (.clients.lw) */}
      <section className="clients-lw" id="clients" aria-label="Industries and Partners">
        <div className="wrap">
          <div className="clients-head">
            <div>
              <div className="eyebrow" style={{ color: 'var(--ok)' }}>
                <span className="eyebrow-dot" /> TRUSTED BY BUILDERS
              </div>
              <h2 className="h2">Who we work with.</h2>
              <p className="lead" style={{ marginTop: 10, color: 'rgba(255,255,255,0.74)' }}>
                SaaS startups, AI teams, fintechs, healthcare apps, and enterprise IT providers.
              </p>
            </div>
            <button
              type="button"
              className="hero-pause"
              onClick={() => setLogosPaused((p) => !p)}
              aria-pressed={logosPaused}
            >
              {logosPaused ? <Play size={14} /> : <Pause size={14} />}
              {logosPaused ? 'Resume the logos' : 'Pause the logos'}
            </button>
          </div>
        </div>

        <div className="marquee-shell">
          <div className={`marquee-track ${logosPaused ? 'paused' : ''}`}>
            {CLIENT_SECTORS.concat(CLIENT_SECTORS).map((name, idx) => (
              <div key={`${name}-${idx}`} className="logo-tile">
                <ShieldCheck size={17} style={{ color: 'var(--ok)' }} />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLIENT STORIES (.st-band) */}
      <section className="st-band" id="stories" aria-labelledby="st-h" data-nav-light>
        <div className="wrap">
          <div className="st-head">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" /> CLIENT STORIES
              </div>
              <h2 className="h2" id="st-h">
                How they got there.
              </h2>
            </div>
            <p className="lead" style={{ color: 'var(--ink-2)' }}>
              An AI clinical app, a logistics platform, a fintech vendor, and more — representative
              engagements showing what each team needed and how we delivered.
            </p>
          </div>

          <div className="st-tabs" role="tablist" aria-label="Select client story">
            {CASE_STUDIES.map((cs, i) => (
              <button
                key={cs.slug}
                type="button"
                role="tab"
                aria-selected={activeStory === i}
                className={`st-tab ${activeStory === i ? 'active' : ''}`}
                onClick={() => setActiveStory(i)}
              >
                {cs.sector}
              </button>
            ))}
          </div>

          <article className="st-feature">
            <div className="st-stat-panel">
              <div>
                <span className="st-sector">{story.sector}</span>
                <div className="st-metric">{story.headlineMetric}</div>
                <p className="st-metric-sub">{story.outcome}</p>
              </div>
              <div className="st-deliverables">
                {story.deliverables.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
            </div>
            <div className="st-body">
              <div>
                <h3>{story.title}</h3>
                <p>{story.summary}</p>
                <div className="st-quote">
                  <blockquote>&ldquo;{story.quote}&rdquo;</blockquote>
                  <cite>
                    {story.author} · {story.role}
                  </cite>
                </div>
              </div>
              <div>
                <Link
                  to={`/case-studies/${story.slug}`}
                  className="arrow-link"
                  style={{ color: 'var(--blue-bright)' }}
                >
                  Read the full story <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 9. REVIEWS MARQUEE (.rc-band) */}
      <section className="rc-band" id="reviews" aria-label="Client reviews" data-nav-light>
        <div className="wrap">
          <div className="rc-head">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" /> PROOF
              </div>
              <h2 className="h2">In their words.</h2>
            </div>
            <button
              type="button"
              className="btn-outline-blue"
              onClick={() => setReviewsPaused((p) => !p)}
            >
              {reviewsPaused ? <Play size={14} /> : <Pause size={14} />}
              {reviewsPaused ? 'Resume reviews' : 'Pause the reviews'}
            </button>
          </div>
        </div>

        <div className="marquee-shell">
          <div
            className={`marquee-track ${reviewsPaused ? 'paused' : ''}`}
            style={{ animationDuration: '42s' }}
          >
            {REVIEWS.concat(REVIEWS).map((r, i) => (
              <div key={`${r.author}-${i}`} className="rc-card">
                <div>
                  <div className="rc-stars" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <p>&ldquo;{r.text}&rdquo;</p>
                </div>
                <div className="rc-author">
                  <strong>{r.author}</strong>
                  <span>{r.meta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. INTERACTIVE CONTACT + CALL SCHEDULER */}
      <ContactSection />

      {/* 11. RESOURCES CAROUSEL (.resources) */}
      <section className="resources-sec" id="resources" data-nav-light>
        <div className="wrap">
          <div className="st-head">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" /> RESOURCES
              </div>
              <h2 className="h2">Support for your compliance journey.</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start' }}>
              <p className="lead" style={{ color: 'var(--ink-2)' }}>
                From checklists to full implementation guides — plus the CyberDurg Podcast covering
                ethical hacking, phishing defense, and incident response.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
                <Link to="/resources" className="arrow-link" style={{ color: 'var(--blue-bright)' }}>
                  View all resources <ArrowRight size={15} />
                </Link>
                <Link to="/podcast" className="arrow-link" style={{ color: 'var(--orange)' }}>
                  <Headphones size={15} /> CyberDurg Podcast
                </Link>
              </div>
            </div>
          </div>

          <div className="fwc-controls">
            <span className="fwc-counter">
              {fmtRange(resOffset, resVisible, RESOURCES.length)}
            </span>
            <div className="fwc-arrows">
              <button
                type="button"
                className="arrow-btn"
                aria-label="Previous resources"
                disabled={resOffset === 0}
                onClick={() => setResOffset((o) => Math.max(0, o - 1))}
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                className="arrow-btn"
                aria-label="Next resources"
                disabled={resOffset >= maxResOffset}
                onClick={() => setResOffset((o) => Math.min(maxResOffset, o + 1))}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div className="res-grid">
            {displayedResources.map((r) => (
              <Link key={r.slug} to={r.href} className="res-card">
                <div className={`res-art ${r.artVariant}`}>
                  <span className="res-type">{r.type}</span>
                  <span style={{ fontSize: 12.5, opacity: 0.85, fontWeight: 600 }}>
                    {r.readTime}
                  </span>
                </div>
                <div className="res-body">
                  <h3>{r.title}</h3>
                  <p>{r.summary}</p>
                  <span className="fwc-link" style={{ marginTop: 'auto' }}>
                    Learn more <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
