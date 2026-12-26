import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { APPROACH_PILLARS, BRAND, METHODOLOGY } from '../data/siteData';
import { ContactSection } from '../components/ContactSection';

export const AboutPage: React.FC = () => (
  <main>
    <section className="page-hero">
      <div className="wrap">
        <div className="breadcrumb">
          <Link to="/">Home</Link> / <span>About</span>
        </div>
        <div className="eyebrow" style={{ color: 'var(--ok)' }}>
          <span className="eyebrow-dot" /> ABOUT {BRAND.name.toUpperCase()}
        </div>
        <h1>Protecting your digital assets with auditor-led rigor.</h1>
        <p>
          CyberDurg ({BRAND.tagline}) brings together offensive security engineering, cloud &amp;
          network defense, and end-to-end compliance consulting for businesses across {BRAND.regions}.
        </p>
      </div>
    </section>

    <section className="sub-sec-light" data-nav-light>
      <div className="wrap">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 40, alignItems: 'start' }}>
          <div>
            <div className="eyebrow" style={{ color: 'var(--blue-bright)' }}>
              <span className="eyebrow-dot" /> OUR MISSION
            </div>
            <h2 className="h2" style={{ fontSize: 36, marginBottom: 18 }}>
              Real security first. Audit readiness as a natural outcome.
            </h2>
            <p className="lead" style={{ color: 'var(--ink-2)', marginBottom: 18 }}>
              Too many organizations end up with dusty policy templates or automated scanner dumps
              that fail under real attacks and tough enterprise security reviews. CyberDurg fixes
              that by pairing hands-on security testing directly with structured compliance governance.
            </p>
            <p className="lead" style={{ color: 'var(--ink-2)' }}>
              Whether you need your first ISO 27001 or SOC 2 certification, DPDP Act alignment, a
              manual-first penetration test, CERT-In audit coordination, or ongoing vCISO leadership,
              you speak directly with practitioners who do the work.
            </p>
          </div>

          <div style={{ background: 'var(--pale)', border: '1px solid var(--rule-l)', padding: 34 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--blue-bright)', fontWeight: 700, fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>
              <ShieldCheck size={16} /> Headquarters &amp; Direct Contact
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: 15, color: 'var(--navy-2)' }}>
              <div style={{ display: 'flex', gap: 10 }}>
                <MapPin size={18} style={{ color: 'var(--orange)', flexShrink: 0, marginTop: 3 }} />
                <span>{BRAND.address}</span>
              </div>
              <a href={`tel:${BRAND.phoneHref}`} style={{ display: 'flex', gap: 10, textDecoration: 'none', fontWeight: 600 }}>
                <Phone size={18} style={{ color: 'var(--orange)' }} />
                <span>{BRAND.phoneDisplay}</span>
              </a>
              <a href={`mailto:${BRAND.email}`} style={{ display: 'flex', gap: 10, textDecoration: 'none', fontWeight: 600 }}>
                <Mail size={18} style={{ color: 'var(--orange)' }} />
                <span>{BRAND.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="approach">
      <div className="wrap">
        <div className="eyebrow" style={{ color: 'var(--ok)' }}>
          <span className="eyebrow-dot" /> THREE PILLARS
        </div>
        <h2 className="h2" style={{ marginBottom: 42 }}>How we work differently.</h2>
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

    <section className="m-tiles">
      <div className="wrap">
        <div className="eyebrow" style={{ color: 'var(--ok)' }}>
          <span className="eyebrow-dot" /> PROCESS
        </div>
        <h2 className="h2">Four clear phases from kickoff to certificate.</h2>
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

    <ContactSection />
  </main>
);
