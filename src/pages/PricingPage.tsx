import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PRICING_TIERS } from '../data/siteData';
import { ContactSection } from '../components/ContactSection';

type Currency = 'INR' | 'USD' | 'GBP';

export const PricingPage: React.FC = () => {
  const [currency, setCurrency] = useState<Currency>('INR');

  const getPrice = (tier: (typeof PRICING_TIERS)[number]) =>
    currency === 'INR' ? tier.priceINR : currency === 'USD' ? tier.priceUSD : tier.priceGBP;

  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Pricing</span>
          </div>
          <div className="eyebrow" style={{ color: 'var(--ok)' }}>
            <span className="eyebrow-dot" /> TRANSPARENT FIXED-FEE SCOPE
          </div>
          <h1>Fixed fees. Zero annual platform lock-in.</h1>
          <p>
            Unlike GRC automation platforms charging recurring annual subscriptions, CyberDurg
            quotes clear, fixed-fee implementation scopes with ₹0 forced software fees.
          </p>

          <div style={{ display: 'inline-flex', background: 'var(--navy)', padding: 4, gap: 4, marginTop: 28 }}>
            {(['INR', 'USD', 'GBP'] as Currency[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCurrency(c)}
                style={{
                  padding: '9px 18px',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: 13.5,
                  background: currency === c ? '#fff' : 'transparent',
                  color: currency === c ? 'var(--blue-bright)' : '#fff',
                }}
              >
                {c === 'INR' ? '₹ INR' : c === 'USD' ? '$ USD' : '£ GBP'}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="sub-sec-pale" data-nav-light>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 22 }}>
            {PRICING_TIERS.map((tier, idx) => (
              <article
                id={tier.name.toLowerCase()}
                key={tier.name}
                style={{
                  background: idx === 1 ? 'var(--navy-2)' : '#fff',
                  color: idx === 1 ? '#fff' : 'var(--black)',
                  border: idx === 1 ? '1px solid var(--navy-2)' : '1px solid var(--rule-l)',
                  padding: 36,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <span
                  style={{
                    alignSelf: 'flex-start',
                    padding: '5px 10px',
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    background: idx === 1 ? 'var(--orange)' : 'var(--pale-hov)',
                    color: idx === 1 ? '#fff' : 'var(--blue-bright)',
                    marginBottom: 18,
                  }}
                >
                  {tier.badge}
                </span>
                <h2 className="h3" style={{ marginBottom: 6 }}>{tier.name}</h2>
                <p style={{ margin: '0 0 22px', fontSize: 14, opacity: 0.78 }}>{tier.subtitle}</p>
                <div style={{ fontFamily: 'var(--fd)', fontSize: 32, fontWeight: 600, letterSpacing: '-0.02em', marginBottom: 24 }}>
                  {getPrice(tier)}
                </div>

                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 30px', display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                  {tier.features.map((f) => (
                    <li key={f} style={{ display: 'flex', gap: 10, fontSize: 14.5, lineHeight: 1.5 }}>
                      <CheckCircle2
                        size={17}
                        style={{ color: idx === 1 ? 'var(--ok)' : 'var(--ok-dark)', flexShrink: 0, marginTop: 3 }}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={idx === 1 ? 'btn-primary' : 'btn-outline-blue'}
                  style={{ justifyContent: 'center' }}
                >
                  {tier.cta} <ArrowRight size={15} />
                </a>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 22, fontSize: 13.5, color: 'var(--ink-3)' }}>
            Final fee depends on headcount, in-scope applications, and audit body / CPA attestation selection.
            Use our <Link to="/tools?tool=estimator" style={{ color: 'var(--blue-bright)', fontWeight: 600 }}>Cost Estimator</Link> for an instant ballpark range.
          </p>
        </div>
      </section>

      <ContactSection />
    </main>
  );
};
