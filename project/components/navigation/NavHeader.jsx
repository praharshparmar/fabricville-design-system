import React from 'react';
import { Button } from '../core/Button.jsx';

/** The fixed marketing-site header: transparent-on-hero, solid cream once
 * scrolled, logo left, nav center, "Book a Visit" button right. */
export function NavHeader({ theme = 'light', scrolled = false, logo = 'assets/logo/fabricville-logo-on-brown.jpg', items = ['Curtains', 'Rugs', 'Wallpapers', 'Flooring', 'Collections'], onBookVisit, style = {} }) {
  const isDark = theme === 'dark';
  const bg = scrolled ? 'rgba(250,250,248,0.97)' : isDark ? 'transparent' : 'rgba(250,250,248,0.97)';
  const textColor = scrolled ? '#3E2C22' : isDark ? 'rgba(255,255,255,0.9)' : '#3E2C22';
  return (
    <header
      style={{
        position: 'relative',
        background: bg,
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
        transition: 'all 500ms ease-out',
        ...style,
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 48px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <img src={logo} alt="Fabricville" style={{ height: 30, objectFit: 'contain' }} />
        <nav style={{ display: 'flex', gap: 36 }}>
          {items.map((item) => (
            <a key={item} style={{ fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', textDecoration: 'none', color: textColor, cursor: 'pointer' }}>
              {item}
            </a>
          ))}
        </nav>
        <Button variant="primary" size="sm" onClick={onBookVisit}>Book a Visit</Button>
      </div>
    </header>
  );
}
