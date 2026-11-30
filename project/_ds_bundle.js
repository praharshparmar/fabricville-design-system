/* @ds-bundle: {"format":4,"namespace":"FabricvilleDesignSystem_2dacda","components":[{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Divider","sourcePath":"components/core/Divider.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Badge","sourcePath":"components/feedback/Badge.jsx"},{"name":"ProductCard","sourcePath":"components/marketing/ProductCard.jsx"},{"name":"Footer","sourcePath":"components/navigation/Footer.jsx"},{"name":"NavHeader","sourcePath":"components/navigation/NavHeader.jsx"}],"sourceHashes":{"components/core/Button.jsx":"9f759e8ee67a","components/core/Divider.jsx":"4ce6487f23c5","components/core/Eyebrow.jsx":"e0a2014f5e8c","components/feedback/Badge.jsx":"828609972b9f","components/marketing/ProductCard.jsx":"3c8ded60fce2","components/navigation/Footer.jsx":"541394b7c906","components/navigation/NavHeader.jsx":"0783af474479","ui_kits/website/HomePage.jsx":"b62997a7ae04"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.FabricvilleDesignSystem_2dacda = window.FabricvilleDesignSystem_2dacda || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
  gap: 8
};
const sizes = {
  md: {
    padding: '14px 36px'
  },
  sm: {
    padding: '10px 22px',
    fontSize: 9
  }
};
const variants = {
  primary: {
    background: 'var(--color-brand)',
    color: 'var(--color-fg-on-brand)'
  },
  'primary-hover': {
    background: 'var(--color-brand-hover)'
  },
  ghost: {
    background: 'none',
    color: 'rgba(255,255,255,0.85)',
    borderBottom: '1px solid rgba(201,168,112,0.5)',
    borderRadius: 0,
    padding: '14px 0'
  },
  outline: {
    background: 'none',
    color: 'var(--color-fg-muted)',
    border: '1px solid var(--color-border)'
  }
};

/** Fabricville's single button primitive — three flat variants used across the
 * marketing site: solid brand-brown, hairline ghost (on dark/hero), and
 * outline (secondary actions on light backgrounds). No shadows, no rounded pill —
 * uppercase Raleway label with wide tracking is what reads "Fabricville". */
function Button({
  variant = 'primary',
  size = 'md',
  children,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const variantStyle = variants[variant] || variants.primary;
  const hoverBg = variant === 'primary' && hover ? {
    background: 'var(--color-brand-hover)'
  } : {};
  return /*#__PURE__*/React.createElement("button", _extends({
    style: {
      ...base,
      ...sizes[size],
      ...variantStyle,
      ...hoverBg,
      ...style
    },
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Divider.jsx
try { (() => {
/** The recurring 48px gold hairline that appears under nearly every heading
 * in Fabricville's marketing pages — the brand's signature quiet flourish. */
function Divider({
  center = false,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 1,
      background: 'var(--color-accent)',
      margin: center ? '20px auto' : '20px 0',
      ...style
    }
  });
}
Object.assign(__ds_scope, { Divider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Divider.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
/** Small uppercase kicker label used above headings and on image captions —
 * e.g. "Curated Living · Anand, India", "Made to measure". Always wide-tracked
 * Raleway, gold by default. */
function Eyebrow({
  children,
  color = 'var(--color-accent-hover)',
  center = false,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-ui)',
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: '0.3em',
      textTransform: 'uppercase',
      color,
      display: 'block',
      textAlign: center ? 'center' : 'left',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Badge.jsx
try { (() => {
/** Small text tag used on product cards and pillow/pattern captions —
 * e.g. "Core Collection", "Heritage Line", "Partner Brands". Plain text
 * treatment (no pill/chip container) matching the brand's flat, line-driven
 * visual language — never a rounded colored badge. */
function Badge({
  children,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-ui)',
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      color: 'var(--color-accent-hover)',
      borderBottom: '1px solid var(--color-accent)',
      paddingBottom: 2,
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Badge.jsx", error: String((e && e.message) || e) }); }

// components/marketing/ProductCard.jsx
try { (() => {
/** The product/collection tile used in "What We Carry" grids — image, small
 * gold caption, serif title, one-line sans description. Image scales up
 * slightly on hover; no card border/shadow. */
function ProductCard({
  image,
  caption,
  label,
  description,
  onClick,
  style = {}
}) {
  const imgRef = React.useRef(null);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      cursor: 'pointer',
      ...style
    },
    onMouseEnter: () => {
      if (imgRef.current) imgRef.current.style.transform = 'scale(1.04)';
    },
    onMouseLeave: () => {
      if (imgRef.current) imgRef.current.style.transform = 'scale(1)';
    },
    onClick: onClick
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: 'hidden',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("img", {
    ref: imgRef,
    src: image,
    alt: label,
    style: {
      width: '100%',
      aspectRatio: '3/4',
      objectFit: 'cover',
      transition: 'transform 600ms ease-out',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, {
    style: {
      marginBottom: 8
    }
  }, caption), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 20,
      fontWeight: 400,
      color: 'var(--color-fg)',
      marginBottom: 8
    }
  }, label), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-ui)',
      fontSize: 12,
      lineHeight: 1.7,
      color: 'var(--color-fg-subtle)',
      margin: 0
    }
  }, description));
}
Object.assign(__ds_scope, { ProductCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/ProductCard.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Footer.jsx
try { (() => {
/** The dark-brown marketing-site footer — logo + tagline + address column,
 * three link columns, copyright bar. */
function Footer({
  logo = 'assets/logo/fabricville-logo-on-brown.jpg',
  style = {}
}) {
  const cols = [{
    head: 'Products',
    links: ['Curtains & Drapes', 'Rugs & Carpets', 'Wallpapers', 'Wooden Flooring', 'Cushion Covers']
  }, {
    head: 'Collections',
    links: ['Kalakriti', 'Élitis Partner', 'BOEN Flooring', 'King Koil', 'Designer Resources']
  }, {
    head: 'Company',
    links: ['About Us', 'Our Story', 'Showroom Visit', 'Contact Us']
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--fv-brown-900, #2A1C14)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '64px 48px 32px',
      display: 'grid',
      gridTemplateColumns: '2fr 1fr 1fr 1fr',
      gap: 48
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: logo,
    alt: "Fabricville",
    style: {
      height: 28,
      marginBottom: 20,
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 16,
      fontWeight: 300,
      fontStyle: 'italic',
      color: 'rgba(255,255,255,0.55)',
      lineHeight: 1.7,
      maxWidth: 260,
      marginBottom: 20
    }
  }, "\"Spaces that endure. Details that move.\""), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-ui)',
      fontSize: 11,
      color: 'rgba(255,255,255,0.4)',
      lineHeight: 1.8
    }
  }, /*#__PURE__*/React.createElement("div", null, "'Blue Corridor', 1st Floor, 80 Feet Road"), /*#__PURE__*/React.createElement("div", null, "V.V. Nagar, Anand, Gujarat \u2014 India"), /*#__PURE__*/React.createElement("div", null, "info@fabricville.in \xB7 www.fabricville.in"))), cols.map(col => /*#__PURE__*/React.createElement("div", {
    key: col.head
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-ui)',
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: '0.22em',
      textTransform: 'uppercase',
      color: 'var(--color-accent)',
      marginBottom: 20
    }
  }, col.head), col.links.map(link => /*#__PURE__*/React.createElement("a", {
    key: link,
    style: {
      display: 'block',
      fontFamily: 'var(--font-ui)',
      fontSize: 13,
      color: 'rgba(255,255,255,0.5)',
      textDecoration: 'none',
      marginBottom: 10,
      cursor: 'pointer'
    }
  }, link))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid rgba(255,255,255,0.08)',
      padding: '20px 48px',
      maxWidth: 1280,
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-ui)',
      fontSize: 11,
      color: 'rgba(255,255,255,0.3)',
      letterSpacing: '0.06em'
    }
  }, "\xA9 2026 Fabricville. All rights reserved."), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-ui)',
      fontSize: 11,
      color: 'rgba(255,255,255,0.2)',
      letterSpacing: '0.06em'
    }
  }, "Anand \xB7 Gujarat \xB7 India")));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Footer.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavHeader.jsx
try { (() => {
/** The fixed marketing-site header: transparent-on-hero, solid cream once
 * scrolled, logo left, nav center, "Book a Visit" button right. */
function NavHeader({
  theme = 'light',
  scrolled = false,
  logo = 'assets/logo/fabricville-logo-on-brown.jpg',
  items = ['Curtains', 'Rugs', 'Wallpapers', 'Flooring', 'Collections'],
  onBookVisit,
  style = {}
}) {
  const isDark = theme === 'dark';
  const bg = scrolled ? 'rgba(250,250,248,0.97)' : isDark ? 'transparent' : 'rgba(250,250,248,0.97)';
  const textColor = scrolled ? '#3E2C22' : isDark ? 'rgba(255,255,255,0.9)' : '#3E2C22';
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'relative',
      background: bg,
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
      transition: 'all 500ms ease-out',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '0 48px',
      height: 72,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: logo,
    alt: "Fabricville",
    style: {
      height: 30,
      objectFit: 'contain'
    }
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 36
    }
  }, items.map(item => /*#__PURE__*/React.createElement("a", {
    key: item,
    style: {
      fontFamily: 'var(--font-ui)',
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
      textDecoration: 'none',
      color: textColor,
      cursor: 'pointer'
    }
  }, item))), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "sm",
    onClick: onBookVisit
  }, "Book a Visit")));
}
Object.assign(__ds_scope, { NavHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomePage.jsx
try { (() => {
// Uses the compiled design-system bundle (window.FabricvilleDesignSystem_2dacda) —
// loaded via ds-bundle <script> before this file in index.html.
const {
  NavHeader,
  Footer,
  Eyebrow,
  Divider,
  Button,
  ProductCard
} = window.FabricvilleDesignSystem_2dacda;
const PRODUCTS = [{
  id: 'curtains',
  label: 'Curtains & Drapes',
  caption: 'Made to measure',
  img: '../../assets/imagery/villa-1.jpg',
  description: 'Light does not simply enter a room — it is shaped by the fabric it first meets.'
}, {
  id: 'rugs',
  label: 'Rugs & Carpets',
  caption: 'Hand-selected',
  img: '../../assets/imagery/kalakriti-1.jpg',
  description: 'Woven with patience, selected with precision — texture that rewards a second glance.'
}, {
  id: 'wallpapers',
  label: 'Wallpapers',
  caption: 'Curated partners',
  img: '../../assets/imagery/villa-2.jpg',
  description: 'A wall is never just a wall — every collection gives a surface considered character.'
}, {
  id: 'flooring',
  label: 'Wooden Flooring',
  caption: 'BOEN & Egger',
  img: '../../assets/imagery/ideas-1.jpg',
  description: 'The ground beneath everything — Norwegian hardwood, refined laminates.'
}];
function HomePage({
  onBookVisit
}) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const el = document.getElementById('fv-scroll-root');
    if (!el) return;
    const fn = () => setScrolled(el.scrollTop > 60);
    el.addEventListener('scroll', fn);
    return () => el.removeEventListener('scroll', fn);
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#FAFAF8',
      color: '#1A1614'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 100
    }
  }, /*#__PURE__*/React.createElement(NavHeader, {
    theme: "dark",
    scrolled: scrolled,
    logo: "../../assets/logo/fabricville-logo-on-brown.jpg",
    onBookVisit: onBookVisit
  })), /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      height: 640,
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'flex-end',
      marginTop: -72
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/imagery/villa-1.jpg",
    alt: "",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: 'center 30%'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(to top, rgba(26,22,20,0.72) 0%, rgba(26,22,20,0.15) 55%, transparent 100%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 2,
      padding: '0 48px 56px',
      maxWidth: 1280,
      margin: '0 auto',
      width: '100%',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    style: {
      marginBottom: 16
    }
  }, "Curated Living \xB7 Anand, India"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(36px, 5vw, 64px)',
      fontWeight: 300,
      lineHeight: 1.08,
      letterSpacing: '-0.02em',
      color: '#fff',
      margin: '0 0 20px',
      maxWidth: 620
    }
  }, "Spaces that endure.", /*#__PURE__*/React.createElement("br", null), "Details that ", /*#__PURE__*/React.createElement("em", {
    style: {
      color: '#E2CB9E',
      fontStyle: 'italic'
    }
  }, "move.")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 18,
      lineHeight: 1.7,
      color: 'rgba(255,255,255,0.78)',
      maxWidth: 440,
      margin: '0 0 32px'
    }
  }, "For over two decades, Fabricville has devoted itself to rooms that hold warmth, carry memory, and speak in textures before a word is exchanged."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "Explore the Collection"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost"
  }, "Our Story \u2192")))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '80px 48px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '56px 64px',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--color-fg-subtle)",
    style: {
      marginBottom: 16
    }
  }, "The Fabricville Edit"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(26px, 3vw, 40px)',
      fontWeight: 300,
      lineHeight: 1.2,
      letterSpacing: '-0.01em',
      margin: '0 0 20px'
    }
  }, "Walk into a Fabricville room.", /*#__PURE__*/React.createElement("br", null), "You will feel the difference", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("em", {
    style: {
      fontStyle: 'italic'
    }
  }, "before you see it.")), /*#__PURE__*/React.createElement(Divider, null), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 17,
      lineHeight: 1.8,
      color: 'var(--color-fg-muted)',
      maxWidth: 440,
      margin: 0
    }
  }, "Every textile we carry has been held, considered, and chosen with intention. Not for the catalogue \u2014 for the room. For the life lived inside it.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/imagery/ideas-2.jpg",
    alt: "",
    style: {
      width: '100%',
      aspectRatio: '3/4',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/imagery/aurelia.jpg",
    alt: "",
    style: {
      width: '100%',
      aspectRatio: '3/4',
      objectFit: 'cover',
      marginTop: 28
    }
  })))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--color-bg-subtle)',
      padding: '72px 48px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--color-fg-subtle)",
    style: {
      marginBottom: 10
    }
  }, "What We Carry"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(24px, 3vw, 38px)',
      fontWeight: 300,
      margin: 0
    }
  }, "The Collection"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 24
    }
  }, PRODUCTS.map(p => /*#__PURE__*/React.createElement(ProductCard, {
    key: p.id,
    image: p.img,
    caption: p.caption,
    label: p.label,
    description: p.description
  }))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--fv-brown-500, #7D6651)',
      padding: '80px 48px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 56,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    style: {
      marginBottom: 14,
      color: 'rgba(201,168,112,0.8)'
    }
  }, "Heritage Line"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(26px, 3.2vw, 42px)',
      fontWeight: 300,
      lineHeight: 1.15,
      color: '#fff',
      margin: '0 0 20px'
    }
  }, "Kalakriti \u2014 ", /*#__PURE__*/React.createElement("em", {
    style: {
      color: '#E2CB9E',
      fontStyle: 'italic'
    }
  }, "woven memory.")), /*#__PURE__*/React.createElement(Divider, null), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 17,
      lineHeight: 1.8,
      color: 'rgba(255,255,255,0.75)',
      margin: '0 0 28px',
      maxWidth: 400
    }
  }, "Drawn from India's textile heritage, the Kalakriti line brings geometric precision and artisan warmth into the contemporary home."), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    style: {
      background: 'rgba(255,255,255,0.12)',
      color: '#fff',
      border: '1px solid rgba(201,168,112,0.4)'
    }
  }, "Discover Kalakriti")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/imagery/kalakriti-2.jpg",
    alt: "",
    style: {
      width: '100%',
      aspectRatio: '2/3',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/imagery/kalakriti-1.jpg",
    alt: "",
    style: {
      width: '100%',
      aspectRatio: '2/3',
      objectFit: 'cover',
      marginTop: 36
    }
  })))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '80px 48px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 640,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--color-fg-subtle)",
    center: true,
    style: {
      marginBottom: 16
    }
  }, "Visit Us"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(24px, 3vw, 36px)',
      fontWeight: 300,
      lineHeight: 1.2,
      margin: '0 0 14px'
    }
  }, "Some things are meant to be felt \u2014 not browsed."), /*#__PURE__*/React.createElement(Divider, {
    center: true
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 17,
      lineHeight: 1.8,
      color: 'var(--color-fg-muted)',
      margin: '0 0 32px'
    }
  }, "Our showroom in Anand holds every fabric, every texture. Come with a brief \u2014 or simply come curious."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      justifyContent: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "Explore the Collection"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline"
  }, "Book a Consultation")))), /*#__PURE__*/React.createElement(Footer, {
    logo: "../../assets/logo/fabricville-logo-on-brown.jpg"
  }));
}
window.HomePage = HomePage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomePage.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Divider = __ds_scope.Divider;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.ProductCard = __ds_scope.ProductCard;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.NavHeader = __ds_scope.NavHeader;

})();
