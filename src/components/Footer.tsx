import { BRANDS, ORG_INFO } from '../data/brands';
import { IconArrowUpRight } from './Icons';
import type { NavRoute } from './Navbar';

interface FooterProps {
  onNavigate: (route: NavRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, route: NavRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer
      style={{
        backgroundColor: 'var(--color-surface-dark)',
        color: 'var(--color-text-on-dark)',
        marginTop: 'auto',
        borderTop: '1px solid var(--color-border-dark)',
      }}
    >
      <div
        className="container"
        style={{
          paddingTop: 'var(--space-xxxl)',
          paddingBottom: 'var(--space-xxl)',
        }}
      >

        {/* 4-Column Directory */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 'var(--space-grid-gap-lg)',
            paddingBottom: 'var(--space-xxl)',
            borderBottom: '1px solid var(--color-border-dark)',
          }}
        >
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: '5px', marginBottom: 'var(--space-sm)' }}>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'var(--text-xl)',
                  letterSpacing: 'var(--tracking-widest)',
                  color: 'var(--color-text-on-dark)',
                }}
              >
                VYRAA
              </span>
              <span
                style={{
                  fontSize: 'var(--text-xxs)',
                  fontWeight: 'var(--weight-semibold)',
                  letterSpacing: 'var(--tracking-widest)',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold)',
                }}
              >
                .org
              </span>
            </div>
            <p
              style={{
                fontSize: 'var(--text-sm)',
                color: 'var(--color-text-on-dark-muted)',
                lineHeight: 'var(--leading-relaxed)',
                maxWidth: '290px',
                marginBottom: 'var(--space-md)',
              }}
            >
              {ORG_INFO.tagline}. Uniting Uvelsa, Vyraaa Fragrances, Worio Electronics, and Wilsora
              Kitchen under one uncompromising standard.
            </p>
            <span
              style={{
                display: 'inline-block',
                fontSize: 'var(--text-xxs)',
                letterSpacing: 'var(--tracking-widest)',
                textTransform: 'uppercase',
                color: 'var(--color-gold)',
                padding: '4px 10px',
                borderRadius: 'var(--radius-pill)',
                border: '1px solid var(--color-border-dark)',
              }}
            >
              {ORG_INFO.legalName}
            </span>
          </div>

          <div>
            <h3
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'var(--text-xxs)',
                fontWeight: 'var(--weight-semibold)',
                letterSpacing: 'var(--tracking-widest)',
                textTransform: 'uppercase',
                color: 'var(--color-gold)',
                margin: '0 0 var(--space-md)',
              }}
            >
              House Navigation
            </h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 'var(--space-xs)' }}>
              {[
                { label: 'Home Showcase', route: '/' as NavRoute },
                { label: 'About the Collective', route: '/about' as NavRoute },
                { label: 'Brand Directory', route: '/brands' as NavRoute },
                { label: 'Contact & Support', route: '/contact' as NavRoute },
              ].map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => handleNav(e, link.route)}
                    style={{
                      fontSize: 'var(--text-sm)',
                      color: 'var(--color-text-on-dark-muted)',
                      transition: 'color var(--transition-fast)',
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'var(--text-xxs)',
                fontWeight: 'var(--weight-semibold)',
                letterSpacing: 'var(--tracking-widest)',
                textTransform: 'uppercase',
                color: 'var(--color-gold)',
                margin: '0 0 var(--space-md)',
              }}
            >
              Direct Storefronts
            </h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 'var(--space-xs)' }}>
              {BRANDS.map((brand) => (
                <li key={brand.id}>
                  <a
                    href={brand.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: 'var(--text-sm)',
                      color: 'var(--color-text-on-dark-muted)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 'var(--space-xs)',
                    }}
                  >
                    <span>{brand.name}</span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-on-dark-faint)' }}>
                      ({brand.domainLabel})
                    </span>
                    <IconArrowUpRight size={12} style={{ color: brand.accentColor }} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'var(--text-xxs)',
                fontWeight: 'var(--weight-semibold)',
                letterSpacing: 'var(--tracking-widest)',
                textTransform: 'uppercase',
                color: 'var(--color-gold)',
                margin: '0 0 var(--space-md)',
              }}
            >
              Direct Desk
            </h3>
            <div style={{ display: 'grid', gap: 'var(--space-xs)', fontSize: 'var(--text-sm)', color: 'var(--color-text-on-dark-muted)' }}>
              <a href={`mailto:${ORG_INFO.primaryEmail}`}>{ORG_INFO.primaryEmail}</a>
              <a href={`tel:${ORG_INFO.primaryPhone.replace(/\s+/g, '')}`}>{ORG_INFO.primaryPhone}</a>
              <a
                href={ORG_INFO.twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: 'var(--color-gold)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  marginTop: 'var(--space-xxs)',
                }}
              >
                <span>Official X (@vyraaa_official)</span>
                <IconArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            paddingTop: 'var(--space-lg)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 'var(--space-sm)',
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-on-dark-faint)',
          }}
        >
          <span>© {new Date().getFullYear()} {ORG_INFO.legalName}. All rights reserved.</span>
          <span>Product imagery &amp; catalog assets sourced directly from uvelsa.com · vyraaa.com · worio.in · wilsora.com</span>
        </div>
      </div>
    </footer>
  );
}
