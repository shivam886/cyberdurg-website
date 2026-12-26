import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { FRAMEWORKS } from '../data/siteData';
import { ContactSection } from '../components/ContactSection';

export const FrameworksPage: React.FC = () => {
  const { slug } = useParams();
  const [cat, setCat] = useState<string>('ALL');

  if (slug) {
    const fw = FRAMEWORKS.find((f) => f.slug === slug);
    if (!fw) {
      return (
        <main>
          <section className="page-hero">
            <div className="wrap">
              <h1>Framework not found</h1>
              <Link to="/frameworks" className="btn-white" style={{ marginTop: 20 }}>
                <ArrowLeft size={16} /> Back to all frameworks
              </Link>
            </div>
          </section>
        </main>
      );
    }

    return (
      <main>
        <section className="page-hero">
          <div className="wrap">
            <div className="breadcrumb">
              <Link to="/">Home</Link> / <Link to="/frameworks">Frameworks</Link> /{' '}
              <span>{fw.name}</span>
            </div>
            <div className="eyebrow" style={{ color: 'var(--ok)' }}>
              <span className="eyebrow-dot" /> {fw.category} · {fw.badge}
            </div>
            <h1>{fw.name} Compliance &amp; Readiness</h1>
            <p>{fw.description}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 28, alignItems: 'center' }}>
              <a href="#contact" className="btn-primary">
                Get a fixed-fee {fw.code} quote <ArrowRight size={16} />
              </a>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'rgba(255,255,255,0.84)' }}>
                <Clock size={16} style={{ color: 'var(--ok)' }} /> Typical timeline: {fw.timeline}
              </span>
            </div>
          </div>
        </section>

        <section className="sub-sec-light" data-nav-light>
          <div className="wrap">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 36 }}>
              <div>
                <div className="eyebrow" style={{ color: 'var(--blue-bright)' }}>
                  <span className="eyebrow-dot" /> WHAT WE DELIVER
                </div>
                <h2 className="h3" style={{ marginBottom: 18 }}>
                  End-to-end {fw.name} deliverables
                </h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {fw.deliverables.map((d) => (
                    <li key={d} style={{ display: 'flex', gap: 10, fontSize: 15.5, color: 'var(--ink-2)' }}>
                      <CheckCircle2 size={18} style={{ color: 'var(--ok-dark)', flexShrink: 0, marginTop: 3 }} />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ background: 'var(--pale)', border: '1px solid var(--rule-l)', padding: 32 }}>
                <div className="eyebrow" style={{ color: 'var(--blue-bright)' }}>
                  <span className="eyebrow-dot" /> WHO NEEDS IT
                </div>
                <p style={{ margin: '0 0 26px', fontSize: 15.5, lineHeight: 1.62, color: 'var(--ink-2)' }}>
                  {fw.whoNeedsIt}
                </p>
                <div className="eyebrow" style={{ color: 'var(--blue-bright)' }}>
                  <span className="eyebrow-dot" /> KEY DOMAINS / CONTROLS
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {fw.keyControls.map((c) => (
                    <span
                      key={c}
                      style={{
                        padding: '7px 12px',
                        background: '#fff',
                        border: '1px solid var(--rule-l)',
                        fontSize: 13,
                        fontWeight: 600,
                        color: 'var(--navy-2)',
                      }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <ContactSection preselectedTopic={fw.name === 'DPDP Act' ? 'DPDP Act' : fw.name} />
      </main>
    );
  }

  const categories = ['ALL', 'Security', 'Privacy', 'AI', 'Industry', 'Regional'];
  const list = cat === 'ALL' ? FRAMEWORKS : FRAMEWORKS.filter((f) => f.category === cat);

  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Frameworks</span>
          </div>
          <div className="eyebrow" style={{ color: 'var(--ok)' }}>
            <span className="eyebrow-dot" /> 20+ GLOBAL STANDARDS
          </div>
          <h1>One partner for every security, privacy &amp; AI framework.</h1>
          <p>
            Evidence collected once is cross-mapped across ISO 27001, SOC 2, DPDP Act, ISO 42001,
            HIPAA, GDPR, PCI DSS, and 15+ more standards.
          </p>
        </div>
      </section>

      <section className="sub-sec-pale" data-nav-light>
        <div className="wrap">
          <div className="svd-tabs" style={{ marginTop: 0 }}>
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                className={`svd-tab ${cat === c ? 'active' : ''}`}
                onClick={() => setCat(c)}
              >
                {c === 'ALL' ? `All Frameworks · ${FRAMEWORKS.length}` : c}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 18 }}>
            {list.map((fw) => (
              <article key={fw.slug} className="fwc-card">
                <div className="fwc-badge-row">
                  <div className="fwc-mark">{fw.code}</div>
                  <span className="fwc-tag">{fw.badge}</span>
                </div>
                <h3>{fw.name}</h3>
                <p>{fw.summary}</p>
                <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginBottom: 14 }}>
                  Timeline: <strong>{fw.timeline}</strong>
                </div>
                <Link to={`/frameworks/${fw.slug}`} className="fwc-link">
                  View {fw.code} scope <ArrowRight size={14} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
};
