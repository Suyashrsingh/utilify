import ToolsShowcase from './components/ToolsShowcase';

export const metadata = {
  title: 'Utilify | 70+ Free Client-Side Web Tools, PDF & Image Converters',
  description: 'Utilify features 70+ free, client-side tools: sign PDF online free, convert JPG to PDF, download YouTube thumbnails, extract PDF text, and generate code offline with zero uploads.',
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
        description: '70+ client-side web utility tools for PDF, images, developers, and creators.',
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
              text: 'No. Utilify operates on a strict client-side computing architecture. All files, PDFs, images, and text inputs are parsed and processed exclusively inside your local device RAM using WebAssembly and modern browser APIs. Zero bytes are uploaded to any external server.'
            }
          },
          {
            '@type': 'Question',
            name: 'Is Utilify completely free to use without limits?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. All 70+ tools on Utilify are 100% free with no file size paywalls, no daily limits, and no registration or credit card required.'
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

  const dailySpotlight = [
    {
      icon: '✍️',
      name: 'Sign PDF Online Free',
      slug: 'sign-pdf',
      badge: 'Most Popular',
      desc: 'Draw or upload digital signatures and place them anywhere on your contracts. 100% private in RAM.'
    },
    {
      icon: '🖼️',
      name: 'Convert JPG to PDF',
      slug: 'jpg-to-pdf',
      badge: 'High Speed',
      desc: 'Compile single or multiple images into a clean, compact PDF document with instant client export.'
    },
    {
      icon: '📹',
      name: 'YouTube Thumbnail Downloader',
      slug: 'youtube-thumbnail-downloader',
      badge: 'Creator Essential',
      desc: 'Download 1080p Full HD maxresdefault thumbnails from any YouTube video or Shorts URL.'
    },
    {
      icon: '📄',
      name: 'PDF to JPG Converter',
      slug: 'pdf-to-jpg',
      badge: 'Lossless',
      desc: 'Extract high-resolution image pages from PDF documents without quality loss or server uploads.'
    },
    {
      icon: '🗜️',
      name: 'Compress PDF Documents',
      slug: 'compress-pdf',
      badge: 'RAM Engine',
      desc: 'Shrink heavy PDF files by up to 80% directly in your browser memory with zero compression queues.'
    },
    {
      icon: '🧩',
      name: 'JSON Prettifier & Validator',
      slug: 'json-prettifier-validator',
      badge: 'Dev Utility',
      desc: 'Format, validate, minify, and inspect complex JSON payloads with syntax highlighting and tree view.'
    }
  ];

  return (
    <div className="home-view-container" style={{ paddingBottom: '3rem' }}>
      {/* Executive Hero Section with Radial Glow */}
      <section
        className="hero-section"
        style={{
          position: 'relative',
          padding: '4rem 1.5rem 3.5rem',
          textAlign: 'center',
          overflow: 'hidden',
          borderRadius: '16px',
          background: 'linear-gradient(180deg, rgba(99, 102, 241, 0.08) 0%, rgba(15, 23, 42, 0) 100%)',
          border: '1px solid var(--border-color)',
          marginBottom: '2.5rem'
        }}
      >
        <div className="hero-content" style={{ maxWidth: '840px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div className="badge-wrapper" style={{ marginBottom: '1.25rem' }}>
            <span
              className="badge-new animate-fade"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.45rem 1rem',
                borderRadius: '9999px',
                fontSize: '0.85rem',
                fontWeight: 700,
                background: 'rgba(99, 102, 241, 0.12)',
                color: 'var(--indigo)',
                border: '1px solid rgba(99, 102, 241, 0.25)'
              }}
            >
              <span>⚡</span> 70+ PRO UTILITY TOOLS ACTIVE • 100% IN-BROWSER RAM
            </span>
          </div>

          <h1
            className="hero-title"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.1rem, 4.5vw, 3.4rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              color: 'var(--text-color)',
              letterSpacing: '-0.02em',
              marginBottom: '1.25rem'
            }}
          >
            The Executive Tool Suite for <br className="hidden-mobile" />
            <span style={{ background: 'var(--primary-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Creators, Developers &amp; Businesses
            </span>
          </h1>

          <p
            className="hero-subtitle"
            style={{
              fontSize: 'clamp(1rem, 1.8vw, 1.15rem)',
              color: 'var(--text-muted)',
              lineHeight: 1.65,
              maxWidth: '720px',
              margin: '0 auto 2rem'
            }}
          >
            A high-performance collection of client-side web tools executing entirely inside your local device memory. Zero cloud storage, zero tracking, zero file size limits, and instant exports.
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
                padding: '0.85rem 1.75rem',
                fontSize: '1rem',
                fontWeight: 600,
                borderRadius: '10px',
                textDecoration: 'none'
              }}
            >
              <span>Explore All 70+ Tools</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <a
              href="/tools/sign-pdf/"
              className="secondary-btn hero-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.85rem 1.5rem',
                fontSize: '1rem',
                fontWeight: 600,
                borderRadius: '10px',
                textDecoration: 'none'
              }}
            >
              ✍️ Sign PDF Now
            </a>
          </div>

          {/* Trust Guarantees Bar */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '1rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid var(--border-color)'
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.15rem', color: 'var(--text-color)' }}>🔒 0 Bytes Uploaded</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Executes 100% in local RAM</div>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.15rem', color: 'var(--text-color)' }}>⚡ Near-Native Speed</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Wasm &amp; Canvas acceleration</div>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.15rem', color: 'var(--text-color)' }}>✨ 100% Free Forever</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>No credit card, no watermarks</div>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.15rem', color: 'var(--text-color)' }}>🛡️ Zero Registration</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>No accounts or tracking</div>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Essential Spotlight Grid */}
      <section style={{ marginBottom: '3.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, margin: '0 0 0.25rem 0', color: 'var(--text-color)' }}>
              🔥 Daily High-Volume Utilities
            </h2>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Quick access to our most frequently used document converters and creator tools.
            </p>
          </div>
          <a href="#tools" style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--primary-color)', textDecoration: 'none' }}>
            View all 70+ →
          </a>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {dailySpotlight.map(tool => (
            <div
              key={tool.slug}
              className="card"
              style={{
                padding: '1.5rem',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s ease, border-color 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '2rem' }}>{tool.icon}</span>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    padding: '0.2rem 0.6rem',
                    borderRadius: '9999px',
                    background: 'rgba(99, 102, 241, 0.15)',
                    color: 'var(--indigo)'
                  }}
                >
                  {tool.badge}
                </span>
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.4rem 0', color: 'var(--text-color)' }}>
                {tool.name}
              </h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55, margin: '0 0 1.25rem 0', flex: 1 }}>
                {tool.desc}
              </p>
              <a
                href={`/tools/${tool.slug}/`}
                className="secondary-btn"
                style={{
                  padding: '0.55rem 1rem',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  textAlign: 'center',
                  textDecoration: 'none',
                  borderRadius: '8px'
                }}
              >
                Launch Tool ⚡
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Tool Showcase & Search */}
      <ToolsShowcase />

      {/* Architecture, Security & E-E-A-T Knowledge Section */}
      <section className="knowledge-base-section" style={{ marginTop: '4rem' }}>
        <article className="blog-card" style={{ padding: '2.5rem', borderRadius: '14px', border: '1px solid var(--border-color)' }}>
          <header style={{ marginBottom: '1.5rem' }}>
            <span className="badge" style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#6366f1', padding: '0.3rem 0.75rem', borderRadius: '20px', fontSize: '0.82rem', fontWeight: 600 }}>
              Architecture &amp; Privacy Whitepaper
            </span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: '0.75rem', color: 'var(--text-color)' }}>
              Enterprise-Grade Privacy &amp; The Future of Client-Side Web Computing
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: 1.6, marginTop: '0.5rem' }}>
              Why the world&apos;s leading legal professionals, engineers, and creators are ditching cloud upload converters for 100% in-browser RAM execution.
            </p>
          </header>

          <div className="blog-content" style={{ lineHeight: '1.7', color: 'var(--text-color)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', margin: '2rem 0' }}>
              <div style={{ padding: '1.25rem', background: 'var(--bg-hover)', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🚀</div>
                <h4 style={{ margin: '0 0 0.35rem 0', fontSize: '1.05rem', fontWeight: 700 }}>WebAssembly (WASM) Engine</h4>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                  Compiled binary bytecode runs directly in modern browser runtimes, achieving near-native execution speeds for PDF compilation and image quantization without remote server lag.
                </p>
              </div>

              <div style={{ padding: '1.25rem', background: 'var(--bg-hover)', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🔒</div>
                <h4 style={{ margin: '0 0 0.35rem 0', fontSize: '1.05rem', fontWeight: 700 }}>W3C Hardware Cryptography</h4>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                  Cryptographic hashing (SHA-256) and AES encryption utilize your CPU&apos;s hardware-accelerated security primitives via the Web Crypto API, guaranteeing mathematical verification.
                </p>
              </div>

              <div style={{ padding: '1.25rem', background: 'var(--bg-hover)', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🗑️</div>
                <h4 style={{ margin: '0 0 0.35rem 0', fontSize: '1.05rem', fontWeight: 700 }}>Ephemeral Garbage Collection</h4>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                  Documents and files exist exclusively in your browser&apos;s transient memory heap. Closing or refreshing the tab permanently purges all data with zero remnants.
                </p>
              </div>

              <div style={{ padding: '1.25rem', background: 'var(--bg-hover)', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>📜</div>
                <h4 style={{ margin: '0 0 0.35rem 0', fontSize: '1.05rem', fontWeight: 700 }}>Legal &amp; Regulatory Compliance</h4>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                  Complies fully with the US ESIGN Act, UETA, and EU eIDAS regulations for electronic signatures, as well as strict GDPR and HIPAA zero-knowledge mandates.
                </p>
              </div>
            </div>

            <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: '2.5rem', marginBottom: '1rem', color: 'var(--text-color)' }}>
              Frequently Asked Platform Questions
            </h3>
            <div className="faq-accordion" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="card" style={{ padding: '1.25rem 1.5rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                <h4 style={{ margin: '0 0 0.4rem 0', fontSize: '1.02rem', fontWeight: 600, color: 'var(--text-color)' }}>
                  Are my files and documents uploaded to any remote server on Utilify?
                </h4>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  No. Utilify operates on a strict client-side computing architecture. All files, PDFs, images, and text inputs are parsed and processed exclusively inside your local device RAM using WebAssembly and modern browser APIs. Zero bytes are uploaded to any external server.
                </p>
              </div>

              <div className="card" style={{ padding: '1.25rem 1.5rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                <h4 style={{ margin: '0 0 0.4rem 0', fontSize: '1.02rem', fontWeight: 600, color: 'var(--text-color)' }}>
                  Is Utilify completely free to use without limits?
                </h4>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  Yes. All 70+ tools on Utilify are 100% free with no file size paywalls, no daily limits, and no registration or credit card required.
                </p>
              </div>

              <div className="card" style={{ padding: '1.25rem 1.5rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                <h4 style={{ margin: '0 0 0.4rem 0', fontSize: '1.02rem', fontWeight: 600, color: 'var(--text-color)' }}>
                  Can I use Utilify tools offline?
                </h4>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  Yes. Once loaded in your browser, all processing takes place locally. PDF conversions, image compression, formatting, and calculations continue to function without network dependencies.
                </p>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* Injected Home Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
    </div>
  );
}
