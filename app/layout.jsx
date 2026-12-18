import './globals.css';
import Script from 'next/script';
import BrandLogo from './components/BrandLogo';
import { DesktopSideRailAds, ResponsiveBanner468Ad } from './components/AdUnits';

export const viewport = {
  themeColor: '#4f46e5',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true
};

export const metadata = {
  metadataBase: new URL('https://utilify.co.in'),
  title: {
    default: 'Utilify | 80+ Free Web Tools, PDF and Image Converters',
    template: '%s | Utilify'
  },
  description: 'Free, fast client-side web tools for PDF signing, image conversion, code screenshots, and mockups. 100% private in browser memory with zero uploads.',
  keywords: [
    'free online tools',
    'client-side tools',
    'sign pdf',
    'image converter',
    'code to image',
    'utilify'
  ],
  applicationName: 'Utilify',
  authors: [{ name: 'Suyash Singh', url: 'https://utilify.co.in/about/' }, { name: 'Rushikesh Wagh', url: 'https://utilify.co.in/about/' }],
  creator: 'Suyash Singh',
  publisher: 'Rushikesh Wagh',
  category: 'technology',
  alternates: {
    canonical: 'https://utilify.co.in/',
    languages: {
      'en-US': 'https://utilify.co.in/',
      'en': 'https://utilify.co.in/',
      'x-default': 'https://utilify.co.in/'
    }
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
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
    description: 'Free, fast client-side web tools for PDF signing, image conversion, code screenshots, and mockups. 100% private in browser memory with zero uploads.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Utilify - 80+ Free Client-Side Tools' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Utilify | 80+ Free Client-Side Web Tools & Converters',
    description: 'Free, fast client-side web tools for PDF signing, image conversion, code screenshots, and mockups. 100% private in browser memory with zero uploads.',
    images: ['/og-image.png']
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Anti-Flicker Local Theme Pre-Loader */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('utilify-theme')||'light';if(t==='dark'){document.documentElement.classList.add('dark-theme');}else{document.documentElement.classList.add('light-theme');}}catch(e){}})();`
          }}
        />

        {/* High-Performance DNS Prefetch & Preconnect for Fast Loading & Ads */}
        <link rel="preconnect" href="https://bellnewyork.org" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://bellnewyork.org" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <link rel="dns-prefetch" href="https://googleads.g.doubleclick.net" />
        <link rel="dns-prefetch" href="https://tpc.googlesyndication.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Google AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7303951708201651"
          crossOrigin="anonymous"
        />

        {/* Agent Widget */}
        <script
          src="http://localhost:3000/widget.js"
          data-agent-id="0f06dbe3-d4f4-4146-8fb7-c1b68c574213"
          data-position="right"
          defer
        />
      </head>
      <body>
        <div className="app-container">
          {/* Global Executive Header / Navbar */}
          <header className="global-navbar">
            <div className="nav-container">
              <div className="nav-brand-group">
                <a href="/" className="nav-logo" id="nav-logo" style={{ textDecoration: 'none' }}>
                  <BrandLogo size={32} showText={true} />
                </a>
                <a href="/about/" className="creator-badge" rel="author" title="Learn more about author Suyash Singh" style={{ textDecoration: 'none' }}>
                  by Suyash Singh
                </a>
              </div>

              <nav className="desktop-nav" aria-label="Main Navigation">
                <a href="/" className="nav-link">Home</a>
                <a href="/#tools" className="nav-link">All Tools</a>
                <a href="/#trending" className="nav-link">Trending</a>
                <a href="/about/" className="nav-link">About</a>
                <a href="/contact/" className="nav-link">Contact</a>
              </nav>

              <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                {/* Refined Dark & Light Theme Mode Toggle */}
                <button
                  id="theme-toggle"
                  className="theme-toggle-btn"
                  aria-label="Toggle Dark and Light Mode"
                  title="Toggle Theme (Light / Dark)"
                >
                  <span className="moon-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                    </svg>
                  </span>
                  <span className="sun-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="5"></circle>
                      <line x1="12" y1="1" x2="12" y2="3"></line>
                      <line x1="12" y1="21" x2="12" y2="23"></line>
                      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                      <line x1="1" y1="12" x2="3" y2="12"></line>
                      <line x1="21" y1="12" x2="23" y2="12"></line>
                      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                    </svg>
                  </span>
                </button>

                {/* Mobile Menu Button - STRICTLY HIDDEN ON DESKTOP */}
                <button
                  className="mobile-nav-toggle"
                  id="mobile-nav-toggle"
                  aria-label="Toggle mobile menu"
                  aria-controls="mobile-nav-menu"
                  aria-expanded="false"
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
              <a href="/tools/code-to-image-converter/" className="mobile-nav-link">Code to Image Converter</a>
              <a href="/tools/tweet-to-image-converter/" className="mobile-nav-link">Tweet to Image Converter</a>
              <a href="/tools/sign-pdf/" className="mobile-nav-link">Sign PDF Online</a>
              <a href="/tools/bionic-reading-converter/" className="mobile-nav-link">Bionic Reading Speed</a>
              <a href="/tools/css-glassmorphism-generator/" className="mobile-nav-link">CSS Glassmorphism Generator</a>
              <a href="/tools/make-pdf-look-scanned/" className="mobile-nav-link">Make PDF Look Scanned</a>
              <a href="/tools/keyboard-tester/" className="mobile-nav-link">Keyboard Tester Online</a>
              <a href="/tools/cps-test/" className="mobile-nav-link">CPS Click Speed Test</a>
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
            <ResponsiveBanner468Ad />
          </main>

          {/* Wide Desktop Side Rails (160x300 & 160x600) */}
          <DesktopSideRailAds />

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
                  <span className="glass-pill" style={{ fontSize: '0.76rem', color: '#10b981', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                    <span>In-Memory RAM</span>
                  </span>
                  <span className="glass-pill" style={{ fontSize: '0.76rem', color: '#0ea5e9', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg>
                    <span>Zero Cloud Storage</span>
                  </span>
                  <span className="glass-pill" style={{ fontSize: '0.76rem', color: '#4f46e5', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                    <span>Wasm Accelerated</span>
                  </span>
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
                Engineered with precision by <a href="/about/" rel="author" style={{ color: 'inherit', fontWeight: 600, textDecoration: 'none' }}>Rushikesh Wagh</a> &amp; <a href="/about/" rel="author" style={{ color: 'inherit', fontWeight: 600, textDecoration: 'none' }}>Suyash Singh</a>.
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
            <span style={{ display: 'inline-flex', padding: '0.45rem', borderRadius: '8px', background: 'rgba(79, 70, 229, 0.08)', color: 'var(--indigo)' }} aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 10 10 0 1 0-10-10"></path><path d="M12 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4"></path><path d="M16 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4"></path></svg>
            </span>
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
