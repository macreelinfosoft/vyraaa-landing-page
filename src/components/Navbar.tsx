import { useEffect, useState } from 'react';
import { BRANDS, ORG_INFO } from '../data/brands';
import { IconArrowUpRight } from './Icons';

export type NavRoute = '/' | '/about' | '/brands' | '/contact';

interface NavbarProps {
  currentRoute: NavRoute;
  onNavigate: (route: NavRoute) => void;
}

const NAV_ITEMS: { label: string; route: NavRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'About', route: '/about' },
  { label: 'Brands', route: '/brands' },
  { label: 'Contact Us', route: '/contact' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: NavRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 'var(--z-sticky)',
      }}
    >
      {/* Top Direct Storefront Editorial Bar */}
      <div
        style={{
          backgroundColor: 'var(--color-surface-dark)',
          color: 'var(--color-text-on-dark-muted)',
          borderBottom: '1px solid var(--color-border-dark)',
          fontSize: 'var(--text-xxs)',
          letterSpacing: 'var(--tracking-wider)',
          textTransform: 'uppercase',
        }}
      >
        <div
          className="container"
          style={{
            height: 'var(--topbar-height)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--space-md)',
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: 'var(--radius-pill)',
                backgroundColor: 'var(--color-gold)',
              }}
            />
            <span style={{ fontWeight: 'var(--weight-semibold)', color: 'var(--color-text-on-dark)' }}>
              {ORG_INFO.legalName}
            </span>
            <span style={{ color: 'var(--color-text-on-dark-faint)' }}>
              · Four Independent Consumer Houses
            </span>
          </div>

          <div
            className="topbar-brands"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-md)',
            }}
          >
            {BRANDS.map((brand) => (
              <a
                key={brand.id}
                href={brand.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: 'var(--color-text-on-dark-muted)',
                  transition: 'color var(--transition-fast)',
                }}
              >
                <span
                  style={{
                    width: '5px',
                    height: '5px',
                    borderRadius: 'var(--radius-pill)',
                    backgroundColor: brand.accentColor,
                  }}
                />
                <span>{brand.domainLabel}</span>
                <IconArrowUpRight size={11} style={{ opacity: 0.7 }} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Frosted-Glass Navigation */}
      <div
        style={{
          backgroundColor: scrolled
            ? 'var(--color-surface-glass-strong)'
            : 'var(--color-surface-glass)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--color-border)',
          boxShadow: scrolled ? 'var(--shadow-soft)' : 'none',
          transition:
            'background-color var(--transition-fast), box-shadow var(--transition-fast)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 'var(--header-height)',
          }}
        >
          {/* Architectural Crest + Wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-sm)',
            }}
            aria-label="VYRAA Home"
          >

            <span
              aria-hidden="true"
              style={{
                width: '34px',
                height: '34px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--color-surface-dark)',
                color: 'var(--color-gold-light)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-serif)',
                fontSize: '1.05rem',
                fontStyle: 'italic',
                border: '1px solid var(--color-border-subtle)',
              }}
            >
              V
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: '5px' }}>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'var(--text-xl)',
                  fontWeight: 'var(--weight-medium)',
                  letterSpacing: 'var(--tracking-wider)',
                  color: 'var(--color-text-heading)',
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
                  color: 'var(--color-gold-deep)',
                }}
              >
                .org
              </span>
            </span>
          </a>

          {/* Desktop Pill-Framed Nav */}
          <nav aria-label="Primary Navigation" className="desktop-nav">
            <ul
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-xs)',
                listStyle: 'none',
                margin: 0,
                padding: '5px',
                borderRadius: 'var(--radius-pill)',
                backgroundColor: 'var(--color-bg-alt)',
                border: '1px solid var(--color-border)',
              }}
            >
              {NAV_ITEMS.map((item) => {
                const active = currentRoute === item.route;
                return (
                  <li key={item.route}>
                    <a
                      href={item.route}
                      onClick={(e) => handleLinkClick(e, item.route)}
                      style={{
                        display: 'inline-block',
                        padding: '8px 18px',
                        borderRadius: 'var(--radius-pill)',
                        fontSize: 'var(--text-xs)',
                        fontWeight: 'var(--weight-semibold)',
                        letterSpacing: 'var(--tracking-wider)',
                        textTransform: 'uppercase',
                        backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                        color: active ? 'var(--color-text-heading)' : 'var(--color-text-muted)',
                        boxShadow: active ? 'var(--shadow-soft)' : 'none',
                        transition: 'all var(--transition-fast)',
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="desktop-nav">
            <a
              href="/brands"
              onClick={(e) => handleLinkClick(e, '/brands')}
              className="btn btn-primary"
            >
              <span>Explore Houses</span>
              <IconArrowUpRight size={14} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-pill)',
              padding: 'var(--space-xs)',
              color: 'var(--color-text-heading)',
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {mobileOpen ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            className="mobile-drawer"
            style={{
              borderTop: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-surface)',
              padding: 'var(--space-md) var(--space-lg) var(--space-lg)',
            }}
          >
            <ul
              style={{
                listStyle: 'none',
                margin: 0,
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-xs)',
              }}
            >
              {NAV_ITEMS.map((item) => {
                const active = currentRoute === item.route;
                return (
                  <li key={item.route}>
                    <a
                      href={item.route}
                      onClick={(e) => handleLinkClick(e, item.route)}
                      style={{
                        display: 'block',
                        padding: 'var(--space-xs) var(--space-sm)',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: active ? 'var(--color-bg-alt)' : 'transparent',
                        fontSize: 'var(--text-sm)',
                        fontWeight: 'var(--weight-semibold)',
                        letterSpacing: 'var(--tracking-wider)',
                        textTransform: 'uppercase',
                        color: active ? 'var(--color-text-heading)' : 'var(--color-text-muted)',
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div
              style={{
                marginTop: 'var(--space-md)',
                paddingTop: 'var(--space-md)',
                borderTop: '1px solid var(--color-border)',
                display: 'flex',
                flexWrap: 'wrap',
                gap: 'var(--space-xs)',
              }}
            >
              {BRANDS.map((brand) => (
                <a
                  key={brand.id}
                  href={brand.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: 'var(--text-xs)',
                    padding: '5px 12px',
                    borderRadius: 'var(--radius-pill)',
                    backgroundColor: 'var(--color-bg)',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text-heading)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <span>{brand.name}</span>
                  <IconArrowUpRight size={12} />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
