import { useState } from 'react';
import { BRANDS, ORG_INFO } from '../data/brands';
import { IconArrowRight, IconArrowUpRight } from '../components/Icons';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brandTarget, setBrandTarget] = useState('VYRAA ORG (General)');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="page-fade">
      {/* Header */}
      <section
        style={{
          paddingTop: 'var(--space-page-header-top)',
          paddingBottom: 'var(--space-page-header-bottom)',
          background:
            'radial-gradient(circle at 82% 20%, var(--color-hero-glow), transparent 46%), var(--color-bg-alt)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div className="container">
          <span className="eyebrow" style={{ marginBottom: 'var(--space-sm)' }}>
            Contact Us
          </span>
          <h1
            style={{
              fontSize: 'var(--text-h1-page)',
              lineHeight: 'var(--leading-tight)',
              margin: '0 0 var(--space-md)',
            }}
          >
            Connect With{' '}
            <span
              style={{
                fontStyle: 'italic',
                fontWeight: 'var(--weight-regular)',
                color: 'var(--color-gold-deep)',
              }}
            >
              VYRAAA
            </span>{' '}
            &amp; Our Houses
          </h1>
          <p
            style={{
              fontSize: 'var(--text-md)',
              color: 'var(--color-text-body)',
              maxWidth: '660px',
              lineHeight: 'var(--leading-relaxed)',
            }}
          >
            Whether you have a partnership inquiry for {ORG_INFO.legalName} or need product support
            for Uvelsa, VYRAAA, Worio, or Wilsora, our dedicated teams are ready to assist.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section style={{ paddingBlock: 'var(--space-section-y-compact)' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: 'var(--space-grid-gap-lg)',
              alignItems: 'start',
            }}
          >
            {/* Inquiry Form */}
            <div
              style={{
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                padding: 'var(--space-card-pad-lg)',
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              <h2 style={{ fontSize: 'var(--text-h2-card)', margin: '0 0 var(--space-xs)' }}>
                Send an Inquiry
              </h2>
              <p
                style={{
                  fontSize: 'var(--text-base)',
                  color: 'var(--color-text-muted)',
                  marginBottom: 'var(--space-lg)',
                }}
              >
                Select the brand your message relates to and we will route it to the right desk.
              </p>

              {submitted ? (
                <div
                  style={{
                    backgroundColor: 'var(--color-bg-alt)',
                    border: '1px solid var(--color-gold)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--space-card-pad)',
                  }}
                >
                  <h3 style={{ fontSize: 'var(--text-lg)', margin: '0 0 var(--space-xs)' }}>
                    Thank you, {name}
                  </h3>
                  <p
                    style={{
                      fontSize: 'var(--text-base)',
                      color: 'var(--color-text-body)',
                      lineHeight: 'var(--leading-normal)',
                      marginBottom: 'var(--space-md)',
                    }}
                  >
                    Your inquiry for <strong>{brandTarget}</strong> has been recorded. For urgent
                    order assistance, you can also email the brand support desk directly from the
                    directory on this page.
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 'var(--space-md)' }}>
                  <div>
                    <label htmlFor="contact-name" style={labelStyle}>
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" style={labelStyle}>
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-brand" style={labelStyle}>
                      Brand / Department
                    </label>
                    <select
                      id="contact-brand"
                      value={brandTarget}
                      onChange={(e) => setBrandTarget(e.target.value)}
                      style={inputStyle}
                    >
                      <option value="VYRAA ORG (General)">
                        VYRAA ORG (General &amp; Partnerships)
                      </option>
                      {BRANDS.map((b) => (
                        <option key={b.id} value={`${b.name} (${b.domainLabel})`}>
                          {b.name} — {b.sector}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" style={labelStyle}>
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we help you?"
                      style={{ ...inputStyle, resize: 'vertical' }}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ justifySelf: 'start' }}>
                    <span>Submit Message</span>
                    <IconArrowRight size={14} />
                  </button>
                </form>
              )}
            </div>

            {/* Direct Support Directory */}
            <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
              <div
                style={{
                  background:
                    'radial-gradient(circle at 85% 20%, var(--color-studio-glow), transparent 48%), var(--color-surface-dark)',
                  color: 'var(--color-text-on-dark)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--space-card-pad)',
                }}
              >
                <span
                  style={{
                    fontSize: 'var(--text-xxs)',
                    letterSpacing: 'var(--tracking-widest)',
                    textTransform: 'uppercase',
                    color: 'var(--color-gold)',
                    fontWeight: 'var(--weight-semibold)',
                  }}
                >
                  Parent Organization
                </span>
                <h2
                  style={{
                    color: 'var(--color-text-on-dark)',
                    fontSize: 'var(--text-h3)',
                    margin: 'var(--space-xs) 0 var(--space-sm)',
                  }}
                >
                  {ORG_INFO.legalName}
                </h2>
                <div
                  style={{
                    display: 'grid',
                    gap: 'var(--space-xs)',
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-text-on-dark-muted)',
                  }}
                >
                  <a href={`mailto:${ORG_INFO.primaryEmail}`}>{ORG_INFO.primaryEmail}</a>
                  <a href={`tel:${ORG_INFO.primaryPhone.replace(/\s+/g, '')}`}>
                    {ORG_INFO.primaryPhone}
                  </a>
                  <a
                    href={ORG_INFO.twitterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: 'var(--color-gold)',
                      marginTop: 'var(--space-xxs)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <span>Follow @vyraaa_official on X</span>
                    <IconArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              {BRANDS.map((brand) => (
                <div
                  key={brand.id}
                  className="value-card"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--space-card-pad)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 'var(--space-sm)',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: 'var(--text-xxs)',
                        fontWeight: 'var(--weight-semibold)',
                        letterSpacing: 'var(--tracking-wider)',
                        textTransform: 'uppercase',
                        color: 'var(--color-gold-deep)',
                      }}
                    >
                      <span
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: 'var(--radius-pill)',
                          backgroundColor: brand.accentColor,
                        }}
                      />
                      <span>{brand.name} Support</span>
                    </div>
                    <div style={{ fontSize: 'var(--text-base)', marginTop: 'var(--space-xxs)' }}>
                      <a
                        href={`mailto:${brand.supportEmail}`}
                        style={{ color: 'var(--color-text-heading)' }}
                      >
                        {brand.supportEmail}
                      </a>
                    </div>
                    <div
                      style={{
                        fontSize: 'var(--text-sm)',
                        color: 'var(--color-text-muted)',
                        marginTop: '2px',
                      }}
                    >
                      <a href={`tel:${brand.supportPhone.replace(/\s+/g, '')}`}>
                        {brand.supportPhone}
                      </a>
                    </div>
                  </div>
                  <a
                    href={brand.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                    style={{ padding: '8px 16px', fontSize: 'var(--text-xs)' }}
                  >
                    <span>{brand.domainLabel}</span>
                    <IconArrowUpRight size={13} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 'var(--text-xs)',
  fontWeight: 'var(--weight-semibold)',
  letterSpacing: 'var(--tracking-wide)',
  textTransform: 'uppercase',
  color: 'var(--color-text-muted)',
  marginBottom: 'var(--space-xs)',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: 'var(--space-sm) var(--space-md)',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid var(--color-border)',
  backgroundColor: 'var(--color-bg)',
  color: 'var(--color-text-heading)',
  fontSize: 'var(--text-base)',
  fontFamily: 'inherit',
  outline: 'none',
};
