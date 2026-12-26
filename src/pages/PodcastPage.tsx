import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Headphones, Mic2 } from 'lucide-react';
import { BRAND, PODCAST_EPISODES } from '../data/siteData';
import { ContactSection } from '../components/ContactSection';

export const PodcastPage: React.FC = () => (
  <main>
    <section className="page-hero">
      <div className="wrap">
        <div className="breadcrumb">
          <Link to="/">Home</Link> / <Link to="/resources">Resources</Link> / <span>Podcast</span>
        </div>
        <div className="eyebrow" style={{ color: 'var(--ok)' }}>
          <span className="eyebrow-dot" /> CYBERDURG ORIGINAL SERIES
        </div>
        <h1>Cybersecurity Podcast &amp; Videos.</h1>
        <p>
          Honest conversations on ethical hacking fundamentals, social engineering attacks,
          incident response planning, and practical defense for Indian and global teams.
        </p>
      </div>
    </section>

    <section className="sub-sec-pale" data-nav-light>
      <div className="wrap">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {PODCAST_EPISODES.map((ep) => (
            <article
              key={ep.id}
              style={{
                background: '#fff',
                border: '1px solid var(--rule-l)',
                padding: 32,
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 0.35fr) minmax(0, 1fr)',
                gap: 28,
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  background: 'linear-gradient(140deg, var(--blue-bright), var(--navy-2))',
                  color: '#fff',
                  padding: 28,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: 170,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 700, letterSpacing: '0.1em' }}>
                  <Mic2 size={16} style={{ color: 'var(--ok)' }} /> {ep.number}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, opacity: 0.9 }}>
                  <Clock size={14} /> {ep.duration}
                </div>
              </div>
              <div>
                <h2 className="h3" style={{ marginBottom: 10 }}>{ep.title}</h2>
                <p style={{ margin: '0 0 18px', fontSize: 15.5, color: 'var(--ink-2)', lineHeight: 1.62 }}>
                  {ep.description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
                  {ep.topics.map((t) => (
                    <span
                      key={t}
                      style={{
                        padding: '5px 10px',
                        background: 'var(--pale)',
                        border: '1px solid var(--rule-l)',
                        fontSize: 12,
                        fontWeight: 600,
                        color: 'var(--navy-2)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={`mailto:${BRAND.email}?subject=${encodeURIComponent(`Podcast Episode Request: ${ep.title}`)}`}
                  className="btn-outline-blue"
                  style={{ fontSize: 13.5, padding: '10px 16px' }}
                >
                  <Headphones size={15} /> Request audio / video recording <ArrowRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <ContactSection />
  </main>
);
