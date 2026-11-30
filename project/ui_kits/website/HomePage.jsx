// Uses the compiled design-system bundle (window.FabricvilleDesignSystem_2dacda) —
// loaded via ds-bundle <script> before this file in index.html.
const { NavHeader, Footer, Eyebrow, Divider, Button, ProductCard } = window.FabricvilleDesignSystem_2dacda;

const PRODUCTS = [
  { id: 'curtains', label: 'Curtains & Drapes', caption: 'Made to measure', img: '../../assets/imagery/villa-1.jpg', description: 'Light does not simply enter a room — it is shaped by the fabric it first meets.' },
  { id: 'rugs', label: 'Rugs & Carpets', caption: 'Hand-selected', img: '../../assets/imagery/kalakriti-1.jpg', description: 'Woven with patience, selected with precision — texture that rewards a second glance.' },
  { id: 'wallpapers', label: 'Wallpapers', caption: 'Curated partners', img: '../../assets/imagery/villa-2.jpg', description: 'A wall is never just a wall — every collection gives a surface considered character.' },
  { id: 'flooring', label: 'Wooden Flooring', caption: 'BOEN & Egger', img: '../../assets/imagery/ideas-1.jpg', description: 'The ground beneath everything — Norwegian hardwood, refined laminates.' },
];

function HomePage({ onBookVisit }) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const el = document.getElementById('fv-scroll-root');
    if (!el) return;
    const fn = () => setScrolled(el.scrollTop > 60);
    el.addEventListener('scroll', fn);
    return () => el.removeEventListener('scroll', fn);
  }, []);

  return (
    <div style={{ background: '#FAFAF8', color: '#1A1614' }}>
      <div style={{ position: 'sticky', top: 0, zIndex: 100 }}>
        <NavHeader theme="dark" scrolled={scrolled} logo="../../assets/logo/fabricville-logo-on-brown.jpg" onBookVisit={onBookVisit} />
      </div>

      {/* Hero */}
      <section style={{ position: 'relative', height: 640, overflow: 'hidden', display: 'flex', alignItems: 'flex-end', marginTop: -72 }}>
        <img src="../../assets/imagery/villa-1.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,22,20,0.72) 0%, rgba(26,22,20,0.15) 55%, transparent 100%)' }} />
        <div style={{ position: 'relative', zIndex: 2, padding: '0 48px 56px', maxWidth: 1280, margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
          <Eyebrow style={{ marginBottom: 16 }}>Curated Living · Anand, India</Eyebrow>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 300, lineHeight: 1.08, letterSpacing: '-0.02em', color: '#fff', margin: '0 0 20px', maxWidth: 620 }}>
            Spaces that endure.<br />Details that <em style={{ color: '#E2CB9E', fontStyle: 'italic' }}>move.</em>
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 18, lineHeight: 1.7, color: 'rgba(255,255,255,0.78)', maxWidth: 440, margin: '0 0 32px' }}>
            For over two decades, Fabricville has devoted itself to rooms that hold warmth, carry memory, and speak in textures before a word is exchanged.
          </p>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            <Button variant="primary">Explore the Collection</Button>
            <Button variant="ghost">Our Story →</Button>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section style={{ padding: '80px 48px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px 64px', alignItems: 'center' }}>
          <div>
            <Eyebrow color="var(--color-fg-subtle)" style={{ marginBottom: 16 }}>The Fabricville Edit</Eyebrow>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 3vw, 40px)', fontWeight: 300, lineHeight: 1.2, letterSpacing: '-0.01em', margin: '0 0 20px' }}>
              Walk into a Fabricville room.<br />You will feel the difference<br /><em style={{ fontStyle: 'italic' }}>before you see it.</em>
            </h2>
            <Divider />
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 17, lineHeight: 1.8, color: 'var(--color-fg-muted)', maxWidth: 440, margin: 0 }}>
              Every textile we carry has been held, considered, and chosen with intention. Not for the catalogue — for the room. For the life lived inside it.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
            <img src="../../assets/imagery/ideas-2.jpg" alt="" style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover' }} />
            <img src="../../assets/imagery/aurelia.jpg" alt="" style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', marginTop: 28 }} />
          </div>
        </div>
      </section>

      {/* Products */}
      <section style={{ background: 'var(--color-bg-subtle)', padding: '72px 48px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48 }}>
            <div>
              <Eyebrow color="var(--color-fg-subtle)" style={{ marginBottom: 10 }}>What We Carry</Eyebrow>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 3vw, 38px)', fontWeight: 300, margin: 0 }}>The Collection</h2>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
            {PRODUCTS.map((p) => (
              <ProductCard key={p.id} image={p.img} caption={p.caption} label={p.label} description={p.description} />
            ))}
          </div>
        </div>
      </section>

      {/* Heritage / Kalakriti */}
      <section style={{ background: 'var(--fv-brown-500, #7D6651)', padding: '80px 48px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
          <div>
            <Eyebrow style={{ marginBottom: 14, color: 'rgba(201,168,112,0.8)' }}>Heritage Line</Eyebrow>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 3.2vw, 42px)', fontWeight: 300, lineHeight: 1.15, color: '#fff', margin: '0 0 20px' }}>
              Kalakriti — <em style={{ color: '#E2CB9E', fontStyle: 'italic' }}>woven memory.</em>
            </h2>
            <Divider />
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 17, lineHeight: 1.8, color: 'rgba(255,255,255,0.75)', margin: '0 0 28px', maxWidth: 400 }}>
              Drawn from India's textile heritage, the Kalakriti line brings geometric precision and artisan warmth into the contemporary home.
            </p>
            <Button variant="outline" style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', border: '1px solid rgba(201,168,112,0.4)' }}>Discover Kalakriti</Button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
            <img src="../../assets/imagery/kalakriti-2.jpg" alt="" style={{ width: '100%', aspectRatio: '2/3', objectFit: 'cover' }} />
            <img src="../../assets/imagery/kalakriti-1.jpg" alt="" style={{ width: '100%', aspectRatio: '2/3', objectFit: 'cover', marginTop: 36 }} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 48px', textAlign: 'center' }}>
        <div style={{ maxWidth: 640, margin: '0 auto' }}>
          <Eyebrow color="var(--color-fg-subtle)" center style={{ marginBottom: 16 }}>Visit Us</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 300, lineHeight: 1.2, margin: '0 0 14px' }}>
            Some things are meant to be felt — not browsed.
          </h2>
          <Divider center />
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 17, lineHeight: 1.8, color: 'var(--color-fg-muted)', margin: '0 0 32px' }}>
            Our showroom in Anand holds every fabric, every texture. Come with a brief — or simply come curious.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button variant="primary">Explore the Collection</Button>
            <Button variant="outline">Book a Consultation</Button>
          </div>
        </div>
      </section>

      <Footer logo="../../assets/logo/fabricville-logo-on-brown.jpg" />
    </div>
  );
}

window.HomePage = HomePage;
