import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, MapPin, MessageCircle, Phone, Twitter } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { CyberDurgMark } from './Header';

export const Footer: React.FC = () => {
  const ghostRef = useRef<HTMLDivElement>(null);
  const litRef = useRef<HTMLSpanElement>(null);

  const onGhostMove = (e: React.MouseEvent<HTMLElement>) => {
    const gw = ghostRef.current;
    const lit = litRef.current;
    if (!gw || !lit) return;
    const rect = gw.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const mask = `radial-gradient(circle 420px at ${x}px ${y}px, rgba(0,0,0,0.95), rgba(0,0,0,0.34) 55%, transparent 78%)`;
    lit.style.maskImage = mask;
    lit.style.webkitMaskImage = mask;
    gw.classList.add('lit');
  };

  const onGhostLeave = () => {
    ghostRef.current?.classList.remove('lit');
  };

  return (
    <>
      {/* Exact TCSA Ghost Watermark with Cursor-Lit Radial Mask */}
      <section
        className="ghost"
        aria-hidden="true"
        onMouseMove={onGhostMove}
        onMouseLeave={onGhostLeave}
      >
        <div className="gw" ref={ghostRef}>
          <span className="gw-base">CyberDurg</span>
          <span className="gw-lit" ref={litRef}>CyberDurg</span>
        </div>
      </section>

      <footer className="cd-footer">
        <div className="wrap">
          <div className="ft-grid">
            <div className="ft-brand-col">
              <Link to="/" className="cd-nav-brand" style={{ color: '#fff', display: 'inline-flex' }}>
                <CyberDurgMark size={32} inverted />
                <span>{BRAND.name.toUpperCase()}</span>
              </Link>
              <p>
                Digital Defense &amp; auditor-led compliance consulting for {BRAND.regions}.
              </p>
              <div className="ft-contact-list">
                <span style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <MapPin size={15} style={{ flexShrink: 0, marginTop: 2, color: 'var(--ok)' }} />
                  <span>{BRAND.address}</span>
                </span>
                <a href={`mailto:${BRAND.email}`} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <Mail size={15} style={{ color: 'var(--ok)' }} />
                  <span>{BRAND.email}</span>
                </a>
                <a href={`tel:${BRAND.phoneHref}`} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <Phone size={15} style={{ color: 'var(--ok)' }} />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'flex', gap: 8, alignItems: 'center' }}
                >
                  <MessageCircle size={15} style={{ color: 'var(--ok)' }} />
                  <span>WhatsApp {BRAND.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="ft-col">
              <h4>Frameworks</h4>
              <ul>
                <li><Link to="/frameworks/iso-27001">ISO 27001</Link></li>
                <li><Link to="/frameworks/iso-27701">ISO 27701</Link></li>
                <li><Link to="/frameworks/iso-42001">ISO 42001 (AI)</Link></li>
                <li><Link to="/frameworks/iso-22301">ISO 22301</Link></li>
                <li><Link to="/frameworks/soc-2">SOC 2</Link></li>
                <li><Link to="/frameworks/soc-1">SOC 1</Link></li>
                <li><Link to="/frameworks/dpdp">DPDP Act</Link></li>
                <li><Link to="/frameworks/gdpr">GDPR</Link></li>
                <li><Link to="/frameworks/hipaa">HIPAA</Link></li>
                <li><Link to="/frameworks/pci-dss">PCI DSS</Link></li>
                <li><Link to="/frameworks/pdpl">PDPL (KSA &amp; UAE)</Link></li>
              </ul>
            </div>

            <div className="ft-col">
              <h4>Services</h4>
              <ul>
                <li><Link to="/services/vapt">VAPT Testing</Link></li>
                <li><Link to="/services/application-pt">Application PT</Link></li>
                <li><Link to="/services/ai-red-teaming">AI Red Teaming</Link></li>
                <li><Link to="/services/secure-code-review">Secure Code Review</Link></li>
                <li><Link to="/services/cert-in-audit">CERT-In Audits</Link></li>
                <li><Link to="/services/cloud-security">Cloud Security</Link></li>
                <li><Link to="/services/network-security">Network Security</Link></li>
                <li><Link to="/services/mobile-security">Mobile Security</Link></li>
                <li><Link to="/services/iot-security">IoT Security</Link></li>
                <li><Link to="/services/vciso">vCISO &amp; vDPO</Link></li>
                <li><Link to="/services/security-training">Security Training</Link></li>
              </ul>
            </div>

            <div className="ft-col">
              <h4>Company</h4>
              <ul>
                <li><Link to="/about">About CyberDurg</Link></li>
                <li><Link to="/pricing">Pricing &amp; Packages</Link></li>
                <li><Link to="/pricing#startup">For Startups</Link></li>
                <li><Link to="/pricing#growth">For Growth</Link></li>
                <li><Link to="/pricing#enterprise">For Enterprises</Link></li>
                <li><Link to="/case-studies">Case Studies</Link></li>
                <li><Link to="/frameworks">All 20+ Frameworks</Link></li>
                <li><Link to="/contact">Contact Us</Link></li>
              </ul>
            </div>

            <div className="ft-col">
              <h4>Resources</h4>
              <ul>
                <li><Link to="/resources">Guides &amp; Insights</Link></li>
                <li><Link to="/resources?tab=glossary">Compliance Glossary</Link></li>
                <li><Link to="/podcast">Podcast &amp; Videos</Link></li>
                <li><Link to="/resources?tab=guides">ISO 27001 Checklist</Link></li>
                <li><Link to="/resources?tab=guides">SOC 2 Guide</Link></li>
                <li><Link to="/resources?tab=guides">DPDP Template</Link></li>
                <li><Link to="/resources?tab=guides">ISO 42001 Explained</Link></li>
              </ul>
            </div>

            <div className="ft-col">
              <h4>Free Tools</h4>
              <ul>
                <li><Link to="/tools?tool=estimator">Cost Estimator</Link></li>
                <li><Link to="/tools?tool=selector">Framework Selector</Link></li>
                <li><Link to="/tools?tool=dpdp">DPDP Applicability</Link></li>
                <li><Link to="/tools?tool=quiz">SOC 2 Quiz &amp; Sim</Link></li>
                <li><Link to="/contact">Book 30-min Call</Link></li>
              </ul>
            </div>
          </div>

          <div className="ft-bottom">
            <div>
              © {new Date().getFullYear()} {BRAND.name} · {BRAND.tagline}. All rights reserved.
            </div>
            <div className="ft-legal">
              <Link to="/about">Privacy</Link>
              <Link to="/about">Terms</Link>
              <Link to="/about">Cookies</Link>
              <div className="ft-socials" aria-label="Social media links">
                <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter / X">
                  <Twitter size={15} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin size={15} />
                </a>
                <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <a
        href={BRAND.whatsappHref}
        target="_blank"
        rel="noreferrer"
        className="wa-float"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={19} />
        <span>WhatsApp</span>
      </a>
    </>
  );
};
