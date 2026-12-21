import { useState } from 'react';
import { THEME } from '../theme/theme';

interface BrandImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  accentColor?: string;
  sourceUrl?: string;
  sourceLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function BrandImage({
  src,
  alt,
  fallbackLabel,
  accentColor = THEME.colors.gold,
  sourceUrl,
  sourceLabel,
  className,
  style,
}: BrandImageProps) {
  const [failed, setFailed] = useState(false);

  const imageEl =
    failed || !src ? (
      <div
        className={className}
        style={{
          ...style,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: `linear-gradient(145deg, ${accentColor}22, ${accentColor}44)`,
          color: 'var(--color-text-on-dark)',
          padding: 'var(--space-lg)',
          textAlign: 'center',
        }}
        role="img"
        aria-label={alt}
      >
        <span
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'var(--text-lg)',
            letterSpacing: 'var(--tracking-wider)',
            textTransform: 'uppercase',
          }}
        >
          {fallbackLabel}
        </span>
      </div>
    ) : (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className={className}
        style={style}
      />
    );

  if (!sourceUrl) {
    return imageEl;
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {imageEl}
      <a
        href={sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="asset-source-link"
        title={`Original asset sourced from ${sourceLabel ?? sourceUrl}`}
        style={{
          position: 'absolute',
          bottom: 'var(--space-sm)',
          right: 'var(--space-sm)',
          zIndex: 15,
        }}
      >
        <span>Source: {sourceLabel ?? sourceUrl}</span>
        <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
