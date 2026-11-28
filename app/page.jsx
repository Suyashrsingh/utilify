import ToolsShowcase from './components/ToolsShowcase';
import BrandLogo from './components/BrandLogo';

export const metadata = {
  title: 'Utilify | 80+ Free Client-Side Web Tools, PDF & Image Converters',
  description: 'Utilify features 80+ free, client-side tools: code to image, tweet to image, sign PDF online, bionic reading, CSS glassmorphism, make PDF look scanned, keyboard tester, and image converters offline with zero uploads.',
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
      category: 'Code & DevOps',
      desc: 'Turn code into clean syntax screenshot images with macOS window dots and gradients.'
    },
    {
      icon: '🐦',
      name: 'Tweet to Image Converter',
      slug: 'tweet-to-image-converter',
      category: 'Social Creator',
      desc: 'Create realistic Twitter / X post mockups with custom avatar, verified badge, and likes.'
    },
    {
      icon: '✍️',
      name: 'Sign PDF Online Free',
      slug: 'sign-pdf',
      category: 'PDF & Docs',
      desc: 'Draw, type, or upload digital signatures and place them anywhere on PDF contracts.'
    },
    {
      icon: '📖',
      name: 'Bionic Reading Converter',
      slug: 'bionic-reading-converter',
      category: 'Text & Content',
      desc: 'Convert plain text into bionic reading format by bolding fixation letters to speed up reading.'
    },
    {
      icon: '🪟',
      name: 'CSS Glassmorphism Generator',
      slug: 'css-glassmorphism-generator',
      category: 'CSS & Design',
      desc: 'Design frosted glass UI cards with real-time blur, opacity, border, and CSS export.'
    },
    {
      icon: '🖨️',
      name: 'Make PDF Look Scanned',
      slug: 'make-pdf-look-scanned',
      category: 'PDF & Docs',
      desc: 'Simulate paper tilt, photocopier noise, grayscale jitter, and scanner artifacts.'
    }
  ];

  return (
    <div className="home-view-container" style={{ paddingBottom: '3rem' }}>
      {/* Clean 2-Color Hero Header */}
      <section
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: '16px',
          padding: '3.5rem 1.75rem 3rem',
          textAlign: 'center',
          marginBottom: '2.5rem'
        }}
      >
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.35rem 0.85rem',
                borderRadius: '9999px',
                background: 'rgba(79, 70, 229, 0.08)',
                border: '1px solid rgba(79, 70, 229, 0.2)',
                color: 'var(--indigo)',
                fontSize: '0.8rem',
                fontWeight: 700
              }}
            >
              <BrandLogo size={16} showText={false} />
              <span>80+ FREE CLIENT-SIDE WEB UTILITIES</span>
            </span>
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 4.5vw, 3.2rem)',
              fontWeight: 800,
              lineHeight: 1.18,
              color: 'var(--text-color)',
              letterSpacing: '-0.025em',
              marginBottom: '1rem'
            }}
          >
            All-in-One Online Toolbox for <br className="hidden-mobile" />
            <span style={{ color: 'var(--indigo)' }}>Creators &amp; Developers</span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(0.98rem, 1.6vw, 1.1rem)',
              color: 'var(--text-muted)',
              lineHeight: 1.6,
              maxWidth: '680px',
              margin: '0 auto 2rem'
            }}
          >
            Free, fast tools for PDF conversion, image editing, code formatting, and social media. Everything runs 100% locally in your browser memory with zero file uploads.
          </p>

          <div
            style={{
              display: 'flex',
              gap: '0.85rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginBottom: '2.25rem'
            }}
          >
            <a
              href="#tools"
              className="primary-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.75rem 1.6rem',
                fontSize: '0.96rem',
                fontWeight: 600,
                borderRadius: '8px',
                textDecoration: 'none'
              }}
            >
              <span>Explore All Tools</span>
              <span>→</span>
            </a>
            <a
              href="/tools/code-to-image-converter/"
              className="secondary-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.75rem 1.4rem',
                fontSize: '0.96rem',
                fontWeight: 600,
                borderRadius: '8px',
                textDecoration: 'none'
              }}
            >
              💻 Code to Image
            </a>
          </div>

          {/* Clean 4-Item Feature Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
              gap: '1rem',
              paddingTop: '1.75rem',
              borderTop: '1px solid var(--border-color)',
              textAlign: 'center'
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.98rem', color: 'var(--text-color)' }}>🔒 Zero Uploads</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Executes in browser RAM</div>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.98rem', color: 'var(--text-color)' }}>⚡ Instant Processing</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Near-native Wasm speed</div>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.98rem', color: 'var(--text-color)' }}>✨ 100% Free Forever</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No credit card or paywalls</div>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.98rem', color: 'var(--text-color)' }}>🛡️ Zero Registration</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No tracking or sign-up</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Spotlight Grid */}
      <section style={{ marginBottom: '2.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.15rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 0.2rem 0', color: 'var(--text-color)' }}>
              Featured Tools
            </h2>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Popular utilities used daily by developers, designers, and creators.
            </p>
          </div>
          <a href="#tools" style={{ color: 'var(--indigo)', fontSize: '0.88rem', fontWeight: 600, textDecoration: 'none' }}>
            View all 80+ tools →
          </a>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '1.25rem' }}>
          {trendingSpotlight.map((item) => (
            <a
              key={item.slug}
              href={`/tools/${item.slug}/`}
              className="spotlight-card"
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '8px',
                      background: 'rgba(79, 70, 229, 0.08)',
                      border: '1px solid rgba(79, 70, 229, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.35rem'
                    }}
                  >
                    {item.icon}
                  </div>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      color: 'var(--indigo)',
                      textTransform: 'uppercase',
                      background: 'rgba(79, 70, 229, 0.08)',
                      padding: '0.15rem 0.5rem',
                      borderRadius: '4px'
                    }}
                  >
                    {item.category}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0 0 0.35rem 0', color: 'var(--text-color)' }}>
                  {item.name}
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
                  {item.desc}
                </p>
              </div>
              <div style={{ marginTop: '1rem', color: 'var(--indigo)', fontWeight: 600, fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <span>Launch Tool</span>
                <span>→</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Main Tools Directory */}
      <ToolsShowcase />

      {/* Structured Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
    </div>
  );
}
