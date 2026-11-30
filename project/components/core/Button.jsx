import React from 'react';

const base = {
  fontFamily: "var(--font-ui)",
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: '0.25em',
  textTransform: 'uppercase',
  border: 'none',
  borderRadius: 'var(--radius-sm)',
  cursor: 'pointer',
  transition: 'background var(--transition-base), color var(--transition-base), border-color var(--transition-base)',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
};

const sizes = {
  md: { padding: '14px 36px' },
  sm: { padding: '10px 22px', fontSize: 9 },
};

const variants = {
  primary: {
    background: 'var(--color-brand)',
    color: 'var(--color-fg-on-brand)',
  },
  'primary-hover': { background: 'var(--color-brand-hover)' },
  ghost: {
    background: 'none',
    color: 'rgba(255,255,255,0.85)',
    borderBottom: '1px solid rgba(201,168,112,0.5)',
    borderRadius: 0,
    padding: '14px 0',
  },
  outline: {
    background: 'none',
    color: 'var(--color-fg-muted)',
    border: '1px solid var(--color-border)',
  },
};

/** Fabricville's single button primitive — three flat variants used across the
 * marketing site: solid brand-brown, hairline ghost (on dark/hero), and
 * outline (secondary actions on light backgrounds). No shadows, no rounded pill —
 * uppercase Raleway label with wide tracking is what reads "Fabricville". */
export function Button({ variant = 'primary', size = 'md', children, style = {}, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const variantStyle = variants[variant] || variants.primary;
  const hoverBg = variant === 'primary' && hover ? { background: 'var(--color-brand-hover)' } : {};
  return (
    <button
      style={{ ...base, ...sizes[size], ...variantStyle, ...hoverBg, ...style }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...rest}
    >
      {children}
    </button>
  );
}
