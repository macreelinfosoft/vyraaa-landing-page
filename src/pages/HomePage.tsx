import { useEffect, useRef, useState } from 'react';
import { BRANDS, ORG_INFO, STORY_ORDER, type BrandInfo } from '../data/brands';
import { BrandImage } from '../components/BrandImage';
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCompass,
  IconEye,
  IconLayers,
  IconShieldCheck,
  IconSparkle,
} from '../components/Icons';
import { THEME } from '../theme/theme';
import type { NavRoute } from '../components/Navbar';

interface HomePageProps {
  onNavigate: (route: NavRoute) => void;
}

type BentoFilter = 'all' | BrandInfo['filterKey'];
type ObjectFilter = 'all' | BrandInfo['id'];

const INQUIRY_TOPICS = [
  'Wholesale / B2B',
  'Brand Collab',
  'Media & Press',
  'Customer Support',
  'General',
];

export function HomePage({ onNavigate }: HomePageProps) {
  // 0. Scroll-reveal observer
  const pageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const targets = Array.from(root.querySelectorAll('.reveal-section'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // 1. Hero 4-pillar accordion state
  const [activePillar, setActivePillar] = useState<BrandInfo['id']>('uvelsa');

  // 2. Signature Objects filter
  const [objectFilter, setObjectFilter] = useState<ObjectFilter>('all');

  const curatedObjects = BRANDS.flatMap((brand) =>
    brand.featuredProducts.slice(0, 2).map((product) => ({
      brand,
      product,
    })),
  ).filter((entry) => objectFilter === 'all' || entry.brand.id === objectFilter);

  // 3. Animated stat counters
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [statsStarted, setStatsStarted] = useState(false);
  const [brandCount, setBrandCount] = useState(0);
  const [categoryCount, setCategoryCount] = useState(0);
  const [standardCount, setStandardCount] = useState(0);

  useEffect(() => {
    const el = statsRef.current;
    if (!el || statsStarted) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStatsStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [statsStarted]);

  useEffect(() => {
    if (!statsStarted) return;
    const duration = 950;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setBrandCount(Math.round(eased * 4));
      setCategoryCount(Math.round(eased * 20));
      setStandardCount(Math.round(eased * 1));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [statsStarted]);

  // 4. "A Day With Vyraa" Storyteller
  const [activeStoryId, setActiveStoryId] = useState<BrandInfo['id']>('wilsora');
  const [storyFading, setStoryFading] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const [progressCycle, setProgressCycle] = useState(0);

  const switchStory = (nextId: BrandInfo['id']) => {
    if (nextId === activeStoryId) return;
    setStoryFading(true);
    window.setTimeout(() => {
      setActiveStoryId(nextId);
      setProgressCycle((c) => c + 1);
      setStoryFading(false);
    }, 180);
  };

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setStoryFading(true);
      window.setTimeout(() => {
        setActiveStoryId((prev) => {
          const idx = STORY_ORDER.indexOf(prev);
          return STORY_ORDER[(idx + 1) % STORY_ORDER.length];
        });
        setProgressCycle((c) => c + 1);
        setStoryFading(false);
      }, 180);
    }, THEME.transitions.storyDurationMs);
    return () => window.clearInterval(timer);
  }, [autoPlay, progressCycle]);

  const activeStoryBrand = BRANDS.find((b) => b.id === activeStoryId) ?? BRANDS[3];
  const storySpotlightProduct = activeStoryBrand.featuredProducts[0];

  // 5. Bento Filter & Quick View Modal
  const [bentoFilter, setBentoFilter] = useState<BentoFilter>('all');
  const [quickViewBrand, setQuickViewBrand] = useState<BrandInfo | null>(null);

  useEffect(() => {
    if (!quickViewBrand) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewBrand(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [quickViewBrand]);

  const filteredBrands =
    bentoFilter === 'all'
      ? BRANDS
      : BRANDS.filter((b) => b.filterKey === bentoFilter);

  // 6. Contact Studio Form + Toast
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nameTrim = contactName.trim();
    const emailTrim = contactEmail.trim();
    const msgTrim = contactMessage.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim);

    if (!nameTrim || !emailValid || !msgTrim) {
      setFormError('Please enter your name, a valid email address, and your message.');
      return;
    }

    setFormError('');
    setSuccessMsg(
      `Thank you, ${nameTrim}. Your "${topic}" inquiry has been received by the ${ORG_INFO.legalName} desk.`,
    );
    setToastMsg(`Inquiry sent under "${topic}"`);
    setContactName('');
    setContactEmail('');
    setContactMessage('');

    window.setTimeout(() => {
      setToastMsg('');
    }, 4200);
  };

  return (
    <div ref={pageRef} className="page-fade">
      {/* 1. EDITORIAL MASTHEAD & 4-WORLD EXPANDING HERO */}
      <section
        id="home"
        style={{
          paddingTop: 'var(--space-hero-top)',
          paddingBottom: 'var(--space-hero-bottom)',
          background:
            'radial-gradient(circle at 78% 12%, var(--color-hero-glow), transparent 48%), var(--color-bg)',
        }}
      >
        <div className="container">
          {/* Masthead Top Row */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 'var(--space-xl)',
              marginBottom: 'var(--space-lg)',
            }}
          >
            <div style={{ maxWidth: '720px' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--space-xs)',
                  padding: '5px 14px',
                  borderRadius: 'var(--radius-pill)',
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  boxShadow: 'var(--shadow-soft)',
                  marginBottom: 'var(--space-md)',
                }}
              >
                <IconSparkle size={13} style={{ color: 'var(--color-gold-deep)' }} />
                <span
                  style={{
                    fontSize: 'var(--text-xxs)',
                    fontWeight: 'var(--weight-semibold)',
                    letterSpacing: 'var(--tracking-widest)',
                    textTransform: 'uppercase',
                    color: 'var(--color-text-heading)',
                  }}
                >
                  Modern Multi-Brand Collective
                </span>
              </div>

              <h1
                style={{
                  fontSize: 'var(--text-h1-hero)',
                  lineHeight: 'var(--leading-tight)',
                  margin: 0,
                }}
              >
                One House.{' '}
                <span
                  style={{
                    fontStyle: 'italic',
                    fontWeight: 'var(--weight-regular)',
                    color: 'var(--color-gold-deep)',
                  }}
                >
                  Four Everyday Worlds.
                </span>
              </h1>
            </div>

            <div style={{ maxWidth: '420px', display: 'grid', gap: 'var(--space-md)' }}>
              <p
                style={{
                  fontSize: 'var(--text-base)',
                  color: 'var(--color-text-muted)',
                  lineHeight: 'var(--leading-relaxed)',
                }}
              >
                <strong style={{ color: 'var(--color-text-heading)' }}>{ORG_INFO.name}</strong>{' '}
                curates four independent consumer houses — uniting slow-luxury fashion &amp;
                jewellery, personal &amp; automotive perfumery, everyday electronics, and culinary
                craftsmanship.
              </p>

              {/* Synced Pillar Selector Pills */}
              <div
                style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}
                aria-label="Select active brand world"
              >
                {BRANDS.map((b) => {
                  const active = activePillar === b.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setActivePillar(b.id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 13px',
                        borderRadius: 'var(--radius-pill)',
                        fontSize: 'var(--text-xxs)',
                        fontWeight: 'var(--weight-semibold)',
                        letterSpacing: 'var(--tracking-wider)',
                        textTransform: 'uppercase',
                        border: '1px solid',
                        borderColor: active ? 'var(--color-surface-dark)' : 'var(--color-border)',
                        backgroundColor: active
                          ? 'var(--color-surface-dark)'
                          : 'var(--color-surface)',
                        color: active ? 'var(--color-text-on-dark)' : 'var(--color-text-muted)',
                        transition: 'all var(--transition-fast)',
                      }}
                    >
                      <span
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: 'var(--radius-pill)',
                          backgroundColor: b.accentColor,
                        }}
                      />
                      <span>{b.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive 4-Pillar Horizontal Accordion */}
          <div className="hero-accordion">
            {BRANDS.map((brand) => {
              const isActive = activePillar === brand.id;
              const spotlightItem = brand.featuredProducts[0];
              return (
                <article
                  key={brand.id}
                  className={`hero-pillar${isActive ? ' is-active' : ''}`}
                  style={{ background: brand.darkBg }}
                  onMouseEnter={() => setActivePillar(brand.id)}
                  onClick={() => setActivePillar(brand.id)}
                >
                  {/* Resilient Background Media */}
                  <div
                    className="hero-bg-media"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      opacity: 0.72,
                    }}
                  >
                    <BrandImage
                      src={brand.heroImage}
                      alt={`${brand.name} — ${brand.sector}`}
                      fallbackLabel={brand.name}
                      accentColor={brand.accentColor}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: brand.overlayGradient,
                    }}
                  />

                  {/* Top Meta + Original Asset Source Link */}
                  <div
                    style={{
                      position: 'relative',
                      zIndex: 10,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 'var(--space-xs)',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span
                      style={{
                        padding: '5px 12px',
                        borderRadius: 'var(--radius-pill)',
                        fontSize: 'var(--text-xxs)',
                        fontWeight: 'var(--weight-semibold)',
                        letterSpacing: 'var(--tracking-wider)',
                        textTransform: 'uppercase',
                        backgroundColor: 'rgba(255, 255, 255, 0.12)',
                        backdropFilter: 'blur(12px)',
                        border: '1px solid rgba(255, 255, 255, 0.18)',
                        color: brand.accentSoft,
                      }}
                    >
                      {brand.pillarNumber} · {brand.shortSector}
                    </span>

                    <a
                      href={brand.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="asset-source-link"
                      title={`Image & catalog sourced from ${brand.domainLabel}`}
                    >
                      <span>Source: {brand.domainLabel}</span>
                      <IconArrowUpRight size={11} />
                    </a>
                  </div>

                  {/* Collapsed Vertical Title (Desktop) */}
                  <div className="pillar-vertical-title">
                    <span
                      className="font-serif"
                      style={{
                        fontSize: '1.9rem',
                        letterSpacing: 'var(--tracking-widest)',
                        textTransform: 'uppercase',
                        color: 'rgba(255, 255, 255, 0.92)',
                      }}
                    >
                      {brand.name}
                    </span>
                  </div>

                  {/* Expanded Content */}
                  <div
                    className="pillar-content"
                    style={{
                      position: 'relative',
                      zIndex: 10,
                      maxWidth: '480px',
                      marginTop: 'auto',
                      display: 'grid',
                      gap: 'var(--space-md)',
                    }}
                  >
                    <div>
                      <div
                        className="font-serif"
                        style={{
                          fontStyle: 'italic',
                          fontSize: 'var(--text-sm)',
                          color: brand.accentSoft,
                          marginBottom: '4px',
                        }}
                      >
                        “{brand.tagline}”
                      </div>
                      <h2
                        style={{
                          fontSize: 'clamp(2.25rem, 3.6vw, 3.15rem)',
                          lineHeight: 'var(--leading-tight)',
                          color: 'var(--color-surface)',
                          margin: 0,
                        }}
                      >
                        {brand.name}
                      </h2>
                      <p
                        style={{
                          fontSize: 'var(--text-sm)',
                          color: 'var(--color-text-on-dark-muted)',
                          marginTop: 'var(--space-xs)',
                          lineHeight: 'var(--leading-relaxed)',
                        }}
                      >
                        {brand.shortDescription}
                      </p>
                    </div>

                    {/* Mini Signature Product Strip */}
                    {spotlightItem && (
                      <a
                        href={brand.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 'var(--space-sm)',
                          padding: '8px 14px 8px 8px',
                          borderRadius: 'var(--radius-md)',
                          backgroundColor: 'rgba(15, 15, 16, 0.56)',
                          backdropFilter: 'blur(12px)',
                          border: '1px solid rgba(255, 255, 255, 0.16)',
                          maxWidth: 'fit-content',
                        }}
                      >
                        <div
                          style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: 'var(--radius-sm)',
                            overflow: 'hidden',
                            flexShrink: 0,
                            backgroundColor: 'rgba(255,255,255,0.1)',
                          }}
                        >
                          <BrandImage
                            src={spotlightItem.image}
                            alt={spotlightItem.name}
                            fallbackLabel={brand.name[0]}
                            accentColor={brand.accentColor}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </div>
                        <div>
                          <div
                            style={{
                              fontSize: '0.64rem',
                              textTransform: 'uppercase',
                              letterSpacing: 'var(--tracking-wider)',
                              color: brand.accentSoft,
                            }}
                          >
                            Signature Piece · {spotlightItem.category}
                          </div>
                          <div
                            style={{
                              fontSize: 'var(--text-xs)',
                              fontWeight: 'var(--weight-semibold)',
                              color: 'var(--color-surface)',
                            }}
                          >
                            {spotlightItem.name}
                          </div>
                        </div>
                        <IconArrowUpRight size={13} style={{ color: brand.accentSoft, marginLeft: '4px' }} />
                      </a>
                    )}

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)' }}>
                      {brand.categories.slice(0, 4).map((cat) => (
                        <span
                          key={cat}
                          style={{
                            padding: '4px 11px',
                            borderRadius: 'var(--radius-pill)',
                            fontSize: 'var(--text-xs)',
                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            color: brand.accentSoft,
                          }}
                        >
                          {cat}
                        </span>
                      ))}
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)' }}>
                      <a
                        href={brand.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="btn"
                        style={{
                          backgroundColor: brand.accentColor,
                          color: brand.ctaTextColor,
                        }}
                      >
                        <span>Visit {brand.domainLabel}</span>
                        <IconArrowUpRight size={14} />
                      </a>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setQuickViewBrand(brand);
                        }}
                        className="btn btn-outline-light"
                      >
                        <IconEye size={14} />
                        <span>Quick Inspect</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. SEAMLESS EDGE-FADED DARK ARCHITECTURAL MARQUEE */}
      <div
        style={{
          backgroundColor: 'var(--color-surface-dark)',
          color: 'var(--color-text-on-dark)',
          paddingBlock: '18px',
          borderTop: '1px solid var(--color-border-dark)',
          borderBottom: '1px solid var(--color-border-dark)',
          overflow: 'hidden',
          userSelect: 'none',
        }}
      >
        <div className="marquee-mask">
          <div
            className="marquee-track"
            style={{
              alignItems: 'center',
              gap: 'var(--space-xl)',
              fontSize: 'var(--text-xs)',
              fontWeight: 'var(--weight-medium)',
              letterSpacing: 'var(--tracking-widest)',
              textTransform: 'uppercase',
            }}
          >
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xl)' }}
              >
                {BRANDS.map((brand) => (
                  <div
                    key={`${dupIdx}-${brand.id}`}
                    style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xl)' }}
                  >
                    <a
                      href={brand.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 'var(--space-sm)',
                      }}
                    >
                      <span
                        className="font-serif"
                        style={{
                          fontStyle: 'italic',
                          fontSize: 'var(--text-lg)',
                          letterSpacing: 'normal',
                          textTransform: 'none',
                          color: brand.accentColor,
                        }}
                      >
                        {brand.name}
                      </span>
                      <span style={{ color: 'var(--color-text-on-dark-muted)' }}>
                        {brand.marqueeSummary}
                      </span>
                    </a>
                    <span style={{ color: 'var(--color-gold)', fontSize: '0.7rem' }}>✦</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. SIGNATURE CURATED OBJECTS ACROSS THE FOUR HOUSES (NEW GALLERY) */}
      <section
        className="reveal-section"
        style={{
          paddingBlock: 'var(--space-section-y)',
          backgroundColor: 'var(--color-bg-subtle)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 'var(--space-lg)',
              marginBottom: 'var(--space-xl)',
            }}
          >
            <div style={{ maxWidth: '600px' }}>
              <span className="eyebrow" style={{ marginBottom: 'var(--space-xs)' }}>
                Curated Catalog Highlights
              </span>
              <h2 style={{ fontSize: 'var(--text-h2-section)', margin: 0 }}>
                Signature Objects{' '}
                <span
                  style={{
                    fontStyle: 'italic',
                    fontWeight: 'var(--weight-regular)',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  From Our Storefronts.
                </span>
              </h2>
            </div>

            {/* Brand Switcher Filter */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)' }}>
              {[
                { id: 'all' as ObjectFilter, label: 'All Houses' },
                ...BRANDS.map((b) => ({ id: b.id as ObjectFilter, label: b.name })),
              ].map((tab) => {
                const active = objectFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setObjectFilter(tab.id)}
                    style={{
                      padding: '8px 18px',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: 'var(--text-xs)',
                      fontWeight: 'var(--weight-semibold)',
                      border: '1px solid',
                      borderColor: active ? 'var(--color-surface-dark)' : 'var(--color-border)',
                      backgroundColor: active
                        ? 'var(--color-surface-dark)'
                        : 'var(--color-surface)',
                      color: active ? 'var(--color-text-on-dark)' : 'var(--color-text-muted)',
                      transition: 'all var(--transition-fast)',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
              gap: 'var(--space-grid-gap)',
            }}
          >
            {curatedObjects.map(({ brand, product }) => (
              <article
                key={`${brand.id}-${product.name}`}
                className="object-card"
                style={{ display: 'flex', flexDirection: 'column' }}
              >
                <div
                  style={{
                    aspectRatio: '4 / 3.2',
                    overflow: 'hidden',
                    backgroundColor: 'var(--color-bg-media)',
                    position: 'relative',
                  }}
                >
                  <BrandImage
                    src={product.image}
                    alt={`${product.name} by ${brand.name}`}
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
                  <span
                    style={{
                      position: 'absolute',
                      top: 'var(--space-sm)',
                      left: 'var(--space-sm)',
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: 'var(--text-xxs)',
                      fontWeight: 'var(--weight-semibold)',
                      letterSpacing: 'var(--tracking-wider)',
                      textTransform: 'uppercase',
                      backgroundColor: 'var(--color-surface-glass-strong)',
                      backdropFilter: 'blur(8px)',
                      color: 'var(--color-text-heading)',
                      border: '1px solid var(--color-border-subtle)',
                    }}
                  >
                    {brand.name}
                  </span>
                </div>

                <a
                  href={brand.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: 'var(--space-lg)',
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                  }}
                >
                  <span
                    style={{
                      fontSize: 'var(--text-xxs)',
                      fontWeight: 'var(--weight-semibold)',
                      letterSpacing: 'var(--tracking-wider)',
                      textTransform: 'uppercase',
                      color: 'var(--color-gold-deep)',
                      marginBottom: '6px',
                    }}
                  >
                    {product.category}
                  </span>
                  <h3 style={{ fontSize: '1.2rem', margin: '0 0 var(--space-xs)' }}>
                    {product.name}
                  </h3>
                  <p
                    style={{
                      fontSize: 'var(--text-sm)',
                      color: 'var(--color-text-muted)',
                      lineHeight: 'var(--leading-normal)',
                      marginBottom: 'var(--space-md)',
                      flex: 1,
                    }}
                  >
                    {product.note}
                  </p>
                  <div
                    style={{
                      paddingTop: 'var(--space-sm)',
                      borderTop: '1px solid var(--color-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: 'var(--text-xs)',
                      fontWeight: 'var(--weight-semibold)',
                      letterSpacing: 'var(--tracking-wide)',
                      textTransform: 'uppercase',
                      color: 'var(--color-text-heading)',
                    }}
                  >
                    <span>Shop on {brand.domainLabel}</span>
                    <IconArrowUpRight size={14} style={{ color: 'var(--color-gold-deep)' }} />
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT VYRAAA — HOUSE MANIFESTO, ANIMATED STATS & VALUE PILLARS */}
      <section
        id="about"
        className="reveal-section"
        style={{
          paddingBlock: 'var(--space-section-y)',
          backgroundColor: 'var(--color-surface)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div className="container">
          <div className="editorial-split-grid">
            <div>
              <span className="eyebrow" style={{ marginBottom: 'var(--space-sm)' }}>
                The House Manifesto · {ORG_INFO.domain}
              </span>
              <h2
                style={{
                  fontSize: 'var(--text-h2-section)',
                  lineHeight: 'var(--leading-snug)',
                  margin: '0 0 var(--space-lg)',
                }}
              >
                Elevating the quiet rituals of{' '}
                <span
                  style={{
                    fontStyle: 'italic',
                    fontWeight: 'var(--weight-regular)',
                    color: 'var(--color-gold-deep)',
                  }}
                >
                  everyday life.
                </span>
              </h2>

              {/* Editorial Pull-Quote Box */}
              <blockquote
                style={{
                  margin: 0,
                  padding: 'var(--space-lg)',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--color-bg)',
                  borderLeft: '3px solid var(--color-gold)',
                }}
              >
                <p
                  className="font-serif"
                  style={{
                    fontStyle: 'italic',
                    fontSize: 'var(--text-md)',
                    color: 'var(--color-text-heading)',
                    lineHeight: 'var(--leading-relaxed)',
                  }}
                >
                  “True luxury is not excess — it is the quiet confidence of thoughtfully crafted
                  objects you reach for every single day.”
                </p>
                <footer
                  style={{
                    marginTop: 'var(--space-xs)',
                    fontSize: 'var(--text-xxs)',
                    fontWeight: 'var(--weight-semibold)',
                    letterSpacing: 'var(--tracking-widest)',
                    textTransform: 'uppercase',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  — {ORG_INFO.legalName} Collective Ethos
                </footer>
              </blockquote>
            </div>

            <div
              style={{
                display: 'grid',
                gap: 'var(--space-md)',
                lineHeight: 'var(--leading-relaxed)',
                alignContent: 'center',
              }}
            >
              <p style={{ color: 'var(--color-text-body)', fontSize: 'var(--text-md)' }}>
                <strong style={{ color: 'var(--color-text-heading)' }}>{ORG_INFO.name}</strong> (
                {ORG_INFO.legalName}) is a modern consumer brand house built on a singular
                conviction: the pieces you wear, the fragrances that define your space and drive,
                the audio gear that powers your focus, and the cookware at the heart of your home
                each deserve dedicated mastery.
              </p>
              <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-base)' }}>
                Rather than diluting identity inside a generic marketplace, we nurture four
                specialized direct-to-consumer brands — <strong>Uvelsa</strong>,{' '}
                <strong>VYRAAA</strong>, <strong>Worio</strong>, and <strong>Wilsora</strong> — each
                with its own aesthetic vocabulary, curated inventory, and direct customer desk.
              </p>
              <div style={{ paddingTop: 'var(--space-xs)', display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)' }}>
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="btn btn-primary"
                >
                  <span>Read Full House Story</span>
                  <IconArrowRight size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/brands')}
                  className="btn btn-outline"
                >
                  <span>Explore All 4 Catalogs</span>
                </button>
              </div>
            </div>
          </div>

          {/* Animated Tabular Metric Counters */}
          <div
            ref={statsRef}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 'var(--space-md)',
              marginTop: 'var(--space-xxxl)',
              paddingTop: 'var(--space-xxl)',
              borderTop: '1px solid var(--color-border)',
            }}
          >
            {[
              {
                value: `0${brandCount}`,
                label: 'Specialized Houses',
                sub: 'Independent category specialists.',
              },
              {
                value: `${categoryCount}+`,
                label: 'Curated Categories',
                sub: 'Spanning fashion, scent, tech & home.',
              },
              {
                value: 'Pan-India',
                label: 'Direct Fulfillment',
                sub: 'Shipped straight from each brand store.',
              },
              {
                value: `0${standardCount}`,
                label: 'Unified Standard',
                sub: 'Uncompromising craft & transparency.',
              },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  padding: 'var(--space-card-pad)',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--color-bg)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div
                  className="font-serif tabular-nums"
                  style={{
                    fontSize: 'clamp(2.1rem, 3.3vw, 2.9rem)',
                    color: 'var(--color-text-heading)',
                    lineHeight: 'var(--leading-snug)',
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: 'var(--text-xs)',
                    fontWeight: 'var(--weight-semibold)',
                    letterSpacing: 'var(--tracking-wider)',
                    textTransform: 'uppercase',
                    color: 'var(--color-gold-deep)',
                    marginTop: 'var(--space-xs)',
                  }}
                >
                  {stat.label}
                </div>
                <p
                  style={{
                    fontSize: 'var(--text-xs)',
                    color: 'var(--color-text-muted)',
                    marginTop: 'var(--space-xxs)',
                  }}
                >
                  {stat.sub}
                </p>
              </div>
            ))}
          </div>

          {/* 3 Custom-SVG Architectural Value Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
              gap: 'var(--space-grid-gap)',
              marginTop: 'var(--space-lg)',
            }}
          >
            {[
              {
                icon: <IconCompass size={19} />,
                title: 'Design-First Craft',
                desc: 'Every silhouette, fragrance note, acoustic chamber, and multi-ply cookware base is refined down to tactile perfection.',
              },
              {
                icon: <IconLayers size={19} />,
                title: 'Everyday Utility',
                desc: 'We design enduring essentials meant to be worn, driven with, listened through, and cooked on every single day.',
              },
              {
                icon: <IconShieldCheck size={19} />,
                title: 'Direct-to-Consumer Trust',
                desc: 'Honest pricing, authentic specifications, and dedicated support desks for each individual brand storefront.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="value-card"
                style={{
                  padding: 'var(--space-card-pad-lg)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-surface)',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--radius-pill)',
                    backgroundColor: 'var(--color-gold-tint)',
                    border: '1px solid var(--color-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 'var(--space-md)',
                    color: 'var(--color-gold-deep)',
                  }}
                >
                  {card.icon}
                </div>
                <h3 style={{ fontSize: 'var(--text-h3)', margin: '0 0 var(--space-xs)' }}>
                  {card.title}
                </h3>
                <p
                  style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-text-muted)',
                    lineHeight: 'var(--leading-relaxed)',
                  }}
                >
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. "A DAY WITH VYRAA" INTERACTIVE RITUAL STORYTELLER */}
      <section
        id="story"
        className="reveal-section"
        style={{
          paddingBlock: 'var(--space-section-y)',
          backgroundColor: 'var(--color-bg)',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 'var(--space-lg)',
              marginBottom: 'var(--space-xxl)',
            }}
          >
            <div style={{ maxWidth: '580px' }}>
              <span className="eyebrow" style={{ marginBottom: 'var(--space-xs)' }}>
                Editorial Ritual Timeline
              </span>
              <h2
                style={{
                  fontSize: 'var(--text-h2-section)',
                  marginTop: 'var(--space-xxs)',
                  marginBottom: 'var(--space-sm)',
                }}
              >
                A Day With{' '}
                <span
                  style={{
                    fontStyle: 'italic',
                    fontWeight: 'var(--weight-regular)',
                    color: 'var(--color-gold-deep)',
                  }}
                >
                  Vyraa.
                </span>
              </h2>
              <p
                style={{
                  fontSize: 'var(--text-base)',
                  color: 'var(--color-text-muted)',
                  lineHeight: 'var(--leading-relaxed)',
                }}
              >
                Experience how our four worlds move effortlessly through your daily rhythm — from
                calm morning culinary rituals to deep afternoon focus.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setAutoPlay((prev) => !prev);
                setProgressCycle((c) => c + 1);
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--space-xs)',
                padding: '9px 18px',
                borderRadius: 'var(--radius-pill)',
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                boxShadow: 'var(--shadow-soft)',
                fontSize: 'var(--text-xs)',
                fontWeight: 'var(--weight-semibold)',
                color: 'var(--color-text-heading)',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: 'var(--radius-pill)',
                  backgroundColor: autoPlay ? 'var(--color-success)' : 'var(--color-text-muted)',
                }}
              />
              <span>Auto-Cycle: {autoPlay ? 'Active' : 'Paused'}</span>
            </button>
          </div>

          <div className="story-layout-grid">
            {/* Left: 4 Clickable Chapters with Live Sweep Progress Bar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
              {STORY_ORDER.map((id) => {
                const brand = BRANDS.find((b) => b.id === id)!;
                const active = activeStoryId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => switchStory(id)}
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                      textAlign: 'left',
                      padding: 'var(--space-md) var(--space-lg)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid',
                      borderColor: active ? 'var(--color-surface-dark)' : 'var(--color-border)',
                      backgroundColor: active
                        ? 'var(--color-surface-dark)'
                        : 'var(--color-surface)',
                      color: active ? 'var(--color-text-on-dark)' : 'var(--color-text-heading)',
                      boxShadow: active ? 'var(--shadow-elevated)' : 'none',
                      transition: 'all var(--transition-fast)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: 'var(--text-xxs)',
                        fontFamily: 'var(--font-mono)',
                        opacity: active ? 0.85 : 0.65,
                        marginBottom: 'var(--space-xxs)',
                      }}
                    >
                      <span>{brand.story.time}</span>
                      <span
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontWeight: 'var(--weight-semibold)',
                          letterSpacing: 'var(--tracking-wider)',
                          textTransform: 'uppercase',
                          color: active ? brand.accentColor : 'inherit',
                        }}
                      >
                        {brand.name}
                      </span>
                    </div>
                    <div
                      className="font-serif"
                      style={{ fontSize: 'var(--text-h3)', color: 'inherit' }}
                    >
                      {brand.story.title}
                    </div>
                    <p
                      style={{
                        fontSize: 'var(--text-xs)',
                        opacity: active ? 0.8 : 0.7,
                        marginTop: 'var(--space-xxs)',
                      }}
                    >
                      {brand.story.shortNote}
                    </p>

                    {active && autoPlay && (
                      <div
                        key={progressCycle}
                        className="story-progress-bar"
                        style={{
                          position: 'absolute',
                          left: 0,
                          bottom: 0,
                          backgroundColor: brand.accentColor,
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right: Crossfade Editorial Visual Stage */}
            <div
              className={`story-stage${storyFading ? ' is-fading' : ''}`}
              style={{
                position: 'relative',
                minHeight: '470px',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: 'var(--space-card-pad-lg)',
                color: 'var(--color-text-on-dark)',
                background: activeStoryBrand.darkBg,
              }}
            >
              <div style={{ position: 'absolute', inset: 0, opacity: 0.7 }}>
                <BrandImage
                  src={activeStoryBrand.heroImage}
                  alt={`${activeStoryBrand.name} — ${activeStoryBrand.story.title}`}
                  fallbackLabel={activeStoryBrand.name}
                  accentColor={activeStoryBrand.accentColor}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: activeStoryBrand.overlayGradient,
                }}
              />

              {/* Top Row */}
              <div
                style={{
                  position: 'relative',
                  zIndex: 10,
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 'var(--space-sm)',
                }}
              >
                <span
                  style={{
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-pill)',
                    backgroundColor: 'rgba(255, 255, 255, 0.14)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.18)',
                    fontSize: 'var(--text-xxs)',
                    fontFamily: 'var(--font-mono)',
                    letterSpacing: 'var(--tracking-wide)',
                  }}
                >
                  {activeStoryBrand.story.chapterLabel}
                </span>

                <a
                  href={activeStoryBrand.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="asset-source-link"
                  title={`Asset sourced from ${activeStoryBrand.domainLabel}`}
                >
                  <span>Source: {activeStoryBrand.domainLabel}</span>
                  <IconArrowUpRight size={11} />
                </a>
              </div>

              {/* Bottom Content + Featured Chapter Product Card */}
              <div
                style={{
                  position: 'relative',
                  zIndex: 10,
                  display: 'grid',
                  gap: 'var(--space-md)',
                  marginTop: 'auto',
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: 'clamp(1.9rem, 3.2vw, 2.65rem)',
                      color: 'var(--color-surface)',
                      margin: 0,
                    }}
                  >
                    {activeStoryBrand.story.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 'var(--text-sm)',
                      color: 'var(--color-text-on-dark-muted)',
                      marginTop: 'var(--space-xs)',
                      maxWidth: '540px',
                      lineHeight: 'var(--leading-relaxed)',
                    }}
                  >
                    {activeStoryBrand.story.description}
                  </p>
                </div>

                {storySpotlightProduct && (
                  <a
                    href={activeStoryBrand.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 'var(--space-sm)',
                      padding: '8px 14px 8px 8px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'rgba(15, 15, 16, 0.56)',
                      backdropFilter: 'blur(12px)',
                      border: '1px solid rgba(255, 255, 255, 0.16)',
                      maxWidth: 'fit-content',
                    }}
                  >
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: 'var(--radius-sm)',
                        overflow: 'hidden',
                        flexShrink: 0,
                      }}
                    >
                      <BrandImage
                        src={storySpotlightProduct.image}
                        alt={storySpotlightProduct.name}
                        fallbackLabel={activeStoryBrand.name[0]}
                        accentColor={activeStoryBrand.accentColor}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: '0.64rem',
                          textTransform: 'uppercase',
                          letterSpacing: 'var(--tracking-wider)',
                          color: activeStoryBrand.accentSoft,
                        }}
                      >
                        Featured Ritual Essential
                      </div>
                      <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-semibold)' }}>
                        {storySpotlightProduct.name}
                      </div>
                    </div>
                    <IconArrowUpRight size={13} style={{ color: activeStoryBrand.accentSoft }} />
                  </a>
                )}

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 'var(--space-md)',
                    paddingTop: 'var(--space-md)',
                    borderTop: '1px solid var(--color-border-dark)',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)' }}>
                    {activeStoryBrand.categories.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        style={{
                          padding: '4px 12px',
                          borderRadius: 'var(--radius-pill)',
                          fontSize: 'var(--text-xs)',
                          backgroundColor: 'rgba(255, 255, 255, 0.1)',
                          border: '1px solid rgba(255, 255, 255, 0.16)',
                          color: 'var(--color-text-on-dark)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={activeStoryBrand.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-light"
                  >
                    <span>Visit {activeStoryBrand.domainLabel}</span>
                    <IconArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR BRANDS PORTFOLIO — FILTERABLE ASYMMETRIC BENTO GRID */}
      <section
        id="brands"
        className="reveal-section"
        style={{
          paddingBlock: 'var(--space-section-y)',
          backgroundColor: 'var(--color-surface)',
          borderTop: '1px solid var(--color-border)',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 'var(--space-lg)',
              marginBottom: 'var(--space-xl)',
            }}
          >
            <div>
              <span className="eyebrow" style={{ marginBottom: 'var(--space-xs)' }}>
                The Portfolio
              </span>
              <h2 style={{ fontSize: 'var(--text-h2-section)', margin: 0 }}>
                Our Four Houses
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)' }}>
              {[
                { id: 'all' as BentoFilter, label: 'All Brands' },
                ...BRANDS.map((b) => ({ id: b.filterKey as BentoFilter, label: b.filterLabel })),
              ].map((pill) => {
                const active = bentoFilter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setBentoFilter(pill.id)}
                    style={{
                      padding: '8px 18px',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: 'var(--text-xs)',
                      fontWeight: 'var(--weight-semibold)',
                      border: '1px solid',
                      borderColor: active ? 'var(--color-surface-dark)' : 'var(--color-border)',
                      backgroundColor: active ? 'var(--color-surface-dark)' : 'var(--color-bg)',
                      color: active ? 'var(--color-text-on-dark)' : 'var(--color-text-muted)',
                      transition: 'all var(--transition-fast)',
                    }}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bento-grid">
            {filteredBrands.map((brand) => {
              const spanClass =
                filteredBrands.length === 1 ? 'bento-span-12' : brand.bentoSpan;
              return (
                <article
                  key={brand.id}
                  className={`bento-card ${spanClass}`}
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                    borderRadius: 'var(--radius-lg)',
                    minHeight: '440px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: 'var(--space-card-pad-lg)',
                    color: 'var(--color-text-on-dark)',
                    background: brand.darkBg,
                  }}
                >
                  <div
                    className="bento-bg-media"
                    style={{ position: 'absolute', inset: 0, opacity: 0.58 }}
                  >
                    <BrandImage
                      src={brand.heroImage}
                      alt={`${brand.name} — ${brand.sector}`}
                      fallbackLabel={brand.name}
                      accentColor={brand.accentColor}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: brand.overlayGradient,
                    }}
                  />

                  {/* Oversized Translucent Editorial Index Watermark */}
                  <span
                    aria-hidden="true"
                    className="font-serif"
                    style={{
                      position: 'absolute',
                      right: '24px',
                      top: '36px',
                      fontSize: '6.5rem',
                      lineHeight: 1,
                      color: 'rgba(255, 255, 255, 0.07)',
                      pointerEvents: 'none',
                      userSelect: 'none',
                    }}
                  >
                    {brand.pillarNumber}
                  </span>

                  {/* Top Row: Clickable Source Domain + Sector */}
                  <div
                    style={{
                      position: 'relative',
                      zIndex: 10,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 'var(--space-sm)',
                      flexWrap: 'wrap',
                    }}
                  >
                    <a
                      href={brand.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="asset-source-link"
                      title={`Original assets & store: ${brand.domainLabel}`}
                    >
                      <span>Source: {brand.domainLabel}</span>
                      <IconArrowUpRight size={11} />
                    </a>
                    <span
                      style={{
                        fontSize: 'var(--text-xxs)',
                        fontWeight: 'var(--weight-semibold)',
                        letterSpacing: 'var(--tracking-widest)',
                        textTransform: 'uppercase',
                        color: brand.accentSoft,
                      }}
                    >
                      {brand.shortSector}
                    </span>
                  </div>

                  {/* Bottom Content */}
                  <div
                    style={{
                      position: 'relative',
                      zIndex: 10,
                      display: 'grid',
                      gap: 'var(--space-md)',
                      marginTop: 'auto',
                    }}
                  >
                    <div>
                      <div
                        className="font-serif"
                        style={{
                          fontStyle: 'italic',
                          fontSize: 'var(--text-sm)',
                          color: brand.accentSoft,
                          marginBottom: '2px',
                        }}
                      >
                        {brand.tagline}
                      </div>
                      <h3
                        style={{
                          fontSize: 'var(--text-h2-card)',
                          color: 'var(--color-surface)',
                          margin: 0,
                        }}
                      >
                        {brand.name}
                      </h3>
                      <p
                        style={{
                          fontSize: 'var(--text-sm)',
                          color: 'var(--color-text-on-dark-muted)',
                          marginTop: 'var(--space-xs)',
                          maxWidth: '470px',
                          lineHeight: 'var(--leading-relaxed)',
                        }}
                      >
                        {brand.shortDescription}
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)' }}>
                      {brand.featuredProducts.slice(0, 3).map((p) => (
                        <span
                          key={p.name}
                          style={{
                            padding: '4px 12px',
                            borderRadius: 'var(--radius-pill)',
                            fontSize: 'var(--text-xs)',
                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            border: '1px solid rgba(255, 255, 255, 0.16)',
                            color: 'var(--color-text-on-dark)',
                          }}
                        >
                          {p.name}
                        </span>
                      ))}
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: 'var(--space-sm)',
                        paddingTop: 'var(--space-xxs)',
                      }}
                    >
                      <a
                        href={brand.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn"
                        style={{
                          backgroundColor: brand.accentColor,
                          color: brand.ctaTextColor,
                        }}
                      >
                        <span>Visit Official Store</span>
                        <IconArrowUpRight size={14} />
                      </a>
                      <button
                        type="button"
                        onClick={() => setQuickViewBrand(brand)}
                        className="btn btn-outline-light"
                      >
                        <IconEye size={14} />
                        <span>Quick View</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div style={{ marginTop: 'var(--space-xxl)', textAlign: 'center' }}>
            <button
              type="button"
              onClick={() => onNavigate('/brands')}
              className="btn btn-outline"
            >
              <span>Open Full Brand Directory &amp; All Catalogs</span>
              <IconArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* 7. CONTACT STUDIO (AMBIENT OBSIDIAN) */}
      <section
        id="contact"
        className="reveal-section"
        style={{
          paddingBlock: 'var(--space-section-y)',
          backgroundColor: 'var(--color-bg)',
        }}
      >
        <div className="container">
          <div
            className="contact-studio-grid"
            style={{
              borderRadius: 'var(--radius-lg)',
              background:
                'radial-gradient(circle at 14% 18%, var(--color-studio-glow), transparent 44%), var(--color-surface-dark)',
              color: 'var(--color-text-on-dark)',
              padding: 'clamp(28px, 4.8vw, 64px)',
              border: '1px solid var(--color-border-dark)',
              boxShadow: 'var(--shadow-elevated)',
            }}
          >
            {/* Left Info Column */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 'var(--space-xxl)',
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: 'var(--text-xs)',
                    fontWeight: 'var(--weight-semibold)',
                    letterSpacing: 'var(--tracking-widest)',
                    textTransform: 'uppercase',
                    color: 'var(--color-gold)',
                  }}
                >
                  Contact Studio
                </span>
                <h2
                  style={{
                    fontSize: 'var(--text-h2-section)',
                    color: 'var(--color-surface)',
                    marginTop: 'var(--space-sm)',
                    marginBottom: 'var(--space-md)',
                    lineHeight: 'var(--leading-snug)',
                  }}
                >
                  Start a conversation{' '}
                  <span
                    style={{
                      fontStyle: 'italic',
                      fontWeight: 'var(--weight-regular)',
                      color: 'var(--color-gold-light)',
                    }}
                  >
                    with us.
                  </span>
                </h2>
                <p
                  style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-text-on-dark-muted)',
                    lineHeight: 'var(--leading-relaxed)',
                  }}
                >
                  Whether you&apos;re exploring wholesale distribution, brand collaborations, press
                  features, or order support across Uvelsa, VYRAAA, Worio, or Wilsora, our team is
                  ready to connect.
                </p>
              </div>

              <div style={{ display: 'grid', gap: 'var(--space-lg)' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: 'var(--space-md)',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 'var(--text-xxs)',
                        fontWeight: 'var(--weight-semibold)',
                        letterSpacing: 'var(--tracking-widest)',
                        textTransform: 'uppercase',
                        color: 'var(--color-text-on-dark-faint)',
                        marginBottom: 'var(--space-xxs)',
                      }}
                    >
                      Direct Desk
                    </div>
                    <a
                      href={`mailto:${ORG_INFO.primaryEmail}`}
                      style={{
                        fontSize: 'var(--text-sm)',
                        color: 'var(--color-surface)',
                        fontWeight: 'var(--weight-medium)',
                      }}
                    >
                      {ORG_INFO.primaryEmail}
                    </a>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 'var(--text-xxs)',
                        fontWeight: 'var(--weight-semibold)',
                        letterSpacing: 'var(--tracking-widest)',
                        textTransform: 'uppercase',
                        color: 'var(--color-text-on-dark-faint)',
                        marginBottom: 'var(--space-xxs)',
                      }}
                    >
                      Concierge Line
                    </div>
                    <a
                      href={`tel:${ORG_INFO.primaryPhone.replace(/\s+/g, '')}`}
                      style={{
                        fontSize: 'var(--text-sm)',
                        color: 'var(--color-surface)',
                        fontWeight: 'var(--weight-medium)',
                      }}
                    >
                      {ORG_INFO.primaryPhone}
                    </a>
                  </div>
                </div>

                <div
                  style={{
                    paddingTop: 'var(--space-lg)',
                    borderTop: '1px solid var(--color-border-dark)',
                  }}
                >
                  <div
                    style={{
                      fontSize: 'var(--text-xxs)',
                      fontWeight: 'var(--weight-semibold)',
                      letterSpacing: 'var(--tracking-widest)',
                      textTransform: 'uppercase',
                      color: 'var(--color-text-on-dark-faint)',
                      marginBottom: 'var(--space-sm)',
                    }}
                  >
                    Official Storefronts
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 'var(--space-sm)',
                      fontSize: 'var(--text-sm)',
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
                          gap: 'var(--space-xs)',
                          color: 'var(--color-text-on-dark-muted)',
                        }}
                      >
                        <span>{brand.name}</span>
                        <IconArrowUpRight size={13} style={{ color: brand.accentColor }} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Minimalist Underline Form */}
            <div>
              <form
                onSubmit={handleContactSubmit}
                noValidate
                style={{ display: 'grid', gap: 'var(--space-xl)' }}
              >
                <div>
                  <span
                    style={{
                      display: 'block',
                      fontSize: 'var(--text-xxs)',
                      fontWeight: 'var(--weight-semibold)',
                      letterSpacing: 'var(--tracking-widest)',
                      textTransform: 'uppercase',
                      color: 'var(--color-text-on-dark-faint)',
                      marginBottom: 'var(--space-sm)',
                    }}
                  >
                    Inquiry Category
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)' }}>
                    {INQUIRY_TOPICS.map((item) => {
                      const active = topic === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          style={{
                            padding: '7px 15px',
                            borderRadius: 'var(--radius-pill)',
                            fontSize: 'var(--text-xs)',
                            fontWeight: 'var(--weight-medium)',
                            border: '1px solid',
                            borderColor: active
                              ? 'var(--color-gold-light)'
                              : 'var(--color-border-dark)',
                            backgroundColor: active
                              ? 'var(--color-gold)'
                              : 'rgba(255,255,255,0.05)',
                            color: active
                              ? 'var(--color-surface-dark)'
                              : 'var(--color-text-on-dark-muted)',
                            transition: 'all var(--transition-fast)',
                          }}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: 'var(--space-lg)',
                  }}
                >
                  <div>
                    <label htmlFor="home-contact-name" style={darkLabelStyle}>
                      Full Name
                    </label>
                    <input
                      id="home-contact-name"
                      type="text"
                      required
                      placeholder="Aarav Sharma"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="underline-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="home-contact-email" style={darkLabelStyle}>
                      Email Address
                    </label>
                    <input
                      id="home-contact-email"
                      type="email"
                      required
                      placeholder="aarav@company.com"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="underline-input"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="home-contact-message" style={darkLabelStyle}>
                    Message
                  </label>
                  <textarea
                    id="home-contact-message"
                    rows={3}
                    required
                    placeholder="Share details about your inquiry..."
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="underline-input"
                    style={{ resize: 'none' }}
                  />
                </div>

                {formError && (
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-danger)' }}>
                    {formError}
                  </p>
                )}

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: 'var(--space-md)',
                  }}
                >
                  <button type="submit" className="btn btn-gold">
                    <span>Send Inquiry</span>
                    <IconArrowRight size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="btn btn-outline-light"
                  >
                    <span>All Brand Support Desks</span>
                  </button>
                </div>
              </form>

              {successMsg && (
                <div
                  style={{
                    marginTop: 'var(--space-lg)',
                    padding: 'var(--space-md)',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--color-success-bg)',
                    border: '1px solid var(--color-success-border)',
                  }}
                >
                  <div
                    style={{
                      fontSize: 'var(--text-sm)',
                      fontWeight: 'var(--weight-semibold)',
                      color: 'var(--color-surface)',
                    }}
                  >
                    Inquiry Received
                  </div>
                  <p
                    style={{
                      fontSize: 'var(--text-xs)',
                      color: 'var(--color-text-on-dark-muted)',
                      marginTop: 'var(--space-xxs)',
                    }}
                  >
                    {successMsg}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* RICH VISUAL QUICK VIEW MODAL */}
      {quickViewBrand && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="qv-title"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 'var(--z-modal)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'var(--space-md)',
          }}
        >
          <div
            onClick={() => setQuickViewBrand(null)}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(15, 15, 16, 0.76)',
              backdropFilter: 'blur(6px)',
            }}
          />

          <div
            style={{
              position: 'relative',
              zIndex: 10,
              width: '100%',
              maxWidth: '720px',
              maxHeight: '90svh',
              overflowY: 'auto',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'var(--color-surface)',
              boxShadow: 'var(--shadow-modal)',
              border: '1px solid var(--color-border)',
            }}
          >
            {/* Modal Banner */}
            <div
              style={{
                position: 'relative',
                height: '220px',
                background: quickViewBrand.darkBg,
                display: 'flex',
                alignItems: 'flex-end',
                padding: 'var(--space-lg)',
                color: 'var(--color-surface)',
              }}
            >
              <div style={{ position: 'absolute', inset: 0, opacity: 0.68 }}>
                <BrandImage
                  src={quickViewBrand.heroImage}
                  alt={quickViewBrand.name}
                  fallbackLabel={quickViewBrand.name}
                  accentColor={quickViewBrand.accentColor}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: quickViewBrand.overlayGradient,
                }}
              />

              <a
                href={quickViewBrand.url}
                target="_blank"
                rel="noopener noreferrer"
                className="asset-source-link"
                style={{
                  position: 'absolute',
                  top: 'var(--space-md)',
                  left: 'var(--space-md)',
                  zIndex: 20,
                }}
              >
                <span>Source: {quickViewBrand.domainLabel}</span>
                <IconArrowUpRight size={11} />
              </a>

              <button
                type="button"
                aria-label="Close Quick View"
                onClick={() => setQuickViewBrand(null)}
                style={{
                  position: 'absolute',
                  top: 'var(--space-md)',
                  right: 'var(--space-md)',
                  zIndex: 20,
                  width: '36px',
                  height: '36px',
                  borderRadius: 'var(--radius-pill)',
                  backgroundColor: 'rgba(255, 255, 255, 0.16)',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  color: 'var(--color-surface)',
                  fontSize: '1rem',
                }}
              >
                ✕
              </button>

              <div style={{ position: 'relative', zIndex: 10 }}>
                <span
                  style={{
                    fontSize: 'var(--text-xxs)',
                    fontWeight: 'var(--weight-semibold)',
                    letterSpacing: 'var(--tracking-widest)',
                    textTransform: 'uppercase',
                    color: quickViewBrand.accentSoft,
                  }}
                >
                  {quickViewBrand.pillarNumber} · {quickViewBrand.sector}
                </span>
                <h3
                  id="qv-title"
                  style={{
                    fontSize: '2.25rem',
                    color: 'var(--color-surface)',
                    margin: '4px 0 0',
                  }}
                >
                  {quickViewBrand.name}
                </h3>
              </div>
            </div>

            {/* Modal Body */}
            <div
              style={{
                padding: 'var(--space-card-pad-lg)',
                display: 'grid',
                gap: 'var(--space-lg)',
              }}
            >
              <div>
                <div style={modalSectionLabel}>Brand Overview</div>
                <p
                  style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-text-body)',
                    lineHeight: 'var(--leading-relaxed)',
                  }}
                >
                  {quickViewBrand.detailedDescription}
                </p>
              </div>

              {/* Visual 2x2 Product Mini-Grid */}
              <div>
                <div style={modalSectionLabel}>
                  Live Products on {quickViewBrand.domainLabel}
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: 'var(--space-sm)',
                  }}
                >
                  {quickViewBrand.featuredProducts.map((p) => (
                    <a
                      key={p.name}
                      href={quickViewBrand.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-sm)',
                        padding: '8px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--color-bg)',
                        border: '1px solid var(--color-border)',
                      }}
                    >
                      <div
                        style={{
                          width: '52px',
                          height: '52px',
                          borderRadius: '8px',
                          overflow: 'hidden',
                          flexShrink: 0,
                          backgroundColor: 'var(--color-bg-media)',
                        }}
                      >
                        <BrandImage
                          src={p.image}
                          alt={p.name}
                          fallbackLabel={quickViewBrand.name[0]}
                          accentColor={quickViewBrand.accentColor}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div
                          style={{
                            fontSize: '0.64rem',
                            fontWeight: 'var(--weight-semibold)',
                            textTransform: 'uppercase',
                            letterSpacing: 'var(--tracking-wide)',
                            color: 'var(--color-gold-deep)',
                          }}
                        >
                          {p.category}
                        </div>
                        <div
                          style={{
                            fontSize: 'var(--text-xs)',
                            fontWeight: 'var(--weight-semibold)',
                            color: 'var(--color-text-heading)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {p.name}
                        </div>
                      </div>
                      <IconArrowUpRight size={13} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
                    </a>
                  ))}
                </div>
              </div>

              <div
                style={{
                  padding: 'var(--space-md)',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--color-bg)',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: 'var(--space-sm)',
                }}
              >
                <div style={{ maxWidth: '440px' }}>
                  <div style={modalSectionLabel}>Brand Ethos</div>
                  <p
                    style={{
                      fontSize: 'var(--text-xs)',
                      color: 'var(--color-text-heading)',
                      lineHeight: 'var(--leading-normal)',
                    }}
                  >
                    {quickViewBrand.philosophy}
                  </p>
                </div>
                <div>
                  <div style={modalSectionLabel}>Direct Support</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                    {quickViewBrand.supportEmail}
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                    {quickViewBrand.supportPhone}
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 'var(--space-md)',
                }}
              >
                <span
                  style={{
                    fontSize: 'var(--text-xs)',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  Assets &amp; Storefront: {quickViewBrand.domainLabel}
                </span>
                <a
                  href={quickViewBrand.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>Shop on {quickViewBrand.name}</span>
                  <IconArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATION */}
      {toastMsg && (
        <div
          role="status"
          style={{
            position: 'fixed',
            bottom: 'var(--space-lg)',
            right: 'var(--space-lg)',
            zIndex: 'var(--z-toast)',
            maxWidth: '340px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--color-surface-dark)',
            color: 'var(--color-surface)',
            padding: 'var(--space-md) var(--space-lg)',
            boxShadow: 'var(--shadow-modal)',
            border: '1px solid var(--color-border-dark)',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-sm)',
            fontSize: 'var(--text-xs)',
            fontWeight: 'var(--weight-medium)',
          }}
        >
          <span style={{ color: 'var(--color-success)' }}>✓</span>
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}

const darkLabelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 'var(--text-xxs)',
  fontWeight: 'var(--weight-semibold)',
  letterSpacing: 'var(--tracking-widest)',
  textTransform: 'uppercase',
  color: 'var(--color-text-on-dark-faint)',
  marginBottom: 'var(--space-xs)',
};

const modalSectionLabel: React.CSSProperties = {
  fontSize: 'var(--text-xxs)',
  fontWeight: 'var(--weight-semibold)',
  letterSpacing: 'var(--tracking-widest)',
  textTransform: 'uppercase',
  color: 'var(--color-text-muted)',
  marginBottom: 'var(--space-xs)',
};
