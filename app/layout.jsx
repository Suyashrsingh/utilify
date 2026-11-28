import './globals.css';
import Script from 'next/script';

export const metadata = {
  metadataBase: new URL('https://utilify.co.in'),
  title: {
    default: 'Utilify | 70+ Free Client-Side Web Tools & Converters',
    template: '%s | Utilify'
  },
  description: 'Utilify (Utilify AI) features 70+ free, client-side tools: sign PDF online, convert JPG to PDF, download YouTube thumbnails, format text, and encrypt files. 100% private in browser memory with zero server uploads.',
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
              </div>
            </div>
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
                <h4 className="footer-heading">Creator & Dev Tools</h4>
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

        {/* Global Toast Notification */}
        <div id="toast" className="toast" role="alert" aria-live="polite"></div>

        {/* Load Client Engine on-demand */}
        <Script src="/engine.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
