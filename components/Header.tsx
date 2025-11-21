import Link from 'next/link';
import React from 'react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function Header({ title, subtitle, ctaHref, ctaLabel }: HeaderProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
      <div>
        <div style={{ fontSize: 12, letterSpacing: '0.08em', color: 'var(--muted)', textTransform: 'uppercase' }}>Control</div>
        <h1 style={{ margin: 4, fontSize: 28 }}>{title}</h1>
        {subtitle && (
          <p style={{ margin: 0, color: 'var(--muted)' }}>
            {subtitle}
          </p>
        )}
      </div>
      {ctaHref && ctaLabel && (
        <Link
          href={ctaHref}
          className="gradient-border"
          style={{
            padding: '0.75rem 1rem',
            borderRadius: 10,
            fontWeight: 700
          }}
        >
          {ctaLabel}
        </Link>
      )}
    </div>
  );
}
