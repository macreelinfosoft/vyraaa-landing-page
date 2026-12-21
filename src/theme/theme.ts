/**
 * Centralized Design System & Theme Configuration for VYRAAA.
 *
 * Edit any value in `THEME` below — colors, brand palettes, typography, spacing,
 * layout dimensions, border radii, shadows, or transitions — and it will
 * automatically propagate across the entire app via CSS custom properties.
 */

export const THEME = {
  colors: {
    // Surfaces & backgrounds
    bg: '#FAF8F5', // Warm Alabaster
    bgAlt: '#F3EFE8', // Editorial Stone
    bgSubtle: '#FCFBF9',
    bgMedia: '#EAE5DC',
    surface: '#FFFFFF',
    surfaceGlass: 'rgba(250, 248, 245, 0.84)',
    surfaceGlassStrong: 'rgba(255, 255, 255, 0.92)',
    surfaceDark: '#0F0F10', // Deep Obsidian
    surfaceDarkHover: '#232326', // Brushed Graphite
    surfaceDarkAlt: '#171719',
    surfaceDarkGlass: 'rgba(15, 15, 16, 0.64)',

    // Text
    textHeading: '#111112',
    textBody: '#3D3D43',
    textMuted: '#68666E',
    textOnDark: '#FAF8F5',
    textOnDarkMuted: 'rgba(250, 248, 245, 0.76)',
    textOnDarkFaint: 'rgba(250, 248, 245, 0.48)',

    // Borders
    border: '#E5E0D8',
    borderStrong: '#CFC8BC',
    borderSubtle: 'rgba(17, 17, 18, 0.08)',
    borderDark: 'rgba(255, 255, 255, 0.12)',
    borderDarkStrong: 'rgba(255, 255, 255, 0.24)',

    // House accents
    gold: '#C8925A',
    goldDeep: '#9A6836',
    goldLight: '#E7BE92',
    goldTint: 'rgba(200, 146, 90, 0.12)',
    heroGlow: 'rgba(200, 146, 90, 0.15)',
    studioGlow: 'rgba(200, 146, 90, 0.18)',
    hoverTint: 'rgba(17, 17, 18, 0.035)',
    success: '#34D399',
    successBg: 'rgba(16, 185, 129, 0.12)',
    successBorder: 'rgba(52, 211, 153, 0.28)',
    danger: '#FB7185',

    // Per-brand editorial palettes
    brands: {
      uvelsa: {
        accent: '#CFA88E',
        accentSoft: '#EFE0D4',
        deep: '#4A2520',
        darkBg: 'linear-gradient(140deg, #4D2620 0%, #1F100E 100%)',
        overlay:
          'linear-gradient(to top, rgba(22,11,10,0.96) 0%, rgba(58,28,24,0.52) 52%, rgba(10,6,6,0.22) 100%)',
        badgeBg: '#F6EDE7',
        ctaText: '#1A0D0B',
      },
      vyraaa: {
        accent: '#CE945C',
        accentSoft: '#ECC7A0',
        deep: '#1C1713',
        darkBg: 'linear-gradient(140deg, #302318 0%, #120F0D 100%)',
        overlay:
          'linear-gradient(to top, rgba(16,13,11,0.96) 0%, rgba(32,25,20,0.54) 52%, rgba(10,8,7,0.22) 100%)',
        badgeBg: '#F7F0E6',
        ctaText: '#14100D',
      },
      worio: {
        accent: '#6C8FF0',
        accentSoft: '#B6CBF9',
        deep: '#121824',
        darkBg: 'linear-gradient(140deg, #1B2538 0%, #0B0F17 100%)',
        overlay:
          'linear-gradient(to top, rgba(10,14,22,0.96) 0%, rgba(20,28,44,0.54) 52%, rgba(8,10,16,0.22) 100%)',
        badgeBg: '#ECF2FA',
        ctaText: '#FFFFFF',
      },
      wilsora: {
        accent: '#94A68F',
        accentSoft: '#D1DDD0',
        deep: '#1B231C',
        darkBg: 'linear-gradient(140deg, #263228 0%, #111712 100%)',
        overlay:
          'linear-gradient(to top, rgba(14,20,15,0.96) 0%, rgba(28,37,30,0.54) 52%, rgba(8,12,9,0.22) 100%)',
        badgeBg: '#EEF3EC',
        ctaText: '#101611',
      },
    },
  },

  typography: {
    fontSerif: "'Playfair Display', Georgia, 'Times New Roman', serif",
    fontSans:
      "'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontMono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    baseSize: '16px',

    sizes: {
      xxs: '0.65rem',
      xs: '0.73rem',
      sm: '0.84rem',
      base: '0.94rem',
      md: '1.05rem',
      lg: '1.25rem',
      xl: '1.55rem',
      h3: '1.5rem',
      h2Card: 'clamp(1.95rem, 2.9vw, 2.8rem)',
      h2Section: 'clamp(2.1rem, 3.8vw, 3.2rem)',
      h1Page: 'clamp(2.4rem, 4.8vw, 3.7rem)',
      h1Hero: 'clamp(2.65rem, 5.4vw, 4.35rem)',
    },

    weights: {
      light: 300,
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },

    lineHeights: {
      tight: 1.03,
      snug: 1.18,
      normal: 1.6,
      relaxed: 1.74,
    },

    letterSpacing: {
      tight: '-0.022em',
      normal: '0.02em',
      wide: '0.08em',
      wider: '0.14em',
      widest: '0.2em',
      brandSub: '0.24em',
    },
  },

  spacing: {
    xxs: '4px',
    xs: '8px',
    sm: '12px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
    xxxl: '68px',
    sectionY: '96px',
    sectionYCompact: '72px',
    heroTop: '36px',
    heroBottom: '68px',
    pageHeaderTop: '72px',
    pageHeaderBottom: '56px',
    cardPad: '26px',
    cardPadLg: '38px',
    gridGap: '24px',
    gridGapLg: '48px',
  },

  layout: {
    containerMaxWidth: '1280px',
    containerPadMobile: '20px',
    containerPadDesktop: '36px',
    headerHeight: '78px',
    topbarHeight: '36px',
    heroAccordionHeight: '590px',
  },

  radii: {
    sm: '10px',
    md: '18px',
    lg: '28px',
    pill: '999px',
  },

  shadows: {
    soft: '0 12px 34px -14px rgba(17, 17, 18, 0.08)',
    elevated: '0 20px 44px -18px rgba(17, 17, 18, 0.14)',
    hover: '0 30px 64px -22px rgba(17, 17, 18, 0.24)',
    modal: '0 36px 80px -20px rgba(0, 0, 0, 0.52)',
    buttonDark: '0 12px 26px -10px rgba(15, 15, 16, 0.48)',
  },

  transitions: {
    fast: '0.22s cubic-bezier(0.22, 1, 0.36, 1)',
    base: '0.42s cubic-bezier(0.22, 1, 0.36, 1)',
    slow: '0.72s cubic-bezier(0.22, 1, 0.36, 1)',
    pageFade: '0.4s cubic-bezier(0.22, 1, 0.36, 1)',
    storyDurationMs: 5400,
  },

  zIndex: {
    sticky: 50,
    modal: 60,
    toast: 70,
  },
} as const;

export type ThemeConfig = typeof THEME;

/**
 * Applies all tokens from `THEME` onto `:root` as CSS custom properties.
 * Called once at app startup in `src/main.tsx`.
 */
export function applyTheme(theme: ThemeConfig = THEME): void {
  const root = document.documentElement;
  const set = (name: string, value: string | number) => {
    root.style.setProperty(name, String(value));
  };

  // Colors
  set('--color-bg', theme.colors.bg);
  set('--color-bg-alt', theme.colors.bgAlt);
  set('--color-bg-subtle', theme.colors.bgSubtle);
  set('--color-bg-media', theme.colors.bgMedia);
  set('--color-surface', theme.colors.surface);
  set('--color-surface-glass', theme.colors.surfaceGlass);
  set('--color-surface-glass-strong', theme.colors.surfaceGlassStrong);
  set('--color-surface-dark', theme.colors.surfaceDark);
  set('--color-surface-dark-hover', theme.colors.surfaceDarkHover);
  set('--color-surface-dark-alt', theme.colors.surfaceDarkAlt);
  set('--color-surface-dark-glass', theme.colors.surfaceDarkGlass);

  set('--color-text-heading', theme.colors.textHeading);
  set('--color-text-body', theme.colors.textBody);
  set('--color-text-muted', theme.colors.textMuted);
  set('--color-text-on-dark', theme.colors.textOnDark);
  set('--color-text-on-dark-muted', theme.colors.textOnDarkMuted);
  set('--color-text-on-dark-faint', theme.colors.textOnDarkFaint);

  set('--color-border', theme.colors.border);
  set('--color-border-strong', theme.colors.borderStrong);
  set('--color-border-subtle', theme.colors.borderSubtle);
  set('--color-border-dark', theme.colors.borderDark);
  set('--color-border-dark-strong', theme.colors.borderDarkStrong);

  set('--color-gold', theme.colors.gold);
  set('--color-gold-deep', theme.colors.goldDeep);
  set('--color-gold-light', theme.colors.goldLight);
  set('--color-gold-tint', theme.colors.goldTint);
  set('--color-hero-glow', theme.colors.heroGlow);
  set('--color-studio-glow', theme.colors.studioGlow);
  set('--color-hover-tint', theme.colors.hoverTint);
  set('--color-success', theme.colors.success);
  set('--color-success-bg', theme.colors.successBg);
  set('--color-success-border', theme.colors.successBorder);
  set('--color-danger', theme.colors.danger);

  // Typography
  set('--font-serif', theme.typography.fontSerif);
  set('--font-sans', theme.typography.fontSans);
  set('--font-mono', theme.typography.fontMono);
  set('--font-base-size', theme.typography.baseSize);

  set('--text-xxs', theme.typography.sizes.xxs);
  set('--text-xs', theme.typography.sizes.xs);
  set('--text-sm', theme.typography.sizes.sm);
  set('--text-base', theme.typography.sizes.base);
  set('--text-md', theme.typography.sizes.md);
  set('--text-lg', theme.typography.sizes.lg);
  set('--text-xl', theme.typography.sizes.xl);
  set('--text-h3', theme.typography.sizes.h3);
  set('--text-h2-card', theme.typography.sizes.h2Card);
  set('--text-h2-section', theme.typography.sizes.h2Section);
  set('--text-h1-page', theme.typography.sizes.h1Page);
  set('--text-h1-hero', theme.typography.sizes.h1Hero);

  set('--weight-light', theme.typography.weights.light);
  set('--weight-regular', theme.typography.weights.regular);
  set('--weight-medium', theme.typography.weights.medium);
  set('--weight-semibold', theme.typography.weights.semibold);
  set('--weight-bold', theme.typography.weights.bold);

  set('--leading-tight', theme.typography.lineHeights.tight);
  set('--leading-snug', theme.typography.lineHeights.snug);
  set('--leading-normal', theme.typography.lineHeights.normal);
  set('--leading-relaxed', theme.typography.lineHeights.relaxed);

  set('--tracking-tight', theme.typography.letterSpacing.tight);
  set('--tracking-normal', theme.typography.letterSpacing.normal);
  set('--tracking-wide', theme.typography.letterSpacing.wide);
  set('--tracking-wider', theme.typography.letterSpacing.wider);
  set('--tracking-widest', theme.typography.letterSpacing.widest);
  set('--tracking-brand-sub', theme.typography.letterSpacing.brandSub);

  // Spacing
  set('--space-xxs', theme.spacing.xxs);
  set('--space-xs', theme.spacing.xs);
  set('--space-sm', theme.spacing.sm);
  set('--space-md', theme.spacing.md);
  set('--space-lg', theme.spacing.lg);
  set('--space-xl', theme.spacing.xl);
  set('--space-xxl', theme.spacing.xxl);
  set('--space-xxxl', theme.spacing.xxxl);
  set('--space-section-y', theme.spacing.sectionY);
  set('--space-section-y-compact', theme.spacing.sectionYCompact);
  set('--space-hero-top', theme.spacing.heroTop);
  set('--space-hero-bottom', theme.spacing.heroBottom);
  set('--space-page-header-top', theme.spacing.pageHeaderTop);
  set('--space-page-header-bottom', theme.spacing.pageHeaderBottom);
  set('--space-card-pad', theme.spacing.cardPad);
  set('--space-card-pad-lg', theme.spacing.cardPadLg);
  set('--space-grid-gap', theme.spacing.gridGap);
  set('--space-grid-gap-lg', theme.spacing.gridGapLg);

  // Layout
  set('--container-max-width', theme.layout.containerMaxWidth);
  set('--container-pad-mobile', theme.layout.containerPadMobile);
  set('--container-pad-desktop', theme.layout.containerPadDesktop);
  set('--header-height', theme.layout.headerHeight);
  set('--topbar-height', theme.layout.topbarHeight);
  set('--hero-accordion-height', theme.layout.heroAccordionHeight);

  // Radii
  set('--radius-sm', theme.radii.sm);
  set('--radius-md', theme.radii.md);
  set('--radius-lg', theme.radii.lg);
  set('--radius-pill', theme.radii.pill);

  // Shadows
  set('--shadow-soft', theme.shadows.soft);
  set('--shadow-elevated', theme.shadows.elevated);
  set('--shadow-hover', theme.shadows.hover);
  set('--shadow-modal', theme.shadows.modal);
  set('--shadow-button-dark', theme.shadows.buttonDark);

  // Transitions
  set('--transition-fast', theme.transitions.fast);
  set('--transition-base', theme.transitions.base);
  set('--transition-slow', theme.transitions.slow);
  set('--transition-page-fade', theme.transitions.pageFade);
  set('--story-duration', `${theme.transitions.storyDurationMs}ms`);

  // Z-index
  set('--z-sticky', theme.zIndex.sticky);
  set('--z-modal', theme.zIndex.modal);
  set('--z-toast', theme.zIndex.toast);
}
