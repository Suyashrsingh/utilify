import ToolsShowcase from './components/ToolsShowcase';

export const metadata = {
  title: 'Utilify | 70+ Free Client-Side Web Tools, PDF & Image Converters',
  description: 'Utilify (Utilify AI) features 70+ free, client-side tools: sign PDF online free, convert JPG to PDF, download YouTube thumbnails, extract PDF text, and generate code offline with zero uploads.',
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

  return (
    <div className="home-view-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="badge-wrapper">
            <span className="badge-new animate-fade">
              <span className="highlight-count">70+</span> PRO UTILITY TOOLS ACTIVE 🚀
            </span>
          </div>

          <h1 className="hero-title">
            The Ultimate Tool Suite for Creators &amp; Developers
          </h1>

          <p className="hero-subtitle">
            A premium collection of <span className="highlight-count">70+</span> utility web tools built for speed, privacy, and flawless text, image, and data formatting. No tracking, no accounts, 100% local computations.
          </p>

          <div className="hero-actions">
            <a href="#tools" className="primary-btn hero-btn">
              <span>Explore Active Tools</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <a href="/about/" className="secondary-btn hero-btn">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Interactive Tool Showcase */}
      <ToolsShowcase />

      {/* Substantial Knowledge Base & Architectural Deep-Dive */}
      <section className="knowledge-base-section" style={{ marginTop: '3.5rem' }}>
        <article className="blog-card" style={{ padding: '2rem' }}>
          <header>
            <span className="badge" style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#6366f1' }}>
              Architecture &amp; Privacy
            </span>
            <h2 style={{ fontSize: '1.6rem', marginTop: '0.75rem' }}>
              Enterprise-Grade Privacy &amp; The Future of Client-Side Web Computing
            </h2>
          </header>

          <div className="blog-content" style={{ marginTop: '1rem', lineHeight: '1.7', color: 'var(--text-color)' }}>
            <p>
              In traditional web conversion services, users are forced to upload sensitive tax forms, contracts, personal photos, and source code to remote third-party cloud servers. This legacy paradigm exposes private information to remote data breaches, unencrypted transit risks, and invasive analytics profiling.
            </p>

            <h3 style={{ fontSize: '1.25rem', marginTop: '1.5rem', marginBottom: '0.5rem' }}>
              Why In-Browser RAM Execution Protects You:
            </h3>
            <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><strong>Zero Cloud Uploads:</strong> Files remain isolated in your device&apos;s physical RAM. The moment you close the tab, the allocated memory buffer is instantly freed by the browser garbage collector.</li>
              <li><strong>Instant Performance:</strong> Eliminate sluggish network roundtrips. Converting a 10-page PDF to JPG or merging high-resolution images occurs at local CPU and GPU speeds.</li>
              <li><strong>Offline Capability:</strong> Once cached, tools like the Word Counter, Case Converter, Hash Generator, and Regex Cleaner run seamlessly without an active internet connection.</li>
              <li><strong>ESIGN &amp; eIDAS Compliance:</strong> Our digital signature engine renders signatures locally into the PDF document stream, ensuring confidential legal contracts never leave your custody.</li>
            </ul>

            <h3 style={{ fontSize: '1.25rem', marginTop: '1.75rem', marginBottom: '0.5rem' }}>
              Frequently Asked Questions (FAQ)
            </h3>
            <div className="faq-accordion" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '1rem' }}>
              <div className="faq-item" style={{ padding: '1rem 1.25rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-card)' }}>
                <h4 style={{ margin: '0 0 0.4rem 0', fontSize: '1rem', fontWeight: 600 }}>Are my files and documents uploaded to any remote server on Utilify?</h4>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  No. Utilify operates on a strict client-side computing architecture. All files, PDFs, images, and text inputs are parsed and processed exclusively inside your local device RAM using WebAssembly and modern browser APIs. Zero bytes are uploaded to any external server.
                </p>
              </div>

              <div className="faq-item" style={{ padding: '1rem 1.25rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-card)' }}>
                <h4 style={{ margin: '0 0 0.4rem 0', fontSize: '1rem', fontWeight: 600 }}>Is Utilify completely free to use without limits?</h4>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  Yes. All 70+ tools on Utilify are 100% free with no file size paywalls, no daily limits, and no registration or credit card required.
                </p>
              </div>

              <div className="faq-item" style={{ padding: '1rem 1.25rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-card)' }}>
                <h4 style={{ margin: '0 0 0.4rem 0', fontSize: '1rem', fontWeight: 600 }}>Can I use Utilify tools offline?</h4>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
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
