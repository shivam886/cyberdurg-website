import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { ContactSection } from '../components/ContactSection';

export const ContactPage: React.FC = () => (
  <main>
    <section className="page-hero" style={{ paddingBottom: 48 }}>
      <div className="wrap">
        <div className="breadcrumb">
          <Link to="/">Home</Link> / <span>Contact</span>
        </div>
        <div className="eyebrow" style={{ color: 'var(--ok)' }}>
          <span className="eyebrow-dot" /> 24-HOUR AUDITOR RESPONSE
        </div>
        <h1>Talk directly with a CyberDurg security specialist.</h1>
        <p>
          Reach us by phone, WhatsApp, email, or schedule a free 30-minute scoping call directly below.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, marginTop: 32 }}>
          <a href={`tel:${BRAND.phoneHref}`} className="channel-pill" style={{ padding: 18 }}>
            <Phone size={18} style={{ color: 'var(--ok)' }} />
            <div>
              <div style={{ fontSize: 11, opacity: 0.72, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Call</div>
              <div>{BRAND.phoneDisplay}</div>
            </div>
          </a>
          <a href={BRAND.whatsappHref} target="_blank" rel="noreferrer" className="channel-pill" style={{ padding: 18 }}>
            <MessageCircle size={18} style={{ color: 'var(--ok)' }} />
            <div>
              <div style={{ fontSize: 11, opacity: 0.72, textTransform: 'uppercase', letterSpacing: '0.08em' }}>WhatsApp</div>
              <div>{BRAND.phoneDisplay}</div>
            </div>
          </a>
          <a href={`mailto:${BRAND.email}`} className="channel-pill" style={{ padding: 18 }}>
            <Mail size={18} style={{ color: 'var(--ok)' }} />
            <div>
              <div style={{ fontSize: 11, opacity: 0.72, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Email</div>
              <div>{BRAND.email}</div>
            </div>
          </a>
          <div className="channel-pill" style={{ padding: 18 }}>
            <MapPin size={18} style={{ color: 'var(--ok)', flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 11, opacity: 0.72, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Office</div>
              <div style={{ fontSize: 13 }}>{BRAND.shortAddress}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <ContactSection />
  </main>
);
