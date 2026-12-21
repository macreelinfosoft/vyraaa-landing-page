import { useState } from 'react';
import { BRANDS, type BrandInfo } from '../data/brands';
import { BrandImage } from '../components/BrandImage';
import { IconArrowUpRight } from '../components/Icons';

type FilterId = 'all' | BrandInfo['id'];

export function BrandsPage() {
  const [selected, setSelected] = useState<FilterId>('all');

  const visibleBrands =
    selected === 'all' ? BRANDS : BRANDS.filter((b) => b.id === selected);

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
            Brand Directory
          </span>
          <h1
            style={{
              fontSize: 'var(--text-h1-page)',
              lineHeight: 'var(--leading-tight)',
              margin: '0 0 var(--space-md)',
            }}
          >
            Our Four{' '}
            <span
              style={{
                fontStyle: 'italic',
                fontWeight: 'var(--weight-regular)',
                color: 'var(--color-gold-deep)',
              }}
            >
              Curated Houses
            </span>
          </h1>
          <p
            style={{
              fontSize: 'var(--text-md)',
              color: 'var(--color-text-body)',
              maxWidth: '680px',
              lineHeight: 'var(--leading-relaxed)',
              marginBottom: 'var(--space-lg)',
            }}
          >
            Explore the actual categories and signature products across Uvelsa, VYRAAA, Worio,
            and Wilsora. Click any brand card, product, or source badge to visit its official
            online storefront.
          </p>

          {/* Filter Pills */}
          <div
            style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)' }}
            role="tablist"
            aria-label="Filter brands"
          >
            {[
              { id: 'all' as FilterId, label: 'All Houses (4)' },
              ...BRANDS.map((b) => ({ id: b.id as FilterId, label: b.name })),
            ].map((tab) => {
              const active = selected === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(tab.id)}
                  style={{
                    padding: '9px 20px',
                    borderRadius: 'var(--radius-pill)',
                    fontSize: 'var(--text-xs)',
                    fontWeight: 'var(--weight-semibold)',
                    letterSpacing: 'var(--tracking-wide)',
                    textTransform: 'uppercase',
                    border: '1px solid',
                    borderColor: active ? 'var(--color-surface-dark)' : 'var(--color-border)',
                    backgroundColor: active ? 'var(--color-surface-dark)' : 'var(--color-surface)',
                    color: active ? 'var(--color-text-on-dark)' : 'var(--color-text-heading)',
                    boxShadow: active ? 'var(--shadow-soft)' : 'none',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Brand Showcases */}
      <section style={{ paddingBlock: 'var(--space-section-y-compact)' }}>
        <div className="container" style={{ display: 'grid', gap: 'var(--space-xxl)' }}>
          {visibleBrands.map((brand) => (
            <article
              key={brand.id}
              style={{
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              {/* Brand Top Header Bar */}
              <div
                style={{
                  padding: 'var(--space-card-pad-lg)',
                  borderBottom: '1px solid var(--color-border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: 'var(--space-lg)',
                  background: `linear-gradient(125deg, ${brand.badgeBg} 0%, var(--color-surface) 65%)`,
                }}
              >
                <div style={{ maxWidth: '680px' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 'var(--space-sm)',
                      marginBottom: 'var(--space-sm)',
                    }}
                  >
                    <span
                      style={{
                        fontSize: 'var(--text-xxs)',
                        fontWeight: 'var(--weight-semibold)',
                        letterSpacing: 'var(--tracking-wider)',
                        textTransform: 'uppercase',
                        color: 'var(--color-text-heading)',
                        padding: '5px 12px',
                        borderRadius: 'var(--radius-pill)',
                        backgroundColor: 'var(--color-surface)',
                        border: '1px solid var(--color-border)',
                      }}
                    >
                      {brand.pillarNumber} · {brand.sector}
                    </span>
                    <a
                      href={brand.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: 'var(--text-xs)',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--color-text-muted)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <span>{brand.domainLabel}</span>
                      <IconArrowUpRight size={12} />
                    </a>
                  </div>

                  <h2 style={{ fontSize: 'var(--text-h2-section)', margin: '0 0 var(--space-sm)' }}>
                    {brand.name} —{' '}
                    <span
                      style={{
                        fontStyle: 'italic',
                        fontWeight: 'var(--weight-regular)',
                        color: 'var(--color-gold-deep)',
                      }}
                    >
                      {brand.tagline}
                    </span>
                  </h2>
                  <p
                    style={{
                      color: 'var(--color-text-body)',
                      lineHeight: 'var(--leading-relaxed)',
                      marginBottom: 'var(--space-sm)',
                    }}
                  >
                    {brand.detailedDescription}
                  </p>
                  <p
                    style={{
                      fontSize: 'var(--text-sm)',
                      color: 'var(--color-text-muted)',
                      lineHeight: 'var(--leading-normal)',
                    }}
                  >
                    <strong style={{ color: 'var(--color-text-heading)' }}>Philosophy:</strong>{' '}
                    {brand.philosophy}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-xs)',
                    alignItems: 'flex-start',
                  }}
                >
                  <a
                    href={brand.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <span>Visit {brand.name} Store</span>
                    <IconArrowUpRight size={14} />
                  </a>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                    Support: {brand.supportEmail}
                  </span>
                </div>
              </div>

              {/* Categories Strip */}
              <div
                style={{
                  padding: 'var(--space-md) var(--space-card-pad-lg)',
                  borderBottom: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-bg-subtle)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: 'var(--space-xs)',
                }}
              >
                <span
                  style={{
                    fontSize: 'var(--text-xxs)',
                    fontWeight: 'var(--weight-semibold)',
                    letterSpacing: 'var(--tracking-widest)',
                    textTransform: 'uppercase',
                    color: 'var(--color-text-muted)',
                    marginRight: 'var(--space-xxs)',
                  }}
                >
                  Categories:
                </span>
                {brand.categories.map((cat) => (
                  <span
                    key={cat}
                    style={{
                      fontSize: 'var(--text-xs)',
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-pill)',
                      backgroundColor: brand.badgeBg,
                      color: 'var(--color-text-heading)',
                    }}
                  >
                    {cat}
                  </span>
                ))}
              </div>

              {/* Featured Products Grid */}
              <div style={{ padding: 'var(--space-card-pad-lg)' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'var(--text-xxs)',
                    fontWeight: 'var(--weight-semibold)',
                    letterSpacing: 'var(--tracking-widest)',
                    textTransform: 'uppercase',
                    color: 'var(--color-text-muted)',
                    margin: '0 0 var(--space-md)',
                  }}
                >
                  Featured Products Sourced From {brand.domainLabel}
                </h3>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                    gap: 'var(--space-md)',
                  }}
                >
                  {brand.featuredProducts.map((product) => (
                    <div
                      key={product.name}
                      className="product-tile"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-md)',
                        overflow: 'hidden',
                        backgroundColor: 'var(--color-bg)',
                      }}
                    >
                      <div
                        style={{
                          aspectRatio: '4 / 3',
                          overflow: 'hidden',
                          backgroundColor: 'var(--color-bg-media)',
                        }}
                      >
                        <BrandImage
                          src={product.image}
                          alt={product.name}
                          fallbackLabel={brand.name}
                          accentColor={brand.accentColor}
                          sourceUrl={brand.url}
                          sourceLabel={brand.domainLabel}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            display: 'block',
                          }}
                        />
                      </div>
                      <a
                        href={brand.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          padding: 'var(--space-md)',
                          flex: 1,
                          display: 'flex',
                          flexDirection: 'column',
                        }}
                      >
                        <span
                          style={{
                            fontSize: 'var(--text-xxs)',
                            fontWeight: 'var(--weight-semibold)',
                            letterSpacing: 'var(--tracking-wider)',
                            textTransform: 'uppercase',
                            color: 'var(--color-gold-deep)',
                            marginBottom: '4px',
                          }}
                        >
                          {product.category}
                        </span>
                        <h4 style={{ fontSize: 'var(--text-md)', margin: '0 0 var(--space-xs)' }}>
                          {product.name}
                        </h4>
                        <p
                          style={{
                            fontSize: 'var(--text-sm)',
                            color: 'var(--color-text-muted)',
                            lineHeight: 'var(--leading-normal)',
                          }}
                        >
                          {product.note}
                        </p>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
