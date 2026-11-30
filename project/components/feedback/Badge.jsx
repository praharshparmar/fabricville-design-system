import React from 'react';

/** Small text tag used on product cards and pillow/pattern captions —
 * e.g. "Core Collection", "Heritage Line", "Partner Brands". Plain text
 * treatment (no pill/chip container) matching the brand's flat, line-driven
 * visual language — never a rounded colored badge. */
export function Badge({ children, style = {} }) {
  return (
    <span
      style={{
        fontFamily: 'var(--font-ui)',
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: 'var(--color-accent-hover)',
        borderBottom: '1px solid var(--color-accent)',
        paddingBottom: 2,
        ...style,
      }}
    >
      {children}
    </span>
  );
}
