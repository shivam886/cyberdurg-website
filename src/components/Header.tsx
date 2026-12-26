import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BRAND, FRAMEWORKS, SERVICES } from '../data/siteData';

type MenuKey = 'solutions' | 'services' | 'resources' | null;

export const CyberDurgMark: React.FC<{ size?: number; inverted?: boolean }> = ({
  size = 34,
  inverted = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M47 18.5C43.2 14.5 37.9 12 32 12C21.5 12 13 20.5 13 31C13 41.5 21.5 50 32 50C37.9 50 43.2 47.5 47 43.5"
      stroke={inverted ? '#FFFFFF' : '#044AB3'}
      strokeWidth="4.2"
      strokeLinecap="round"
    />
    <path
      d="M41.5 22.5C39 19.7 35.7 18 32 18C24.8 18 19 23.8 19 31C19 38.2 24.8 44 32 44C35.7 44 39 42.3 41.5 39.5"
      stroke={inverted ? '#FFFFFF' : '#044AB3'}
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <path
      d="M27.5 23.5H32.5C36.8 23.5 40 26.7 40 31C40 35.3 36.8 38.5 32.5 38.5H27.5V23.5Z"
      stroke={inverted ? '#29DDA4' : '#FB4A02'}
      strokeWidth="3.6"
      strokeLinejoin="round"
    />
    <line x1="6" y1="21" x2="15" y2="21" stroke={inverted ? '#FFFFFF' : '#044AB3'} strokeWidth="2.8" />
    <circle cx="5" cy="21" r="2.6" stroke={inverted ? '#FFFFFF' : '#044AB3'} strokeWidth="2" />
    <line x1="4" y1="31" x2="13" y2="31" stroke={inverted ? '#FFFFFF' : '#044AB3'} strokeWidth="2.8" />
    <circle cx="3" cy="31" r="2.6" stroke={inverted ? '#FFFFFF' : '#044AB3'} strokeWidth="2" />
    <line x1="6" y1="41" x2="15" y2="41" stroke={inverted ? '#FFFFFF' : '#044AB3'} strokeWidth="2.8" />
    <circle cx="5" cy="41" r="2.6" stroke={inverted ? '#FFFFFF' : '#044AB3'} strokeWidth="2" />
  </svg>
);

export const Header: React.FC = () => {
  const location = useLocation();
  const [navTheme, setNavTheme] = useState<'top' | 'scrolled-dark' | 'scrolled-light'>('top');
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setOpenMenu(null);
    setDrawerOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 40) {
        setNavTheme('top');
        return;
      }
      const lightSections = Array.from(document.querySelectorAll('[data-nav-light]'));
      const checkY = 64;
      const onLight = lightSections.some((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top <= checkY && rect.bottom >= checkY;
      });
      setNavTheme(onLight ? 'scrolled-light' : 'scrolled-dark');
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  const isInverted = navTheme !== 'scrolled-light';

  const closeAll = () => {
    setOpenMenu(null);
    setDrawerOpen(false);
  };

  return (
    <>
      <header
        className={`cd-nav ${navTheme !== 'top' ? navTheme : ''}`}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <Link to="/" className="cd-nav-brand" onClick={closeAll}>
          <CyberDurgMark size={34} inverted={isInverted} />
          <span>{BRAND.name.toUpperCase()}</span>
        </Link>

        <nav className="cd-nav-pill" aria-label="Main navigation">
          <div className="cd-nav-pill-item" onMouseEnter={() => setOpenMenu('solutions')}>
            <button
              type="button"
              className={`cd-nav-pill-btn ${openMenu === 'solutions' || location.pathname.startsWith('/frameworks') ? 'active' : ''}`}
              onClick={() => setOpenMenu(openMenu === 'solutions' ? null : 'solutions')}
            >
              Solutions <ChevronDown size={14} />
            </button>
          </div>
          <div className="cd-nav-pill-item" onMouseEnter={() => setOpenMenu('services')}>
            <button
              type="button"
              className={`cd-nav-pill-btn ${openMenu === 'services' || location.pathname.startsWith('/services') ? 'active' : ''}`}
              onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
            >
              Services <ChevronDown size={14} />
            </button>
          </div>
          <div className="cd-nav-pill-item" onMouseEnter={() => setOpenMenu('resources')}>
            <button
              type="button"
              className={`cd-nav-pill-btn ${openMenu === 'resources' || location.pathname.startsWith('/resources') || location.pathname.startsWith('/tools') || location.pathname.startsWith('/podcast') ? 'active' : ''}`}
              onClick={() => setOpenMenu(openMenu === 'resources' ? null : 'resources')}
            >
              Resources <ChevronDown size={14} />
            </button>
          </div>
          <Link
            to="/about"
            className={`cd-nav-pill-link ${location.pathname === '/about' ? 'active' : ''}`}
            onMouseEnter={() => setOpenMenu(null)}
          >
            About
          </Link>
          <Link
            to="/pricing"
            className={`cd-nav-pill-link ${location.pathname === '/pricing' ? 'active' : ''}`}
            onMouseEnter={() => setOpenMenu(null)}
          >
            Pricing
          </Link>
        </nav>

        <div className="cd-nav-actions">
          <Link to="/contact" className="cd-nav-cta">
            Book a free 30-min call <ArrowRight size={15} />
          </Link>
          <button
            type="button"
            className="cd-mobile-btn"
            aria-label="Open menu"
            onClick={() => setDrawerOpen(true)}
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {/* Mega Dropdowns */}
      {openMenu === 'solutions' && (
        <div
          className="cd-mega"
          onMouseEnter={() => setOpenMenu('solutions')}
          onMouseLeave={() => setOpenMenu(null)}
        >
          <div className="cd-mega-head">
            <div>
              <h4>Frameworks &amp; Compliance</h4>
              <p>Certification programs run end to end, coordinated to decision.</p>
            </div>
            <Link to="/frameworks" className="arrow-link" style={{ color: 'var(--blue-bright)' }} onClick={closeAll}>
              All 20+ frameworks <ArrowRight size={15} />
            </Link>
          </div>
          <div className="cd-mega-grid">
            {FRAMEWORKS.slice(0, 12).map((fw) => (
              <Link key={fw.slug} to={`/frameworks/${fw.slug}`} className="cd-mega-item" onClick={closeAll}>
                <strong>{fw.name}</strong>
                <span>{fw.badge}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {openMenu === 'services' && (
        <div
          className="cd-mega"
          onMouseEnter={() => setOpenMenu('services')}
          onMouseLeave={() => setOpenMenu(null)}
        >
          <div className="cd-mega-head">
            <div>
              <h4>Auditor-Led Services &amp; Digital Defense</h4>
              <p>Manual penetration testing, CERT-In audits, cloud defense, vCISO &amp; training.</p>
            </div>
            <Link to="/services" className="arrow-link" style={{ color: 'var(--blue-bright)' }} onClick={closeAll}>
              View all services <ArrowRight size={15} />
            </Link>
          </div>
          <div className="cd-mega-grid">
            {SERVICES.slice(0, 12).map((svc) => (
              <Link key={svc.slug} to={`/services/${svc.slug}`} className="cd-mega-item" onClick={closeAll}>
                <strong>{svc.title}</strong>
                <span>{svc.outputLabel}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {openMenu === 'resources' && (
        <div
          className="cd-mega"
          style={{ width: 'min(780px, calc(100vw - 48px))' }}
          onMouseEnter={() => setOpenMenu('resources')}
          onMouseLeave={() => setOpenMenu(null)}
        >
          <div className="cd-mega-head">
            <div>
              <h4>Resources, Tools &amp; Podcast</h4>
              <p>Checklists, interactive calculators, case studies &amp; CyberDurg podcast.</p>
            </div>
            <Link to="/resources" className="arrow-link" style={{ color: 'var(--blue-bright)' }} onClick={closeAll}>
              Explore hub <ArrowRight size={15} />
            </Link>
          </div>
          <div className="cd-mega-grid cd-mega-grid-3">
            <Link to="/tools" className="cd-mega-item" onClick={closeAll}>
              <strong>Free Compliance Tools</strong>
              <span>Cost estimator, selector, DPDP check &amp; quiz</span>
            </Link>
            <Link to="/resources?tab=guides" className="cd-mega-item" onClick={closeAll}>
              <strong>Guides &amp; Checklists</strong>
              <span>ISO 27001, SOC 2, DPDP &amp; ISO 42001</span>
            </Link>
            <Link to="/podcast" className="cd-mega-item" onClick={closeAll}>
              <strong>CyberDurg Podcast</strong>
              <span>Ethical hacking, phishing &amp; incident response</span>
            </Link>
            <Link to="/resources?tab=glossary" className="cd-mega-item" onClick={closeAll}>
              <strong>Compliance Glossary</strong>
              <span>Searchable security &amp; audit terms</span>
            </Link>
            <Link to="/case-studies" className="cd-mega-item" onClick={closeAll}>
              <strong>Client Stories</strong>
              <span>How teams reached audit readiness fast</span>
            </Link>
            <Link to="/pricing" className="cd-mega-item" onClick={closeAll}>
              <strong>Transparent Pricing</strong>
              <span>Fixed-fee scopes · ₹0 platform lock-in</span>
            </Link>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="cd-drawer" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <div className="cd-drawer-top">
            <Link to="/" className="cd-nav-brand" onClick={closeAll}>
              <CyberDurgMark size={30} inverted />
              <span>{BRAND.name.toUpperCase()}</span>
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                width: 40,
                height: 40,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={20} />
            </button>
          </div>

          <div className="cd-drawer-section">
            <div className="cd-drawer-label">Solutions &amp; Frameworks</div>
            <div className="cd-drawer-links">
              <Link to="/frameworks/soc-2" onClick={closeAll}>SOC 2</Link>
              <Link to="/frameworks/iso-27001" onClick={closeAll}>ISO 27001</Link>
              <Link to="/frameworks/dpdp" onClick={closeAll}>DPDP Act</Link>
              <Link to="/frameworks/iso-42001" onClick={closeAll}>ISO 42001</Link>
              <Link to="/frameworks/hipaa" onClick={closeAll}>HIPAA</Link>
              <Link to="/frameworks" onClick={closeAll}>All 20+ →</Link>
            </div>
          </div>

          <div className="cd-drawer-section">
            <div className="cd-drawer-label">Services</div>
            <div className="cd-drawer-links">
              <Link to="/services/vapt" onClick={closeAll}>VAPT Testing</Link>
              <Link to="/services/cert-in-audit" onClick={closeAll}>CERT-In Audits</Link>
              <Link to="/services/cloud-security" onClick={closeAll}>Cloud Security</Link>
              <Link to="/services/vciso" onClick={closeAll}>vCISO &amp; vDPO</Link>
              <Link to="/services/network-security" onClick={closeAll}>Network Security</Link>
              <Link to="/services" onClick={closeAll}>All Services →</Link>
            </div>
          </div>

          <div className="cd-drawer-section">
            <div className="cd-drawer-label">Explore</div>
            <div className="cd-drawer-links">
              <Link to="/tools" onClick={closeAll}>Free Tools</Link>
              <Link to="/pricing" onClick={closeAll}>Pricing</Link>
              <Link to="/case-studies" onClick={closeAll}>Case Studies</Link>
              <Link to="/podcast" onClick={closeAll}>Podcast</Link>
              <Link to="/resources" onClick={closeAll}>Resources</Link>
              <Link to="/about" onClick={closeAll}>About</Link>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 'auto' }}>
            <Link to="/contact" className="btn-primary" style={{ justifyContent: 'center' }} onClick={closeAll}>
              Book a free 30-min call <ArrowRight size={16} />
            </Link>
            <a href={`tel:${BRAND.phoneHref}`} className="btn-outline-light" style={{ justifyContent: 'center' }}>
              Call {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </>
  );
};
