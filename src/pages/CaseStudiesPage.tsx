import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/siteData';
import { ContactSection } from '../components/ContactSection';

export const CaseStudiesPage: React.FC = () => {
  const { slug } = useParams();

  if (slug) {
    const cs = CASE_STUDIES.find((c) => c.slug === slug);
    if (!cs) {
      return (
        <main>
          <section className="page-hero">
            <div className="wrap">
              <h1>Case study not found</h1>
              <Link to="/case-studies" className="btn-white" style={{ marginTop: 20 }}>
                <ArrowLeft size={16} /> Back to client stories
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
              <Link to="/">Home</Link> / <Link to="/case-studies">Case Studies</Link> /{' '}
              <span>{cs.sector}</span>
            </div>
            <div className="eyebrow" style={{ color: 'var(--ok)' }}>
              <span className="eyebrow-dot" /> {cs.sector} · {cs.headlineMetric}
            </div>
            <h1>{cs.title}</h1>
            <p>{cs.summary}</p>
          </div>
        </section>

        <section className="sub-sec-light" data-nav-light>
          <div className="wrap">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 22, marginBottom: 40 }}>
              {[
                { label: 'Challenge', text: cs.challenge },
                { label: 'CyberDurg Approach', text: cs.approach },
                { label: 'Outcome', text: cs.outcome },
              ].map((b) => (
                <div key={b.label} style={{ background: 'var(--pale)', border: '1px solid var(--rule-l)', padding: 28 }}>
                  <div className="eyebrow" style={{ color: 'var(--blue-bright)' }}>{b.label}</div>
                  <p style={{ margin: 0, fontSize: 15, color: 'var(--ink-2)', lineHeight: 1.62 }}>{b.text}</p>
                </div>
              ))}
            </div>

            <div className="st-quote" style={{ maxWidth: 780 }}>
              <blockquote>&ldquo;{cs.quote}&rdquo;</blockquote>
              <cite>{cs.author} · {cs.role}</cite>
            </div>
          </div>
        </section>

        <ContactSection />
      </main>
    );
  }

  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Case Studies</span>
          </div>
          <div className="eyebrow" style={{ color: 'var(--ok)' }}>
            <span className="eyebrow-dot" /> CLIENT STORIES
          </div>
          <h1>How fast-moving teams reached audit readiness.</h1>
          <p>
            Representative engagement playbooks illustrating how CyberDurg delivers SOC 2,
            ISO 27001, HIPAA, DPDP, SOC 1, and VAPT on predictable timelines.
          </p>
        </div>
      </section>

      <section className="sub-sec-pale" data-nav-light>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
            {CASE_STUDIES.map((cs) => (
              <article key={cs.slug} style={{ background: '#fff', border: '1px solid var(--rule-l)', padding: 30, display: 'flex', flexDirection: 'column' }}>
                <span className="fwc-tag" style={{ alignSelf: 'flex-start', marginBottom: 14 }}>
                  {cs.sector}
                </span>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--orange)', marginBottom: 8 }}>
                  {cs.headlineMetric}
                </div>
                <h2 className="h3" style={{ fontSize: 21, marginBottom: 12 }}>{cs.title}</h2>
                <p style={{ margin: '0 0 20px', fontSize: 14.5, color: 'var(--ink-2)', lineHeight: 1.6, flex: 1 }}>
                  {cs.summary}
                </p>
                <Link to={`/case-studies/${cs.slug}`} className="fwc-link">
                  Read full story <ArrowRight size={14} />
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
