import ToolsShowcase from './components/ToolsShowcase';
import BrandLogo from './components/BrandLogo';

export const metadata = {
  title: 'Utilify | 80+ Free Client-Side Web Tools, PDF & Image Converters',
  description: 'Utilify features 80+ free, client-side tools: code to image converter, tweet to image, sign PDF online, bionic reading, CSS glassmorphism, make PDF look scanned, keyboard tester, and image converters offline with zero uploads.',
  alternates: {
    canonical: 'https://utilify.co.in/'
  }
};

export default function HomePage() {
  const homeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://utilify.co.in/#website',
        url: 'https://utilify.co.in/',
        name: 'Utilify',
        description: '80+ client-side web utility tools for PDF, images, developers, and creators.',
        publisher: {
          '@type': 'Organization',
          name: 'Utilify',
          url: 'https://utilify.co.in/'
        }
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://utilify.co.in/#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Are my files and documents uploaded to any remote server on Utilify?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Utilify operates on a strict client-side computing architecture. All files, PDFs, images, and code snippets are parsed and processed exclusively inside your local device RAM using WebAssembly and modern browser APIs. Zero bytes are uploaded to any external server.'
            }
          },
          {
            '@type': 'Question',
            name: 'Is Utilify completely free to use without limits?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. All 80+ tools on Utilify are 100% free with no file size paywalls, no daily limits, and no registration or credit card required.'
            }
          },
          {
            '@type': 'Question',
            name: 'Can I use Utilify tools offline?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Once loaded in your browser, all processing takes place locally. PDF conversions, image compression, formatting, and calculations continue to function without network dependencies.'
            }
          }
        ]
      }
    ]
  };

  const trendingSpotlight = [
    {
      icon: '💻',
      name: 'Code to Image Converter',
      slug: 'code-to-image-converter',
      badge: 'Trending 🔥',
      desc: 'Turn source code into beautiful syntax-highlighted screenshot graphics with macOS window dots and gradients.'
    },
    {
      icon: '🐦',
      name: 'Tweet to Image Converter',
      slug: 'tweet-to-image-converter',
      badge: 'Viral 🚀',
      desc: 'Generate realistic Twitter / X post mockups with custom avatar, verified badge, likes, and export as crisp PNG.'
    },
    {
      icon: '✍️',
      name: 'Sign PDF Online Free',
      slug: 'sign-pdf',
      badge: 'Most Popular',
      desc: 'Draw, type, or upload digital signatures and place them anywhere on contracts. 100% private in local RAM.'
    },
    {
      icon: '📖',
      name: 'Bionic Reading Converter',
      slug: 'bionic-reading-converter',
      badge: 'Speed 3x',
      desc: 'Convert plain text into bionic reading format by bolding fixation points to guide your eyes and speed up reading.'
    },
    {
      icon: '🪟',
      name: 'CSS Glassmorphism Generator',
      slug: 'css-glassmorphism-generator',
      badge: 'UI Design',
      desc: 'Design frosted glass UI cards with real-time blur, transparency, border, and specular highlight controls.'
    },
    {
      icon: '🖨️',
      name: 'Make PDF Look Scanned',
      slug: 'make-pdf-look-scanned',
      badge: 'Authentic Scan',
      desc: 'Simulate paper tilt angles, photocopier noise, grayscale jitter, and optical scanner artifacts without printing.'
    },
    {
      icon: '⌨️',
      name: 'Keyboard Tester Online',
      slug: 'keyboard-tester',
      badge: 'Diagnostic',
      desc: 'Test mechanical and laptop keyboard keys, detect key chattering, N-key rollover, and key codes with instant feedback.'
    },
    {
      icon: '⚡',
      name: 'CPS Test (Clicks Per Second)',
      slug: 'cps-test',
      badge: 'Speed Test',
      desc: 'Measure your mouse clicking speed with 1s, 5s, and 10s tests, track CPS scores, and earn skill ranking badges.'
    }
  ];

  return (
    <div className="home-view-container" style={{ paddingBottom: '3.5rem' }}>
      {/* 10015-Style All-In-One Hero Header */}
      <section
        className="hero-section glass-panel"
        style={{
          padding: '4.5rem 1.75rem 3.5rem',
          textAlign: 'center',
          borderRadius: '24px',
          marginBottom: '3rem',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="hero-content" style={{ maxWidth: '880px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div className="badge-wrapper" style={{ marginBottom: '1.25rem' }}>
            <span
              className="glass-pill"
              style={{
                color: 'var(--indigo)',
                borderColor: 'rgba(99, 102, 241, 0.3)',
                background: 'rgba(99, 102, 241, 0.1)',
                padding: '0.45rem 1.25rem',
                fontSize: '0.84rem',
                fontWeight: 700
              }}
            >
              <BrandLogo size={18} showText={false} />
              <span>ALL-IN-ONE CLIENT-SIDE TOOLBOX • 80+ TOOLS IN RAM</span>
            </span>
          </div>

          <h1
            className="hero-title"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              color: 'var(--text-color)',
              letterSpacing: '-0.03em',
              marginBottom: '1.25rem'
            }}
          >
            All Online Utilities in <br className="hidden-mobile" />
            <span style={{ background: 'var(--primary-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              One Private Sandbox
            </span>
          </h1>

          <p
            className="hero-subtitle"
            style={{
              fontSize: 'clamp(1.02rem, 1.8vw, 1.18rem)',
              color: 'var(--text-muted)',
              lineHeight: 1.65,
              maxWidth: '750px',
              margin: '0 auto 2.25rem'
            }}
          >
            Free, lightning-fast utilities for developers, designers, and creators. Convert code to images, sign PDFs, simulate scanned documents, format text, and calculate figures—all executed 100% in local browser memory with zero server uploads.
          </p>

          <div
            className="hero-actions"
            style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginBottom: '2.5rem'
            }}
          >
            <a
              href="#tools"
              className="primary-btn hero-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.9rem 1.85rem',
                fontSize: '1.02rem',
                fontWeight: 700,
                borderRadius: '12px',
                textDecoration: 'none'
              }}
            >
              <span>Explore All 80+ Tools</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <a
              href="/tools/code-to-image-converter/"
              className="secondary-btn hero-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.9rem 1.6rem',
                fontSize: '1.02rem',
                fontWeight: 600,
                borderRadius: '12px',
                textDecoration: 'none'
              }}
            >
              💻 Code to Image ⚡
            </a>
          </div>

          {/* Trust Guarantees Bar */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '1rem',
              paddingTop: '1.75rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)'
            }}
          >
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.18rem', color: 'var(--text-color)' }}>🔒 Zero Uploads</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Executes 100% in local RAM</div>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.18rem', color: 'var(--text-color)' }}>⚡ Near-Native Speed</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Wasm &amp; HTML5 acceleration</div>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.18rem', color: 'var(--text-color)' }}>✨ 100% Free Forever</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>No credit card, no paywalls</div>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.18rem', color: 'var(--text-color)' }}>🛡️ Zero Registration</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>No accounts or tracking</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured / Trending 10015-Style Spotlight Section */}
      <section className="trending-spotlight-section" style={{ marginBottom: '3.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.35rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.55rem', fontWeight: 800, margin: '0 0 0.25rem 0', color: 'var(--text-color)', letterSpacing: '-0.02em' }}>
              🔥 Trending &amp; High-Demand Tools
            </h2>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Top viral utilities searched daily by developers, content creators, and professionals.
            </p>
          </div>
          <a href="#tools" style={{ color: 'var(--primary-color)', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none' }}>
            View full catalog ({80}+) →
          </a>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {trendingSpotlight.map((item) => (
            <a
              key={item.slug}
              href={`/tools/${item.slug}/`}
              className="glass-card"
              style={{
                padding: '1.45rem',
                borderRadius: '16px',
                textDecoration: 'none',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.18s ease, border-color 0.18s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                <span style={{ fontSize: '1.85rem' }}>{item.icon}</span>
                <span className="glass-pill" style={{ color: 'var(--indigo)', fontSize: '0.72rem', padding: '0.2rem 0.55rem' }}>
                  {item.badge}
                </span>
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.45rem 0', color: 'var(--text-color)' }}>
                {item.name}
              </h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.55, flex: 1 }}>
                {item.desc}
              </p>
              <div style={{ marginTop: '1rem', color: 'var(--primary-color)', fontWeight: 600, fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <span>Launch Tool</span>
                <span>→</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Main Tools Directory Component */}
      <ToolsShowcase />

      {/* Structured Architecture & Technical Whitepaper Cards */}
      <section className="architecture-cards" style={{ marginTop: '4rem', marginBottom: '3rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span className="glass-pill" style={{ color: 'var(--indigo)', padding: '0.35rem 0.95rem', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.5rem', display: 'inline-flex' }}>
            ENGINEERED FOR SUPREMACY
          </span>
          <h2 style={{ fontSize: '1.85rem', fontWeight: 800, margin: '0.35rem 0', color: 'var(--text-color)' }}>
            Why In-Browser Computing Defeats Cloud Services
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', maxWidth: '650px', margin: '0 auto' }}>
            Comparing client-side WebAssembly against conventional file-upload converters (iLovePDF, Smallpdf, Canva).
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.35rem' }}>
          <div className="glass-card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>🔒</div>
            <h3 style={{ fontSize: '1.12rem', fontWeight: 700, margin: '0 0 0.5rem 0', color: 'var(--text-color)' }}>
              1. Uncompromising Confidentiality
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.6 }}>
              Files uploaded to cloud converters sit on foreign hard drives where employees or hackers can access them. On Utilify, your files never touch a network cable.
            </p>
          </div>
          <div className="glass-card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>⚡</div>
            <h3 style={{ fontSize: '1.12rem', fontWeight: 700, margin: '0 0 0.5rem 0', color: 'var(--text-color)' }}>
              2. Zero Upload &amp; Queue Delays
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.6 }}>
              Why wait 45 seconds to upload a 50MB PDF across slow connections? Your device CPU processes files directly at gigabyte-per-second memory bandwidth speeds.
            </p>
          </div>
          <div className="glass-card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>✈️</div>
            <h3 style={{ fontSize: '1.12rem', fontWeight: 700, margin: '0 0 0.5rem 0', color: 'var(--text-color)' }}>
              3. Airplane &amp; Offline Ready
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.6 }}>
              Once loaded, you can disconnect from Wi-Fi completely. Sign contracts, convert images, and format code mid-flight with 100% operational fidelity.
            </p>
          </div>
          <div className="glass-card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>♾️</div>
            <h3 style={{ fontSize: '1.12rem', fontWeight: 700, margin: '0 0 0.5rem 0', color: 'var(--text-color)' }}>
              4. Infinite Free Usage
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.6 }}>
              Because cloud servers aren&apos;t burning electricity computing your files, we have zero cloud server bills to pass onto you. No paywalls, no subscriptions.
            </p>
          </div>
        </div>
      </section>

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
    </div>
  );
}
