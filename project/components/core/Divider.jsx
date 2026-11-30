import React from 'react';

/** The recurring 48px gold hairline that appears under nearly every heading
 * in Fabricville's marketing pages — the brand's signature quiet flourish. */
export function Divider({ center = false, style = {} }) {
  return (
    <div
      style={{
        width: 48,
        height: 1,
        background: 'var(--color-accent)',
        margin: center ? '20px auto' : '20px 0',
        ...style,
      }}
    />
  );
}
