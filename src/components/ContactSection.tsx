import React, { useMemo, useState } from 'react';
import { ArrowRight, CalendarCheck2, CheckCircle2, Clock, Mail, MessageCircle, Phone } from 'lucide-react';
import { BRAND, CONTACT_TOPICS } from '../data/siteData';

const TIME_SLOTS = [
  '10:00 AM IST',
  '11:30 AM IST',
  '02:00 PM IST',
  '03:30 PM IST',
  '05:00 PM IST',
  '06:30 PM IST',
];

function getUpcomingDays() {
  const days: { key: string; day: string; date: string }[] = [];
  const d = new Date();
  let added = 0;
  while (added < 4) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) {
      days.push({
        key: d.toISOString().slice(0, 10),
        day: d.toLocaleDateString('en-IN', { weekday: 'short' }),
        date: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
      });
      added++;
    }
  }
  return days;
}

export const ContactSection: React.FC<{ preselectedTopic?: string }> = ({ preselectedTopic }) => {
  const days = useMemo(() => getUpcomingDays(), []);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [topics, setTopics] = useState<string[]>(preselectedTopic ? [preselectedTopic] : []);
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Scheduler state
  const [selectedDay, setSelectedDay] = useState(days[0].key);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[1]);
  const [callEmail, setCallEmail] = useState('');
  const [callBooked, setCallBooked] = useState(false);

  const toggleTopic = (t: string) => {
    setTopics((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !mobile.trim()) {
      setFormError('Please fill in your full name, work email, and mobile number.');
      return;
    }
    if (topics.length === 0) {
      setFormError('Please select at least one framework or service topic.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  const mailtoUrl = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `CyberDurg Enquiry: ${topics.join(', ') || 'Compliance & Security'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nCompany: ${company}\nMobile: ${mobile}\nTopics: ${topics.join(', ')}\n\n${message}`
  )}`;

  const handleBookCall = (e: React.FormEvent) => {
    e.preventDefault();
    if (!callEmail.trim()) return;
    setCallBooked(true);
  };

  const selectedDayObj = days.find((d) => d.key === selectedDay);

  return (
    <section className="contact-sec" id="contact">
      <div className="wrap">
        <div className="eyebrow" style={{ color: 'var(--ok)' }}>
          <span className="eyebrow-dot" /> LET&apos;S WORK
        </div>
        <h2 className="h2">Let&apos;s connect.</h2>
        <p className="lead" style={{ marginTop: 14, color: 'rgba(255,255,255,0.86)', maxWidth: 620 }}>
          A senior CyberDurg auditor replies within 24 hours — with clear scope, timeline, and fixed-fee estimate.
        </p>

        <div className="contact-channels">
          <a href={`tel:${BRAND.phoneHref}`} className="channel-pill">
            <Phone size={16} style={{ color: 'var(--ok)' }} />
            Call {BRAND.phoneDisplay}
          </a>
          <a href={BRAND.whatsappHref} target="_blank" rel="noreferrer" className="channel-pill">
            <MessageCircle size={16} style={{ color: 'var(--ok)' }} />
            WhatsApp {BRAND.phoneDisplay}
          </a>
          <a href={`mailto:${BRAND.email}`} className="channel-pill">
            <Mail size={16} style={{ color: 'var(--ok)' }} />
            {BRAND.email}
          </a>
        </div>

        <div className="contact-grid">
          {/* Requirement Form */}
          <div className="form-panel">
            <h3 className="h3" style={{ color: 'var(--navy-2)' }}>Send us your requirement.</h3>

            {submitted ? (
              <div className="success-box" style={{ marginTop: 22 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: 17, marginBottom: 8 }}>
                  <CheckCircle2 size={22} /> Requirement received!
                </div>
                <p style={{ margin: '0 0 16px', fontSize: 14.5, lineHeight: 1.55 }}>
                  Thank you, <strong>{name}</strong>. We logged your enquiry for{' '}
                  <strong>{topics.join(', ')}</strong>. A CyberDurg lead auditor will respond to{' '}
                  <strong>{email}</strong> within 24 hours.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <a href={mailtoUrl} className="btn-primary" style={{ fontSize: 13.5, padding: '10px 16px' }}>
                    Send via Email Client <ArrowRight size={14} />
                  </a>
                  <button
                    type="button"
                    className="btn-outline-blue"
                    style={{ fontSize: 13.5, padding: '10px 16px' }}
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMobile('');
                      setCompany('');
                      setMessage('');
                      setTopics([]);
                    }}
                  >
                    Submit another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-step-label">
                  <span className="form-step-num">01</span> Your details
                </div>
                <div className="form-row-2">
                  <div className="field">
                    <label htmlFor="cd-name">Full name *</label>
                    <input
                      id="cd-name"
                      type="text"
                      placeholder="Your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="cd-email">Work e-mail *</label>
                    <input
                      id="cd-email"
                      type="email"
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="form-row-2">
                  <div className="field">
                    <label htmlFor="cd-mobile">Mobile *</label>
                    <input
                      id="cd-mobile"
                      type="tel"
                      placeholder="+91 98XXXXXXXX"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="cd-company">Company (optional)</label>
                    <input
                      id="cd-company"
                      type="text"
                      placeholder="Company name"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-step-label">
                  <span className="form-step-num">02</span> What is it about? *
                </div>
                <p style={{ margin: '0 0 10px', fontSize: 12.5, color: 'var(--ink-3)' }}>
                  Tick everything that applies so the right specialist replies.
                </p>
                <div className="chip-picker" role="group" aria-label="Enquiry topics">
                  {CONTACT_TOPICS.map((t) => (
                    <button
                      type="button"
                      key={t}
                      className={`topic-chip ${topics.includes(t) ? 'selected' : ''}`}
                      onClick={() => toggleTopic(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="field" style={{ marginTop: 14 }}>
                  <label htmlFor="cd-msg">Message (optional)</label>
                  <textarea
                    id="cd-msg"
                    rows={3}
                    placeholder="Share your deadline, team size, or target audit window..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                {formError && (
                  <p style={{ color: 'var(--crimson)', fontSize: 13.5, fontWeight: 600, margin: '8px 0 12px' }}>
                    {formError}
                  </p>
                )}

                <div className="form-step-label" style={{ marginBottom: 10 }}>
                  <span className="form-step-num">03</span> Send
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Send · reply within 24 hours <ArrowRight size={16} />
                </button>
                <p style={{ margin: '12px 0 0', fontSize: 12, color: 'var(--ink-3)' }}>
                  We use these details only to reply to your enquiry. Direct inbox: {BRAND.email}.
                </p>
              </form>
            )}
          </div>

          {/* 30-Min Scoping Call Scheduler */}
          <div className="call-panel">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--ok)', fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
              <Clock size={14} /> Free 30-min Scoping Call
            </div>
            <h3 className="h3" style={{ color: '#fff', marginBottom: 10 }}>
              Book a free 30-min call
            </h3>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(255,255,255,0.82)' }}>
              Thirty minutes with a senior lead auditor — no sales rep. You leave with the right framework, scope, and a fixed fee in writing.
            </p>

            {callBooked ? (
              <div className="success-box-dark" style={{ marginTop: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9, fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
                  <CalendarCheck2 size={20} style={{ color: 'var(--ok)' }} /> Slot requested!
                </div>
                <p style={{ margin: '0 0 16px', fontSize: 14, color: 'rgba(255,255,255,0.88)', lineHeight: 1.55 }}>
                  Requested <strong>{selectedDayObj?.day}, {selectedDayObj?.date}</strong> at{' '}
                  <strong>{selectedSlot}</strong>. Invite confirmation will be sent to{' '}
                  <strong>{callEmail}</strong>.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <a
                    href={`${BRAND.whatsappHref}?text=${encodeURIComponent(
                      `Hi CyberDurg, I'd like to confirm a 30-min scoping call on ${selectedDayObj?.day} ${selectedDayObj?.date} at ${selectedSlot} (${callEmail}).`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-white"
                    style={{ fontSize: 13.5, padding: '10px 16px' }}
                  >
                    Confirm on WhatsApp <ArrowRight size={14} />
                  </a>
                  <button
                    type="button"
                    className="btn-outline-light"
                    style={{ fontSize: 13, padding: '10px 14px' }}
                    onClick={() => setCallBooked(false)}
                  >
                    Change slot
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookCall}>
                <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginTop: 22 }}>
                  Pick a date
                </div>
                <div className="slot-dates">
                  {days.map((d) => (
                    <button
                      type="button"
                      key={d.key}
                      className={`slot-date-btn ${selectedDay === d.key ? 'selected' : ''}`}
                      onClick={() => setSelectedDay(d.key)}
                    >
                      <strong>{d.day}</strong>
                      <span>{d.date}</span>
                    </button>
                  ))}
                </div>

                <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>
                  Pick a time slot
                </div>
                <div className="slot-times" style={{ marginTop: 10 }}>
                  {TIME_SLOTS.map((slot) => (
                    <button
                      type="button"
                      key={slot}
                      className={`slot-time-btn ${selectedSlot === slot ? 'selected' : ''}`}
                      onClick={() => setSelectedSlot(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>

                <div className="field">
                  <label htmlFor="cd-call-email" style={{ color: 'rgba(255,255,255,0.86)' }}>
                    Your work e-mail *
                  </label>
                  <input
                    id="cd-call-email"
                    type="email"
                    placeholder="you@company.com"
                    value={callEmail}
                    onChange={(e) => setCallEmail(e.target.value)}
                    required
                    style={{
                      background: 'rgba(255,255,255,0.08)',
                      borderColor: 'rgba(255,255,255,0.22)',
                      color: '#fff',
                    }}
                  />
                </div>

                <button type="submit" className="btn-white" style={{ width: '100%', justifyContent: 'center', marginTop: 6 }}>
                  Request {selectedSlot} Call <ArrowRight size={16} />
                </button>
              </form>
            )}

            <div style={{ borderTop: '1px solid var(--rule-d)', marginTop: 26, paddingTop: 18, fontSize: 13, color: 'rgba(255,255,255,0.72)' }}>
              <strong style={{ color: '#fff', display: 'block', marginBottom: 4 }}>CyberDurg Headquarters</strong>
              {BRAND.address}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
