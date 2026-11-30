import React from 'react';

/** The dark-brown marketing-site footer — logo + tagline + address column,
 * three link columns, copyright bar. */
export function Footer({ logo = 'assets/logo/fabricville-logo-on-brown.jpg', style = {} }) {
  const cols = [
    { head: 'Products', links: ['Curtains & Drapes', 'Rugs & Carpets', 'Wallpapers', 'Wooden Flooring', 'Cushion Covers'] },
    { head: 'Collections', links: ['Kalakriti', 'Élitis Partner', 'BOEN Flooring', 'King Koil', 'Designer Resources'] },
    { head: 'Company', links: ['About Us', 'Our Story', 'Showroom Visit', 'Contact Us'] },
  ];
  return (
    <footer style={{ background: 'var(--fv-brown-900, #2A1C14)', ...style }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '64px 48px 32px', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48 }}>
        <div>
          <img src={logo} alt="Fabricville" style={{ height: 28, marginBottom: 20, display: 'block' }} />
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 300, fontStyle: 'italic', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, maxWidth: 260, marginBottom: 20 }}>
            "Spaces that endure. Details that move."
          </p>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'rgba(255,255,255,0.4)', lineHeight: 1.8 }}>
            <div>'Blue Corridor', 1st Floor, 80 Feet Road</div>
            <div>V.V. Nagar, Anand, Gujarat — India</div>
            <div>info@fabricville.in · www.fabricville.in</div>
          </div>
        </div>
        {cols.map((col) => (
          <div key={col.head}>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 600, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: 20 }}>
              {col.head}
            </div>
            {col.links.map((link) => (
              <a key={link} style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none', marginBottom: 10, cursor: 'pointer' }}>
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '20px 48px', maxWidth: 1280, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em' }}>© 2026 Fabricville. All rights reserved.</span>
        <span style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.06em' }}>Anand · Gujarat · India</span>
      </div>
    </footer>
  );
}
