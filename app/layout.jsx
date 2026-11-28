import './globals.css';
import Script from 'next/script';

export const metadata = {
  metadataBase: new URL('https://utilify.co.in'),
  title: {
    default: 'Utilify | 70+ Free Client-Side Web Tools & Converters',
    template: '%s | Utilify'
  },
  description: 'Utilify features 70+ free, client-side tools: sign PDF online, convert JPG to PDF, download YouTube thumbnails, format text, and encrypt files. 100% private in browser memory with zero server uploads.',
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
    title: 'Utilify | 70+ Free Client-Side Web Tools & Converters',
    description: '70+ professional utility web tools built for speed, privacy, and zero file uploads. 100% in-browser RAM execution.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Utilify - 70+ Free Client-Side Tools' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Utilify | 70+ Free Client-Side Web Tools & Converters',
    description: '70+ professional utility web tools. Zero server uploads. 100% private in browser memory.',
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
        <div className="app-container">
          {/* Global Header / Navbar */}
          <header className="global-navbar">
            <div className="nav-container">
              <div className="nav-brand-group">
                <a href="/" className="nav-logo" id="nav-logo">
                  <span className="logo-spark">⚡</span>
                  <span className="logo-text">Utilify</span>
                </a>
                <span className="creator-badge">by Suyash Singh</span>
              </div>

              <nav className="desktop-nav" aria-label="Main Navigation">
                <a href="/" className="nav-link">Home</a>
                <a href="/#tools" className="nav-link">Tools Hub</a>
                <a href="/tools/sign-pdf/" className="nav-link">Sign PDF</a>
                <a href="/tools/jpg-to-pdf/" className="nav-link">JPG to PDF</a>
                <a href="/tools/youtube-thumbnail-downloader/" className="nav-link">YT Thumbnails</a>
                <a href="/about/" className="nav-link">About</a>
                <a href="/contact/" className="nav-link">Contact</a>
              </nav>

              <div className="nav-actions">
                <button
                  id="theme-toggle"
                  className="theme-toggle-btn"
                  aria-label="Toggle Dark and Light Theme"
                  title="Toggle Theme"
                >
                  <span className="theme-icon light-icon" aria-hidden="true">☀️</span>
                  <span className="theme-icon dark-icon" aria-hidden="true">🌙</span>
                </button>

                {/* Mobile Menu Button */}
                <button
                  className="mobile-nav-toggle"
                  id="mobile-nav-toggle"
                  aria-label="Toggle mobile menu"
                  aria-controls="mobile-nav-menu"
                  aria-expanded="false"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
              <a href="/#tools" className="mobile-nav-link">All 70+ Tools</a>
              <a href="/tools/sign-pdf/" className="mobile-nav-link">✍️ Sign PDF Online</a>
              <a href="/tools/jpg-to-pdf/" className="mobile-nav-link">🖼️ JPG to PDF</a>
              <a href="/tools/pdf-to-jpg/" className="mobile-nav-link">📄 PDF to JPG</a>
              <a href="/tools/youtube-thumbnail-downloader/" className="mobile-nav-link">📹 YouTube Thumbnail Downloader</a>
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

          {/* Global Footer */}
          <footer className="global-footer">
            <div className="footer-container">
              <div className="footer-col brand-col">
                <div className="footer-brand">
                  <span className="logo-spark">⚡</span>
                  <span className="logo-text">Utilify</span>
                </div>
                <p className="footer-desc">
                  The privacy-first client-side web utility suite. Over 70+ tools for PDF, images, developers, and creators—running 100% in your local browser memory with zero server uploads.
                </p>
                <div className="footer-badges">
                  <span className="footer-badge">🔒 100% In-Memory RAM</span>
                  <span className="footer-badge">⚡ Zero Cloud Uploads</span>
                  <span className="footer-badge">🛡️ Client-Side WASM</span>
                </div>
              </div>

              <div className="footer-col">
                <h4 className="footer-heading">Top PDF Tools</h4>
                <ul className="footer-links">
                  <li><a href="/tools/sign-pdf/">Sign PDF Online Free</a></li>
                  <li><a href="/tools/jpg-to-pdf/">JPG to PDF Converter</a></li>
                  <li><a href="/tools/pdf-to-jpg/">PDF to JPG Converter</a></li>
                  <li><a href="/tools/pdf-to-text/">PDF to Text Extractor</a></li>
                  <li><a href="/tools/merge-pdf/">Merge PDF Documents</a></li>
                  <li><a href="/tools/compress-pdf/">Compress PDF File Size</a></li>
                  <li><a href="/tools/watermark-pdf/">Watermark PDF Online</a></li>
                </ul>
              </div>

              <div className="footer-col">
                <h4 className="footer-heading">Creator &amp; Dev Tools</h4>
                <ul className="footer-links">
                  <li><a href="/tools/youtube-thumbnail-downloader/">YouTube Thumbnail Downloader</a></li>
                  <li><a href="/tools/instagram-font-generator/">Instagram Font Generator</a></li>
                  <li><a href="/tools/youtube-tag-extractor/">YouTube Tag Extractor</a></li>
                  <li><a href="/tools/custom-qr-code-generator/">Custom QR Code Maker</a></li>
                  <li><a href="/tools/json-prettifier-validator/">JSON Prettifier &amp; Validator</a></li>
                  <li><a href="/tools/jwt-debugger-decoder-encoder/">JWT Debugger &amp; Decoder</a></li>
                  <li><a href="/tools/dockerfile-generator-builder/">Dockerfile Generator</a></li>
                </ul>
              </div>

              <div className="footer-col">
                <h4 className="footer-heading">Transparency &amp; Legal</h4>
                <ul className="footer-links">
                  <li><a href="/about/">About Utilify</a></li>
                  <li><a href="/privacy/">Privacy Policy</a></li>
                  <li><a href="/terms/">Terms of Service</a></li>
                  <li><a href="/disclaimer/">Disclaimer</a></li>
                  <li><a href="/contact/">Contact Us</a></li>
                  <li><a href="/sitemap/">Visual Sitemap</a></li>
                  <li><a href="/.well-known/ard.json">ARD Manifest (AI Discovery)</a></li>
                  <li><a href="/llms.txt">LLMs Documentation</a></li>
                </ul>
              </div>
            </div>

            <div className="footer-bottom">
              <p>© {new Date().getFullYear()} Utilify. All rights reserved. Client-side tools engineered for pure privacy.</p>
              <p className="footer-attribution">Built by <strong>Rushikesh Wagh</strong> &amp; <strong>Suyash Singh</strong>.</p>
            </div>
          </footer>
        </div>

        {/* Global GDPR & Google AdSense Cookie Consent Notice Banner */}
        <div
          id="cookie-consent-banner"
          className="cookie-consent-banner"
          style={{
            display: 'none',
            position: 'fixed',
            bottom: '20px',
            left: '20px',
            right: '20px',
            maxWidth: '540px',
            margin: '0 auto',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.35)',
            borderRadius: '12px',
            padding: '1.25rem',
            zIndex: 99999,
            backdropFilter: 'blur(10px)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
            <span style={{ fontSize: '1.6rem', lineHeight: 1 }} aria-hidden="true">🍪</span>
            <div style={{ flex: 1 }}>
              <h4 style={{ margin: '0 0 0.35rem 0', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-color)' }}>
                Cookie &amp; Advertising Notice
              </h4>
              <p style={{ margin: '0 0 0.85rem 0', fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                Utilify uses cookies and local storage to personalize your experience, remember theme preferences, and deliver non-intrusive advertisements via Google AdSense. All document and file computations remain 100% private in local device RAM. Read our <a href="/privacy/" style={{ color: 'var(--indigo)', textDecoration: 'underline' }}>Privacy Policy</a>.
              </p>
              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <button
                  id="cookie-accept-btn"
                  style={{
                    background: 'var(--indigo)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '0.45rem 1rem',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Accept All Cookies
                </button>
                <button
                  id="cookie-essential-btn"
                  style={{
                    background: 'transparent',
                    color: 'var(--text-muted)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '6px',
                    padding: '0.45rem 0.85rem',
                    fontSize: '0.82rem',
                    fontWeight: 500,
                    cursor: 'pointer'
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
