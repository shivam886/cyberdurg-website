import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICE_CATEGORY_META, SERVICES, ServiceCategory } from '../data/siteData';
import { ServiceIcon } from '../components/ServiceIcon';
import { ContactSection } from '../components/ContactSection';

export const ServicesPage: React.FC = () => {
  const { slug } = useParams();
  const [filter, setFilter] = useState<'ALL' | ServiceCategory>('ALL');

  if (slug) {
    const svc = SERVICES.find((s) => s.slug === slug);
    if (!svc) {
      return (
        <main>
          <section className="page-hero">
            <div className="wrap">
              <h1>Service not found</h1>
              <Link to="/services" className="btn-white" style={{ marginTop: 20 }}>
                <ArrowLeft size={16} /> Back to all services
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
              <Link to="/">Home</Link> / <Link to="/services">Services</Link> /{' '}
              <span>{svc.title}</span>
            </div>
            <div className="eyebrow" style={{ color: 'var(--ok)' }}>
              <span className="eyebrow-dot" /> {SERVICE_CATEGORY_META[svc.category].label} ·{' '}
              {svc.outputLabel}
            </div>
            <h1>{svc.title}</h1>
            <p>{svc.longDesc}</p>
            <div style={{ marginTop: 28 }}>
              <a href="#contact" className="btn-primary">
                Request {svc.title} scope <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="sub-sec-light" data-nav-light>
          <div className="wrap">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 36 }}>
              <div>
                <div className="eyebrow" style={{ color: 'var(--blue-bright)' }}>
                  <span className="eyebrow-dot" /> KEY HIGHLIGHTS
                </div>
                <h2 className="h3" style={{ marginBottom: 18 }}>
                  How CyberDurg delivers {svc.title}
                </h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {svc.highlights.map((h) => (
                    <li key={h} style={{ display: 'flex', gap: 10, fontSize: 15.5, color: 'var(--ink-2)' }}>
                      <CheckCircle2 size={18} style={{ color: 'var(--ok-dark)', flexShrink: 0, marginTop: 3 }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ background: 'var(--pale)', border: '1px solid var(--rule-l)', padding: 32 }}>
                <div className="eyebrow" style={{ color: 'var(--blue-bright)' }}>
                  <span className="eyebrow-dot" /> DELIVERABLES
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 26 }}>
                  {svc.deliverables.map((d) => (
                    <div
                      key={d}
                      style={{
                        padding: '10px 14px',
                        background: '#fff',
                        border: '1px solid var(--rule-l)',
                        fontSize: 14,
                        fontWeight: 600,
                        color: 'var(--navy-2)',
                      }}
                    >
                      {d}
                    </div>
                  ))}
                </div>
                <div className="eyebrow" style={{ color: 'var(--blue-bright)' }}>
                  <span className="eyebrow-dot" /> IDEAL FOR
                </div>
                <p style={{ margin: 0, fontSize: 15, color: 'var(--ink-2)', lineHeight: 1.6 }}>
                  {svc.idealFor}
                </p>
              </div>
            </div>
          </div>
        </section>

        <ContactSection preselectedTopic={svc.title} />
      </main>
    );
  }

  const list = filter === 'ALL' ? SERVICES : SERVICES.filter((s) => s.category === filter);

  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Services</span>
          </div>
          <div className="eyebrow" style={{ color: 'var(--ok)' }}>
            <span className="eyebrow-dot" /> TESTING, AUDITS &amp; DIGITAL DEFENSE
          </div>
          <h1>Auditor-led security services built for modern teams.</h1>
          <p>
            Combining offensive security testing (VAPT, AppSec, AI Red Teaming), CERT-In audits,
            vCISO/vDPO advisory, and CyberDurg&apos;s full cloud, mobile, network, data, and IoT defense suite.
          </p>
        </div>
      </section>

      <section className="sub-sec-light" data-nav-light>
        <div className="wrap">
          <div className="svd-tabs" style={{ marginTop: 0 }}>
            <button
              type="button"
              className={`svd-tab ${filter === 'ALL' ? 'active' : ''}`}
              onClick={() => setFilter('ALL')}
            >
              All services · {SERVICES.length}
            </button>
            {(Object.keys(SERVICE_CATEGORY_META) as ServiceCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                className={`svd-tab ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                <i style={{ background: SERVICE_CATEGORY_META[cat].color }} />
                {SERVICE_CATEGORY_META[cat].label}
              </button>
            ))}
          </div>

          <div className="svd-grid" key={filter}>
            {list.map((svc, idx) => {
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

      <ContactSection />
    </main>
  );
};
