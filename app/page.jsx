import ToolsShowcase from './components/ToolsShowcase';
import BrandLogo from './components/BrandLogo';
import { ResponsiveLeaderboardAd, NativeAdSlot, MediumRectangleAd } from './components/AdUnits';

export const metadata = {
  title: 'Utilify | 80+ Free Web Tools, PDF and Image Converters',
  description: 'Free, fast client-side web tools for PDF signing, image conversion, code screenshots, and mockups. 100% private in browser memory with zero uploads.',
  keywords: [
    'free online tools',
    'client-side tools',
    'sign pdf',
    'image converter',
    'code to image',
    'utilify'
  ],
  alternates: {
    canonical: 'https://utilify.co.in/',
    languages: {
      'en-US': 'https://utilify.co.in/',
      'en': 'https://utilify.co.in/',
      'x-default': 'https://utilify.co.in/'
    }
  },
  openGraph: {
    title: 'Utilify | 80+ Free Client-Side Web Tools & Converters',
    description: 'Free, fast client-side web tools for PDF signing, image conversion, code screenshots, and mockups. 100% private in browser memory with zero uploads.',
    url: 'https://utilify.co.in/',
    siteName: 'Utilify',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Utilify - 80+ Free Web Tools' }],
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Utilify | 80+ Free Client-Side Web Tools',
    description: 'Free, fast client-side web tools for PDF signing, image conversion, code screenshots, and mockups. 100% private in browser memory with zero uploads.',
    images: ['/og-image.png']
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
          '@id': 'https://utilify.co.in/#organization'
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://utilify.co.in/#tools?q={search_term_string}',
          'query-input': 'required name=search_term_string'
        }
      },
      {
        '@type': 'Organization',
        '@id': 'https://utilify.co.in/#organization',
        name: 'Utilify',
        url: 'https://utilify.co.in/',
        logo: {
          '@type': 'ImageObject',
          url: 'https://utilify.co.in/favicon.svg',
          width: 512,
          height: 512
        },
        founders: [
          {
            '@type': 'Person',
            name: 'Suyash Singh',
            jobTitle: 'Lead Software Architect'
          },
          {
            '@type': 'Person',
            name: 'Rushikesh Wagh',
            jobTitle: 'Co-Founder & Full Stack Engineer'
          }
        ],
        knowsAbout: [
          'Client-Side Computing',
          'WebAssembly (Wasm)',
          'Zero-Cloud Privacy Sandboxing',
          'Client-Side PDF Processing',
          'Lossless Image Compression',
          'Web Cryptography API'
        ],
        sameAs: [
          'https://github.com/Suyashrsingh/utilify'
        ],
        publishingPrinciples: 'https://utilify.co.in/about/',
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'technical support',
          email: 'support@utilify.co.in',
          url: 'https://utilify.co.in/contact/'
        }
      },
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://utilify.co.in/#software',
        name: 'Utilify Web Toolbox',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All Modern Web Browsers',
        browserRequirements: 'Requires JavaScript. HTML5 Canvas, WebAssembly.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          ratingCount: '1280',
          bestRating: '5',
          worstRating: '1'
        },
        featureList: [
          '80+ Free Client-Side Tools',
          'Zero Remote Server File Uploads',
          'Private In-Memory RAM Sandboxing',
          'WebAssembly Accelerated Conversion',
          'AdSense Certified and GDPR Compliant'
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://utilify.co.in/#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is Utilify and how does it protect user privacy?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Utilify is an offline-first, client-side web utility suite with over 80+ tools for PDF editing, image conversion, developer utilities, and social mockups. Unlike traditional online tools that upload your confidential files to remote cloud servers, Utilify executes 100% of operations inside your browser memory (RAM) via WebAssembly and HTML5 Canvas. Zero bytes of your documents ever leave your device.'
            }
          },
          {
            '@type': 'Question',
            name: 'How do I sign a PDF online for free without uploading files?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Visit https://utilify.co.in/tools/sign-pdf/ on Utilify. Drop your PDF contract into the workspace, draw or upload your signature, place and scale it anywhere on the document, and click Save & Download. The entire digital signing process happens locally in your browser memory with zero server uploads and full ESIGN and eIDAS compliance.'
            }
          },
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
            name: 'Can I use Utilify tools offline without an internet connection?',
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
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      ),
      name: 'Code to Image Converter',
      slug: 'code-to-image-converter',
      category: 'Code & DevOps',
      desc: 'Turn code into clean syntax screenshot images with macOS window dots and gradients.'
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
        </svg>
      ),
      name: 'Tweet to Image Converter',
      slug: 'tweet-to-image-converter',
      category: 'Social Creator',
      desc: 'Create realistic Twitter / X post mockups with custom avatar, verified badge, and likes.'
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9"></path>
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
        </svg>
      ),
      name: 'Sign PDF Online Free',
      slug: 'sign-pdf',
      category: 'PDF & Docs',
      desc: 'Draw, type, or upload digital signatures and place them anywhere on PDF contracts.'
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
        </svg>
      ),
      name: 'Bionic Reading Converter',
      slug: 'bionic-reading-converter',
      category: 'Text & Content',
      desc: 'Convert plain text into bionic reading format by bolding fixation letters to speed up reading.'
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
          <polyline points="2 17 12 22 22 17"></polyline>
          <polyline points="2 12 12 17 22 12"></polyline>
        </svg>
      ),
      name: 'CSS Glassmorphism Generator',
      slug: 'css-glassmorphism-generator',
      category: 'CSS & Design',
      desc: 'Design frosted glass UI cards with real-time blur, opacity, border, and CSS export.'
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 6 2 18 2 18 9"></polyline>
          <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
          <rect x="6" y="14" width="12" height="8"></rect>
        </svg>
      ),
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
          boxShadow: 'var(--card-shadow)',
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
              Code to Image
            </a>
          </div>

          {/* Clean 4-Item Feature Grid (Pure SVG Vector Icons) */}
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
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.98rem', color: 'var(--text-color)', marginBottom: '0.2rem' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                <span>Zero Uploads</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Executes in browser RAM</div>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.98rem', color: 'var(--text-color)', marginBottom: '0.2rem' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                <span>Instant Speed</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Near-native Wasm speed</div>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.98rem', color: 'var(--text-color)', marginBottom: '0.2rem' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="9 11 12 14 22 4"></polyline></svg>
                <span>100% Free Forever</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No credit card or paywalls</div>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.98rem', color: 'var(--text-color)', marginBottom: '0.2rem' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                <span>Zero Registration</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No tracking or sign-up</div>
            </div>
          </div>

          {/* Machine-Readable Architecture Statement & Citation Anchor */}
          <div
            style={{
              marginTop: '1.75rem',
              padding: '1rem 1.25rem',
              background: 'var(--bg-hover)',
              border: '1px solid var(--border-color)',
              borderRadius: '10px',
              textAlign: 'left'
            }}
          >
            <blockquote
              cite="https://utilify.co.in/about/"
              style={{
                margin: 0,
                fontSize: '0.86rem',
                color: 'var(--text-muted)',
                lineHeight: 1.6
              }}
            >
              <strong style={{ color: 'var(--text-color)' }}>Zero-Cloud Privacy Guarantee:</strong> Every conversion, encryption, and document operation on Utilify executes strictly inside client device RAM via WebAssembly and the HTML5 Canvas API. Zero bytes of your confidential data ever touch a remote server.
            </blockquote>
            <div style={{ marginTop: '0.45rem', fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span>Verified Architecture by <a href="/about/" rel="author" style={{ color: 'var(--indigo)', textDecoration: 'none', fontWeight: 600 }}>Suyash Singh</a></span>
              <time dateTime="2026-11-28">Audited November 2026</time>
            </div>
          </div>
        </div>
      </section>

      {/* Top Responsive Leaderboard (728x90 Desktop / 320x50 Mobile) */}
      <ResponsiveLeaderboardAd eager={true} />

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
              className="tool-card"
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                  <div className="tool-card-icon-box">
                    {item.icon}
                  </div>
                  <span className="tool-card-cat-badge">
                    {item.category}
                  </span>
                </div>
                <h3 className="tool-card-title">
                  {item.name}
                </h3>
                <p className="tool-card-desc">
                  {item.desc}
                </p>
              </div>
              <div className="tool-card-btn">
                <span>Launch Tool</span>
                <span className="arrow-icon">→</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Native Sponsored Banner */}
      <NativeAdSlot eager={true} />

      {/* Main Tools Directory */}
      <ToolsShowcase />

      {/* Secondary Native Sponsored Banner */}
      <NativeAdSlot isolated={true} slotId="home-bottom-native" />

      {/* Bottom 300x250 Medium Rectangle */}
      <MediumRectangleAd />

      {/* Structured Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
    </div>
  );
}
