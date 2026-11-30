import React from 'react';

/** Small uppercase kicker label used above headings and on image captions —
 * e.g. "Curated Living · Anand, India", "Made to measure". Always wide-tracked
 * Raleway, gold by default. */
export function Eyebrow({ children, color = 'var(--color-accent-hover)', center = false, style = {} }) {
  return (
    <span
      style={{
        fontFamily: 'var(--font-ui)',
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: '0.3em',
        textTransform: 'uppercase',
        color,
        display: 'block',
        textAlign: center ? 'center' : 'left',
        ...style,
      }}
    >
      {children}
    </span>
  );
}
