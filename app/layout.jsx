import './globals.css';
import Script from 'next/script';
import BrandLogo from './components/BrandLogo';

export const metadata = {
  metadataBase: new URL('https://utilify.co.in'),
  title: {
    default: 'Utilify | 80+ Free Client-Side Web Tools & Converters',
    template: '%s | Utilify'
  },
  description: 'Utilify features 80+ free, client-side tools: code to image, tweet to image, sign PDF online, bionic reading, CSS glassmorphism, make PDF look scanned, keyboard tester, and image converters. 100% private in browser memory with zero server uploads.',
  applicationName: 'Utilify',
  authors: [{ name: 'Suyash Singh' }, { name: 'Rushikesh Wagh' }],
  creator: 'Suyash Singh',
  publisher: 'Rushikesh Wagh',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon.ico' }
    ],
    apple: '/favicon-192x192.png'
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://utilify.co.in/',
    siteName: 'Utilify',
    title: 'Utilify | 80+ Free Client-Side Web Tools & Converters',
    description: '80+ professional utility web tools built for speed, privacy, and zero file uploads. 100% in-browser RAM execution.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Utilify - 80+ Free Client-Side Tools' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Utilify | 80+ Free Client-Side Web Tools & Converters',
    description: '80+ professional utility web tools. Zero server uploads. 100% private in browser memory.',
    images: ['/og-image.png']
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark-theme">
      <head>
        {/* Google AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7303951708201651"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        {/* Ambient Morphic Glow Mesh (Hardware Accelerated) */}
        <div className="background-effects" aria-hidden="true">
          <div className="blob-1"></div>
          <div className="blob-2"></div>
          <div className="blob-3"></div>
        </div>

        <div className="app-container">
          {/* Global Frosted Glass Header / Navbar */}
          <header className="global-navbar">
            <div className="nav-container">
              <div className="nav-brand-group" style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <a href="/" className="nav-logo" id="nav-logo" style={{ textDecoration: 'none' }}>
                  <BrandLogo size={32} showText={true} />
                </a>
                <span
                  className="creator-badge glass-pill"
                  style={{
                    fontSize: '0.72rem',
                    padding: '0.2rem 0.6rem',
                    color: 'var(--text-muted)',
                    letterSpacing: '0.02em',
                    fontWeight: 600
                  }}
                >
                  by Suyash Singh
                </span>
              </div>

              <nav className="desktop-nav" aria-label="Main Navigation">
                <a href="/" className="nav-link">Home</a>
                <a href="/#tools" className="nav-link">Tools Hub</a>
                <a href="/tools/code-to-image-converter/" className="nav-link">Code to Img</a>
                <a href="/tools/tweet-to-image-converter/" className="nav-link">Tweet to Img</a>
                <a href="/tools/sign-pdf/" className="nav-link">Sign PDF</a>
                <a href="/tools/bionic-reading-converter/" className="nav-link">Bionic Read</a>
                <a href="/about/" className="nav-link">About</a>
                <a href="/contact/" className="nav-link">Contact</a>
              </nav>

              <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                {/* 10015-Style Fast Search Pill Button */}
                <a
                  href="/#tools"
                  className="glass-pill hidden-mobile"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.45rem 0.85rem',
                    fontSize: '0.82rem',
                    color: 'var(--text-muted)',
                    textDecoration: 'none',
                    cursor: 'pointer'
                  }}
                  title="Press Ctrl+K to search"
                >
                  <span>🔍 Search</span>
                  <kbd style={{ fontSize: '0.72rem', padding: '0.1rem 0.4rem', borderRadius: '4px', background: 'var(--bg-hover)', border: '1px solid var(--border-color)', fontFamily: 'monospace' }}>
                    ⌘K
                  </kbd>
                </a>

                {/* Theme Mode Toggle */}
                <button
                  id="theme-toggle"
                  className="theme-toggle-btn glass-pill"
                  aria-label="Toggle Dark and Light Theme"
                  title="Toggle Theme"
                  style={{ padding: '0.45rem', width: '38px', height: '38px', justifyContent: 'center' }}
                >
                  <span className="theme-icon light-icon" aria-hidden="true">☀️</span>
                  <span className="theme-icon dark-icon" aria-hidden="true">🌙</span>
                </button>

                {/* Mobile Menu Button */}
                <button
                  className="mobile-nav-toggle glass-pill"
                  id="mobile-nav-toggle"
                  aria-label="Toggle mobile menu"
                  aria-controls="mobile-nav-menu"
                  aria-expanded="false"
                  style={{ padding: '0.45rem', width: '38px', height: '38px', justifyContent: 'center' }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                  </svg>
                </button>
              </div>
            </div>

            {/* Mobile Navigation Menu Dropdown */}
            <nav className="mobile-nav-menu" id="mobile-nav-menu" aria-label="Mobile Navigation">
              <a href="/" className="mobile-nav-link">Home</a>
              <a href="/#tools" className="mobile-nav-link">All 80+ Tools (Full Hub)</a>
              <a href="/tools/code-to-image-converter/" className="mobile-nav-link">💻 Code to Image Converter</a>
              <a href="/tools/tweet-to-image-converter/" className="mobile-nav-link">🐦 Tweet to Image Converter</a>
              <a href="/tools/sign-pdf/" className="mobile-nav-link">✍️ Sign PDF Online</a>
              <a href="/tools/bionic-reading-converter/" className="mobile-nav-link">📖 Bionic Reading Speed</a>
              <a href="/tools/css-glassmorphism-generator/" className="mobile-nav-link">🪟 CSS Glassmorphism Generator</a>
              <a href="/tools/make-pdf-look-scanned/" className="mobile-nav-link">🖨️ Make PDF Look Scanned</a>
              <a href="/tools/keyboard-tester/" className="mobile-nav-link">⌨️ Keyboard Tester Online</a>
              <a href="/tools/cps-test/" className="mobile-nav-link">⚡ CPS Click Speed Test</a>
              <a href="/about/" className="mobile-nav-link">About Utilify</a>
              <a href="/privacy/" className="mobile-nav-link">Privacy Policy</a>
              <a href="/terms/" className="mobile-nav-link">Terms of Service</a>
              <a href="/disclaimer/" className="mobile-nav-link">Disclaimer</a>
              <a href="/contact/" className="mobile-nav-link">Contact Us</a>
            </nav>
          </header>

          {/* Main Page Content */}
          <main className="main-content">
            {children}
          </main>

          {/* Global Frosted Glass Footer */}
          <footer className="global-footer glass-panel" style={{ marginTop: '5rem', borderRadius: '24px 24px 0 0', borderBottom: 'none' }}>
            <div className="footer-container" style={{ padding: '3.5rem 2rem 2.5rem' }}>
              <div className="footer-col brand-col">
                <div className="footer-brand" style={{ marginBottom: '1rem' }}>
                  <BrandLogo size={36} showText={true} />
                </div>
                <p className="footer-desc" style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
                  The all-in-one privacy-first client-side computing suite. Over 80+ professional tools executing 100% locally in browser memory with zero server uploads and zero data logging.
                </p>
                <div className="footer-badges" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.25rem' }}>
                  <span className="glass-pill" style={{ fontSize: '0.76rem', color: '#10b981' }}>🔒 In-Memory RAM</span>
                  <span className="glass-pill" style={{ fontSize: '0.76rem', color: '#0ea5e9' }}>⚡ Zero Cloud Storage</span>
                  <span className="glass-pill" style={{ fontSize: '0.76rem', color: '#a855f7' }}>🛡️ Wasm Accelerated</span>
                </div>
              </div>

              <div className="footer-col">
                <h4 className="footer-heading" style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '0.02em', color: 'var(--text-color)', marginBottom: '1.25rem' }}>
                  Top PDF Tools
                </h4>
                <ul className="footer-links" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <li><a href="/tools/sign-pdf/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Sign PDF Online Free</a></li>
                  <li><a href="/tools/make-pdf-look-scanned/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Make PDF Look Scanned</a></li>
                  <li><a href="/tools/jpg-to-pdf/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>JPG to PDF Converter</a></li>
                  <li><a href="/tools/pdf-to-jpg/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>PDF to JPG Converter</a></li>
                  <li><a href="/tools/pdf-to-text/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>PDF to Text Extractor</a></li>
                  <li><a href="/tools/merge-pdf/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Merge PDF Documents</a></li>
                  <li><a href="/tools/compress-pdf/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Compress PDF File Size</a></li>
                </ul>
              </div>

              <div className="footer-col">
                <h4 className="footer-heading" style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '0.02em', color: 'var(--text-color)', marginBottom: '1.25rem' }}>
                  Creator &amp; Dev Tools
                </h4>
                <ul className="footer-links" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <li><a href="/tools/code-to-image-converter/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Code to Image Converter</a></li>
                  <li><a href="/tools/tweet-to-image-converter/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Tweet to Image Converter</a></li>
                  <li><a href="/tools/bionic-reading-converter/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Bionic Reading Converter</a></li>
                  <li><a href="/tools/css-glassmorphism-generator/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>CSS Glassmorphism Generator</a></li>
                  <li><a href="/tools/keyboard-tester/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Keyboard Tester Online</a></li>
                  <li><a href="/tools/cps-test/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>CPS Click Speed Test</a></li>
                  <li><a href="/tools/image-to-ascii-art/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Image to ASCII Art Converter</a></li>
                </ul>
              </div>

              <div className="footer-col">
                <h4 className="footer-heading" style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '0.02em', color: 'var(--text-color)', marginBottom: '1.25rem' }}>
                  Transparency &amp; Legal
                </h4>
                <ul className="footer-links" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <li><a href="/about/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>About Utilify</a></li>
                  <li><a href="/privacy/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Privacy Policy</a></li>
                  <li><a href="/terms/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Terms of Service</a></li>
                  <li><a href="/disclaimer/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Disclaimer &amp; Audit</a></li>
                  <li><a href="/contact/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Contact Us</a></li>
                  <li><a href="/sitemap/" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Visual Sitemap ({80}+)</a></li>
                  <li><a href="/llms.txt" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>LLMs Documentation</a></li>
                </ul>
              </div>
            </div>

            <div
              className="footer-bottom"
              style={{
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '1.75rem 2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                fontSize: '0.85rem',
                color: 'var(--text-muted)'
              }}
            >
              <p style={{ margin: 0 }}>© {new Date().getFullYear()} Utilify. All rights reserved. Zero-cloud-upload architecture.</p>
              <p className="footer-attribution" style={{ margin: 0 }}>
                Engineered with precision by <strong>Rushikesh Wagh</strong> &amp; <strong>Suyash Singh</strong>.
              </p>
            </div>
          </footer>
        </div>

        {/* Global GDPR & Google AdSense Cookie Consent Notice Banner */}
        <div
          id="cookie-consent-banner"
          className="cookie-consent-banner glass-panel"
          style={{
            display: 'none',
            position: 'fixed',
            bottom: '24px',
            left: '20px',
            right: '20px',
            maxWidth: '560px',
            margin: '0 auto',
            padding: '1.35rem',
            zIndex: 99999
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
            <span style={{ fontSize: '1.6rem', lineHeight: 1 }} aria-hidden="true">🍪</span>
            <div style={{ flex: 1 }}>
              <h4 style={{ margin: '0 0 0.35rem 0', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-color)' }}>
                Cookie &amp; Advertising Notice
              </h4>
              <p style={{ margin: '0 0 0.85rem 0', fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                Utilify uses cookies and local storage to remember theme preferences and serve non-intrusive ads via Google AdSense. All document and file conversions execute 100% locally in device RAM. Read our <a href="/privacy/" style={{ color: 'var(--indigo)', textDecoration: 'underline' }}>Privacy Policy</a>.
              </p>
              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <button
                  id="cookie-accept-btn"
                  className="primary-btn"
                  style={{
                    padding: '0.45rem 1.15rem',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    borderRadius: '8px'
                  }}
                >
                  Accept All Cookies
                </button>
                <button
                  id="cookie-essential-btn"
                  className="secondary-btn"
                  style={{
                    padding: '0.45rem 0.95rem',
                    fontSize: '0.82rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    borderRadius: '8px'
                  }}
                >
                  Essential Only
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Global Toast Notification */}
        <div id="toast" className="toast" role="alert" aria-live="polite"></div>

        {/* Load Client Engine on-demand */}
        <Script src="/engine.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
