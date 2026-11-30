import React from 'react';
import { Eyebrow } from '../core/Eyebrow.jsx';

/** The product/collection tile used in "What We Carry" grids — image, small
 * gold caption, serif title, one-line sans description. Image scales up
 * slightly on hover; no card border/shadow. */
export function ProductCard({ image, caption, label, description, onClick, style = {} }) {
  const imgRef = React.useRef(null);
  return (
    <div
      style={{ cursor: 'pointer', ...style }}
      onMouseEnter={() => { if (imgRef.current) imgRef.current.style.transform = 'scale(1.04)'; }}
      onMouseLeave={() => { if (imgRef.current) imgRef.current.style.transform = 'scale(1)'; }}
      onClick={onClick}
    >
      <div style={{ overflow: 'hidden', marginBottom: 16 }}>
        <img
          ref={imgRef}
          src={image}
          alt={label}
          style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', transition: 'transform 600ms ease-out', display: 'block' }}
        />
      </div>
      <Eyebrow style={{ marginBottom: 8 }}>{caption}</Eyebrow>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 400, color: 'var(--color-fg)', marginBottom: 8 }}>
        {label}
      </div>
      <p style={{ fontFamily: 'var(--font-ui)', fontSize: 12, lineHeight: 1.7, color: 'var(--color-fg-subtle)', margin: 0 }}>
        {description}
      </p>
    </div>
  );
}
