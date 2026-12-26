import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Headphones, Search } from 'lucide-react';
import { GLOSSARY, PODCAST_EPISODES, RESOURCES } from '../data/siteData';
import { ContactSection } from '../components/ContactSection';

export const ResourcesPage: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const initial = params.get('tab') || 'guides';
  const [tab, setTab] = useState<'guides' | 'glossary' | 'podcast'>(
    initial === 'glossary' || initial === 'podcast' ? initial : 'guides'
  );
  const [query, setQuery] = useState('');

  const filteredGlossary = GLOSSARY.filter(
    (g) =>
      g.term.toLowerCase().includes(query.toLowerCase()) ||
      g.def.toLowerCase().includes(query.toLowerCase())
  );

  const switchTab = (next: 'guides' | 'glossary' | 'podcast') => {
    setTab(next);
    setParams({ tab: next });
  };

  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Resources</span>
          </div>
          <div className="eyebrow" style={{ color: 'var(--ok)' }}>
            <span className="eyebrow-dot" /> GUIDES, GLOSSARY &amp; PODCAST
          </div>
          <h1>Learn compliance &amp; cybersecurity without the jargon.</h1>
          <p>
            Practical readiness checklists, deep-dive guides, searchable glossary definitions, and
            episodes from the CyberDurg Podcast.
          </p>
        </div>
      </section>

      <section className="sub-sec-pale" data-nav-light>
        <div className="wrap">
          <div className="svd-tabs" style={{ marginTop: 0 }}>
            <button type="button" className={`svd-tab ${tab === 'guides' ? 'active' : ''}`} onClick={() => switchTab('guides')}>
              <BookOpen size={15} /> Guides &amp; Checklists
            </button>
            <button type="button" className={`svd-tab ${tab === 'glossary' ? 'active' : ''}`} onClick={() => switchTab('glossary')}>
              <Search size={15} /> Compliance Glossary
            </button>
            <button type="button" className={`svd-tab ${tab === 'podcast' ? 'active' : ''}`} onClick={() => switchTab('podcast')}>
              <Headphones size={15} /> CyberDurg Podcast
            </button>
          </div>

          {tab === 'guides' && (
            <div className="res-grid">
              {RESOURCES.map((r) => (
                <article key={r.slug} className="res-card">
                  <div className={`res-art ${r.artVariant}`}>
                    <span className="res-type">{r.type}</span>
                    <span style={{ fontSize: 12.5, opacity: 0.85, fontWeight: 600 }}>{r.readTime}</span>
                  </div>
                  <div className="res-body">
                    <h3>{r.title}</h3>
                    <p>{r.summary}</p>
                    <a href="#contact" className="fwc-link" style={{ marginTop: 'auto' }}>
                      Request full checklist PDF <ArrowRight size={14} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          {tab === 'glossary' && (
            <div>
              <div className="field" style={{ maxWidth: 420, marginBottom: 24 }}>
                <input
                  type="search"
                  placeholder="Search compliance or security terms..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 16 }}>
                {filteredGlossary.map((g) => (
                  <div key={g.term} style={{ background: '#fff', border: '1px solid var(--rule-l)', padding: 24 }}>
                    <h3 style={{ margin: '0 0 8px', fontSize: 18, color: 'var(--navy-2)' }}>{g.term}</h3>
                    <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ink-2)', lineHeight: 1.58 }}>{g.def}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'podcast' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
              {PODCAST_EPISODES.map((ep) => (
                <article key={ep.id} style={{ background: '#fff', border: '1px solid var(--rule-l)', padding: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="fwc-tag">{ep.number}</span>
                    <span style={{ fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 600 }}>{ep.duration}</span>
                  </div>
                  <h3 className="h3" style={{ fontSize: 21 }}>{ep.title}</h3>
                  <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ink-2)', lineHeight: 1.6, flex: 1 }}>
                    {ep.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                    {ep.topics.map((t) => (
                      <span key={t} style={{ fontSize: 11.5, padding: '4px 9px', background: 'var(--pale)', color: 'var(--navy-2)', fontWeight: 600 }}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link to="/podcast" className="fwc-link" style={{ marginTop: 10 }}>
                    Open episode page <ArrowRight size={14} />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <ContactSection />
    </main>
  );
};
