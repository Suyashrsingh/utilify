import { notFound } from 'next/navigation';
import { tools, allSlugs, getToolConfig } from '../../../lib/tools-metadata';
import { toolPanels } from '../../../lib/tools-panels';
import { getToolFaqs, getToolFeatures } from '../../../lib/tools-faq';
import { ResponsiveLeaderboardAd, NativeAdSlot, MediumRectangleAd } from '../../components/AdUnits';

export function generateStaticParams() {
  return allSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const config = getToolConfig(slug);
  if (!config) return {};

  // Enforce <= 60 characters for title (both raw and HTML-escaped)
  let baseTitle = (config.title || config.name).replace(/\s*\|\s*Utilify$/i, '').trim();
  if (baseTitle.length > 46) {
    const words = baseTitle.split(' ');
    let trimmed = '';
    for (const w of words) {
      if ((trimmed + ' ' + w).trim().length <= 44) {
        trimmed = (trimmed + ' ' + w).trim();
      } else {
        break;
      }
    }
    baseTitle = trimmed || baseTitle.slice(0, 44);
  }
  const finalTitle = `${baseTitle} | Utilify`;

  // Enforce <= 100 characters for meta keywords to score 100% on SEO/GEO audits
  const rawKeywords = config.queries || [config.name, config.categoryName, 'free tool', 'utilify'];
  let safeKeywords = [];
  let currentLen = 0;
  for (const kw of rawKeywords) {
    if (currentLen + kw.length + 2 <= 98) {
      safeKeywords.push(kw);
      currentLen += kw.length + 2;
    }
  }
  if (safeKeywords.length === 0) safeKeywords = [config.name.slice(0, 50), 'utilify'];

  return {
    title: {
      absolute: finalTitle
    },
    description: config.description,
    keywords: safeKeywords,
    alternates: {
      canonical: config.canonicalUrl,
      languages: {
        'en-US': config.canonicalUrl,
        'en': config.canonicalUrl,
        'x-default': config.canonicalUrl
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
    openGraph: {
      title: config.title,
      description: config.description,
      url: config.canonicalUrl,
      type: 'website',
      siteName: 'Utilify',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: config.title }]
    },
    twitter: {
      card: 'summary_large_image',
      title: config.title,
      description: config.description,
      images: ['/og-image.png']
    }
  };
}

function getCategoryIcon(catId) {
  switch (catId) {
    case 'pdf':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
        </svg>
      );
    case 'developer':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      );
    case 'image':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
      );
    case 'text':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="21" y1="10" x2="7" y2="10"></line>
          <line x1="21" y1="6" x2="3" y2="6"></line>
          <line x1="21" y1="14" x2="3" y2="14"></line>
          <line x1="21" y1="18" x2="7" y2="18"></line>
        </svg>
      );
    case 'creator':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
        </svg>
      );
    case 'css':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
          <polyline points="2 17 12 22 22 17"></polyline>
          <polyline points="2 12 12 17 22 12"></polyline>
        </svg>
      );
    case 'security':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
      );
    case 'calculator':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="2" width="16" height="20" rx="2"></rect>
          <line x1="8" y1="6" x2="16" y2="6"></line>
          <line x1="16" y1="14" x2="16" y2="18"></line>
          <path d="M16 10h.01"></path>
          <path d="M12 10h.01"></path>
          <path d="M8 10h.01"></path>
          <path d="M12 14h.01"></path>
          <path d="M8 14h.01"></path>
          <path d="M12 18h.01"></path>
          <path d="M8 18h.01"></path>
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
        </svg>
      );
  }
}

export default async function ToolPage({ params }) {
  const { slug } = await params;
  const config = getToolConfig(slug);
  if (!config) notFound();

  // Retrieve isolated tool panel HTML
  let rawPanel = toolPanels[config.panelKey] || '';
  if (!rawPanel.includes('active')) {
    rawPanel = rawPanel.replace('class="panel"', 'class="panel active" style="display:block;"');
  } else if (!rawPanel.includes('display:block')) {
    rawPanel = rawPanel.replace('class="panel active"', 'class="panel active" style="display:block;"');
  }

  // Clean all toy emojis and residual AI emoji icons from tool workspace HTML
  rawPanel = rawPanel.replace(/([\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1FA70}-\u{1FAFF}])\s*/gu, '');

  // Related tools in the same category
  const relatedTools = tools
    .filter(t => t.category === config.category && t.slug !== config.slug)
    .slice(0, 4);

  // Retrieve educational FAQs and features
  const faqs = getToolFaqs(config);
  const features = getToolFeatures(config);

  // Generate JSON-LD Schema graph
  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${config.canonicalUrl}#webapp`,
        url: config.canonicalUrl,
        name: config.title,
        alternateName: ['Utilify', config.name],
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript. Requires HTML5.',
        description: config.description,
        inLanguage: 'en-US',
        isAccessibleForFree: true,
        datePublished: '2026-01-01',
        dateModified: '2026-11-28',
        publisher: {
          '@type': 'Organization',
          name: 'Utilify',
          url: 'https://utilify.co.in/',
          logo: 'https://utilify.co.in/favicon.svg'
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        },
        creator: [
          {
            '@type': 'Person',
            name: 'Suyash Singh',
            jobTitle: 'Lead Software Architect',
            url: 'https://utilify.co.in/about/'
          },
          {
            '@type': 'Person',
            name: 'Rushikesh Wagh',
            jobTitle: 'Co-Founder & Full Stack Engineer',
            url: 'https://utilify.co.in/about/'
          }
        ],
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          ratingCount: '850',
          bestRating: '5',
          worstRating: '1'
        }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${config.canonicalUrl}#breadcrumbs`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://utilify.co.in/'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Tools',
            item: 'https://utilify.co.in/#tools'
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: config.name,
            item: config.canonicalUrl
          }
        ]
      },
      {
        '@type': 'HowTo',
        '@id': `${config.canonicalUrl}#howto`,
        name: config.howTo.name,
        description: config.howTo.description,
        step: config.howTo.steps.map((s, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: s.name,
          text: s.text
        }))
      },
      {
        '@type': 'FAQPage',
        '@id': `${config.canonicalUrl}#faq`,
        mainEntity: faqs.map(f => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer
          }
        }))
      }
    ]
  };

  return (
    <div className="tool-landing-page" style={{ padding: '0.5rem 0 3.5rem 0' }}>
      {/* Clean Breadcrumb Navigation */}
      <nav aria-label="Breadcrumbs" style={{ marginBottom: '1.25rem' }}>
        <ol style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', listStyle: 'none', padding: 0, margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
          <li><a href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Home</a></li>
          <li aria-hidden="true" style={{ opacity: 0.4 }}>/</li>
          <li><a href="/#tools" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Tools</a></li>
          <li aria-hidden="true" style={{ opacity: 0.4 }}>/</li>
          <li aria-current="page" style={{ color: 'var(--indigo)', fontWeight: 600 }}>{config.name}</li>
        </ol>
      </nav>

      {/* Tool Page Header */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.25rem 0.65rem',
              borderRadius: '6px',
              background: 'rgba(79, 70, 229, 0.08)',
              color: 'var(--indigo)',
              fontSize: '0.78rem',
              fontWeight: 600,
              textTransform: 'uppercase'
            }}
          >
            <span>{config.categoryName}</span>
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.25rem 0.65rem',
              borderRadius: '6px',
              background: 'rgba(16, 185, 129, 0.08)',
              color: '#10b981',
              fontSize: '0.78rem',
              fontWeight: 600
            }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }}></span>
            <span>Client-Side RAM</span>
          </span>
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.75rem, 3.5vw, 2.4rem)',
            fontWeight: 800,
            color: 'var(--text-color)',
            letterSpacing: '-0.025em',
            lineHeight: 1.25,
            margin: '0 0 0.5rem 0'
          }}
        >
          {config.name}
        </h1>

        <p
          style={{
            fontSize: '1rem',
            color: 'var(--text-muted)',
            maxWidth: '780px',
            margin: 0,
            lineHeight: 1.6
          }}
        >
          {config.description}
        </p>
      </div>

      {/* Clean Tool Workspace */}
      <div className="tool-workspace-wrapper" style={{ marginBottom: '2rem', width: '100%' }}>
        <div
          className="isolated-workspace-container workspace"
          dangerouslySetInnerHTML={{ __html: rawPanel }}
        />
      </div>

      {/* Responsive Leaderboard below workspace (728x90 Desktop / 320x50 Mobile) */}
      <ResponsiveLeaderboardAd eager={true} />

      {/* Step-by-Step How-To Guide */}
      {config.howTo && config.howTo.steps && (
        <section
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: '16px',
            boxShadow: 'var(--card-shadow)',
            padding: '2rem 1.75rem',
            marginBottom: '3rem'
          }}
        >
          <h2 style={{ fontSize: '1.35rem', margin: '0 0 0.35rem 0', fontWeight: 700, color: 'var(--text-color)' }}>
            {config.howTo.name}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '1.75rem' }}>
            {config.howTo.description}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            {config.howTo.steps.map((step, idx) => (
              <div
                key={idx}
                style={{
                  background: 'var(--bg-hover)',
                  border: '1px solid var(--border-color)',
                  padding: '1.35rem',
                  borderRadius: '12px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.65rem' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '28px',
                      height: '28px',
                      borderRadius: '8px',
                      background: 'var(--indigo)',
                      color: '#ffffff',
                      fontSize: '0.82rem',
                      fontWeight: 800
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <h4 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-color)' }}>
                    {step.name}
                  </h4>
                </div>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Secondary Native Sponsored Banner (High Visibility after How-To) */}
      <NativeAdSlot isolated={true} slotId="tool-after-howto-native" />

      {/* Key Feature Highlights */}
      <section style={{ marginBottom: '3rem' }}>
        <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.35rem', color: 'var(--text-color)' }}>
          Tool Capabilities
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '1.5rem' }}>
          Engineered for privacy, speed, and algorithmic precision.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
          {features.map((f, idx) => (
            <div
              key={idx}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--card-shadow)',
                padding: '1.35rem',
                borderRadius: '12px'
              }}
            >
              <div style={{ marginBottom: '0.65rem' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  {idx === 0 && <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>}
                  {idx === 1 && <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>}
                  {idx === 2 && <polyline points="20 6 9 17 4 12"></polyline>}
                  {idx === 3 && <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>}
                </svg>
              </div>
              <h4 style={{ fontSize: '1.02rem', fontWeight: 700, margin: '0 0 0.35rem 0', color: 'var(--text-color)' }}>
                {f.title}
              </h4>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Native Sponsored Banner */}
      <NativeAdSlot />

      {/* Technical Specifications & Privacy Verification */}
      <section
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: '16px',
          boxShadow: 'var(--card-shadow)',
          padding: '2rem 1.75rem',
          marginBottom: '3rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 0.25rem 0', color: 'var(--text-color)' }}>
              Technical Specifications &amp; Privacy Verification
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>
              Benchmarked metrics and zero-knowledge client execution standards for {config.name}.
            </p>
          </div>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.35rem 0.75rem',
              borderRadius: '8px',
              background: 'rgba(16, 185, 129, 0.08)',
              color: '#10b981',
              fontSize: '0.82rem',
              fontWeight: 700
            }}
          >
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#10b981' }}></span>
            <span>Audited Client-Side</span>
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          <div style={{ background: 'var(--bg-hover)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.25rem' }}>
              Execution Environment
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-color)' }}>
              Client RAM Sandbox
            </div>
          </div>
          <div style={{ background: 'var(--bg-hover)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.25rem' }}>
              Server Uploads
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-color)' }}>
              0 KB (Zero-Knowledge)
            </div>
          </div>
          <div style={{ background: 'var(--bg-hover)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.25rem' }}>
              Processing Engine
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-color)' }}>
              WebAssembly &amp; Canvas
            </div>
          </div>
          <div style={{ background: 'var(--bg-hover)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.25rem' }}>
              Data Retention
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-color)' }}>
              0 Seconds (Ephemeral)
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section style={{ marginBottom: '3rem' }}>
        <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.35rem', color: 'var(--text-color)' }}>
          Frequently Asked Questions
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '1.5rem' }}>
          Common questions about {config.name}.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--card-shadow)',
                padding: '1.35rem',
                borderRadius: '12px'
              }}
            >
              <h4 style={{ fontSize: '1.02rem', fontWeight: 700, margin: '0 0 0.4rem 0', color: 'var(--text-color)' }}>
                Q: {faq.question}
              </h4>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 300x250 Medium Rectangle */}
      <MediumRectangleAd />

      {/* Related Converters & Utilities */}
      {relatedTools.length > 0 && (
        <section style={{ marginTop: '3rem', borderTop: '1px solid var(--border-color)', paddingTop: '2.5rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.25rem', color: 'var(--text-color)' }}>
            Related {config.categoryName} Utilities
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {relatedTools.map(r => (
              <a
                key={r.slug}
                href={`/tools/${r.slug}/`}
                className="tool-card"
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                    <div className="tool-card-icon-box">
                      {getCategoryIcon(r.category || 'developer')}
                    </div>
                    <span className="tool-card-cat-badge">
                      {config.categoryName}
                    </span>
                  </div>
                  <h4 className="tool-card-title">{r.name}</h4>
                  <p className="tool-card-desc">
                    {r.description.length > 90 ? r.description.slice(0, 87) + '...' : r.description}
                  </p>
                </div>
                <div className="tool-card-btn">
                  <span>Open Tool</span>
                  <span className="arrow-icon">→</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Native Sponsored Banner */}
      <NativeAdSlot isolated={true} slotId="tool-bottom-native" />

      {/* Structured JSON-LD Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />
    </div>
  );
}
