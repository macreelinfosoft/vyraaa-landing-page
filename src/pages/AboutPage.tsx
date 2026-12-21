import { BRANDS, ORG_INFO } from '../data/brands';
import { IconArrowRight, IconArrowUpRight } from '../components/Icons';
import type { NavRoute } from '../components/Navbar';

interface AboutPageProps {
  onNavigate: (route: NavRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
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
            About {ORG_INFO.legalName}
          </span>
          <h1
            style={{
              fontSize: 'var(--text-h1-page)',
              lineHeight: 'var(--leading-tight)',
              margin: '0 0 var(--space-md)',
              maxWidth: '800px',
            }}
          >
            The Essence of{' '}
            <span
              style={{
                fontStyle: 'italic',
                fontWeight: 'var(--weight-regular)',
                color: 'var(--color-gold-deep)',
              }}
            >
              Slow Luxury
            </span>{' '}
            &amp; Purposeful Everyday Craft
          </h1>
          <p
            style={{
              fontSize: 'var(--text-md)',
              color: 'var(--color-text-body)',
              maxWidth: '680px',
              lineHeight: 'var(--leading-relaxed)',
            }}
          >
            VYRAAA was founded with a clear vision: to build a house of specialized consumer brands
            where each label focuses deeply on its craft — whether in apparel and jewellery, fine
            and automotive fragrances, modern electronics, or architectural kitchenware.
          </p>
        </div>
      </section>

      {/* Philosophy & Pillars */}
      <section style={{ paddingBlock: 'var(--space-section-y-compact)' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 'var(--space-xl)',
              marginBottom: 'var(--space-xxxl)',
            }}
          >
            {[
              {
                num: '01',
                title: 'Curated Specialization',
                text: 'Rather than diluting quality across a generic mega-store, VYRAA ORG nurtures four independent storefronts — Uvelsa, VYRAAA, Worio, and Wilsora — each tailored to its own category standards.',
              },
              {
                num: '02',
                title: 'Accessible Luxury',
                text: 'From Eau de Parfum blends and statement jewellery to multi-ply induction cookware and wireless audio, we pair elevated aesthetics with everyday utility.',
              },
              {
                num: '03',
                title: 'Direct-to-Consumer Trust',
                text: 'Every brand in our portfolio maintains dedicated customer support, transparent product specifications, and direct fulfillment through its official website.',
              },
            ].map((item) => (
              <div
                key={item.num}
                className="value-card"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--space-card-pad-lg)',
                }}
              >
                <div
                  className="font-serif tabular-nums"
                  style={{
                    fontSize: 'var(--text-xl)',
                    color: 'var(--color-gold-deep)',
                    marginBottom: 'var(--space-sm)',
                  }}
                >
                  {item.num}
                </div>
                <h2 style={{ fontSize: 'var(--text-h3)', margin: '0 0 var(--space-xs)' }}>
                  {item.title}
                </h2>
                <p
                  style={{
                    fontSize: 'var(--text-base)',
                    color: 'var(--color-text-body)',
                    lineHeight: 'var(--leading-relaxed)',
                  }}
                >
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          {/* Brand Ecosystem Breakdown */}
          <div style={{ marginBottom: 'var(--space-lg)' }}>
            <span className="eyebrow" style={{ marginBottom: 'var(--space-sm)' }}>
              The Four Houses
            </span>
            <h2 style={{ fontSize: 'var(--text-h2-section)', margin: 0 }}>
              How Each Brand Contributes to the VYRAAA Ecosystem
            </h2>
          </div>

          <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
            {BRANDS.map((brand) => (
              <div
                key={brand.id}
                className="value-card"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--space-card-pad-lg)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 'var(--space-lg)',
                }}
              >
                <div style={{ maxWidth: '720px' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: 'var(--text-xs)',
                      fontWeight: 'var(--weight-semibold)',
                      letterSpacing: 'var(--tracking-wider)',
                      textTransform: 'uppercase',
                      color: 'var(--color-gold-deep)',
                      marginBottom: 'var(--space-xs)',
                    }}
                  >
                    <span
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: 'var(--radius-pill)',
                        backgroundColor: brand.accentColor,
                      }}
                    />
                    <span>
                      {brand.pillarNumber} · {brand.name} · {brand.sector}
                    </span>
                  </div>
                  <h3 style={{ fontSize: 'var(--text-h3)', margin: '0 0 var(--space-xs)' }}>
                    {brand.tagline}
                  </h3>
                  <p
                    style={{
                      fontSize: 'var(--text-base)',
                      color: 'var(--color-text-body)',
                      lineHeight: 'var(--leading-relaxed)',
                    }}
                  >
                    {brand.detailedDescription}
                  </p>
                </div>

                <a
                  href={brand.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                  style={{ whiteSpace: 'nowrap' }}
                >
                  <span>Visit {brand.domainLabel}</span>
                  <IconArrowUpRight size={14} />
                </a>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 'var(--space-xxl)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: 'var(--space-sm)',
            }}
          >
            <button type="button" onClick={() => onNavigate('/brands')} className="btn btn-primary">
              <span>Explore Detailed Brand Catalogs</span>
              <IconArrowRight size={14} />
            </button>
            <button type="button" onClick={() => onNavigate('/contact')} className="btn btn-outline">
              <span>Get in Touch</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
