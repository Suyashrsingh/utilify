import { notFound } from 'next/navigation';
import { tools, allSlugs, getToolConfig } from '../../../lib/tools-metadata';
import { toolPanels } from '../../../lib/tools-panels';
import { getToolFaqs, getToolFeatures } from '../../../lib/tools-faq';

export function generateStaticParams() {
  return allSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const config = getToolConfig(slug);
  if (!config) return {};

  const cleanTitle = config.title.replace(/\s*\|\s*Utilify$/i, '').trim();

  return {
    title: cleanTitle,
    description: config.description,
    alternates: {
      canonical: config.canonicalUrl
    },
    openGraph: {
      title: config.title,
      description: config.description,
      url: config.canonicalUrl,
      type: 'website',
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
        alternateName: ['Utilify', 'Utilify AI', config.name],
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript. Requires HTML5.',
        description: config.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        },
        creator: {
          '@type': 'Person',
          name: 'Rushikesh Wagh'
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
    <div className="tool-landing-page" style={{ padding: '0.5rem 0 4rem 0' }}>
      {/* Frosted Glass Breadcrumb Pill */}
      <nav aria-label="Breadcrumbs" className="glass-pill" style={{ marginBottom: '1.5rem', display: 'inline-flex', padding: '0.45rem 1.15rem' }}>
        <ol style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', listStyle: 'none', padding: 0, margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
          <li><a href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.15s ease' }}>Home</a></li>
          <li aria-hidden="true" style={{ opacity: 0.4 }}>/</li>
          <li><a href="/#tools" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.15s ease' }}>Tools</a></li>
          <li aria-hidden="true" style={{ opacity: 0.4 }}>/</li>
          <li aria-current="page" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>{config.name}</li>
        </ol>
      </nav>

      {/* Hero Header with High-Impact Intent & Category Chip */}
      <div className="tool-page-header" style={{ marginBottom: '1.75rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <span className="glass-pill" style={{ color: 'var(--indigo)', borderColor: 'rgba(99, 102, 241, 0.3)', background: 'rgba(99, 102, 241, 0.1)' }}>
            <span style={{ fontSize: '1rem' }}>{config.icon}</span>
            <span>{config.categoryName}</span>
          </span>
          <span className="glass-pill" style={{ color: '#10b981', borderColor: 'rgba(16, 185, 129, 0.3)', background: 'rgba(16, 185, 129, 0.1)' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }}></span>
            <span>Client RAM Active</span>
          </span>
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.85rem, 3.8vw, 2.6rem)',
            fontWeight: 800,
            color: 'var(--text-color)',
            letterSpacing: '-0.025em',
            lineHeight: 1.2,
            margin: '0 0 0.65rem 0'
          }}
        >
          {config.name}
        </h1>

        <p
          style={{
            fontSize: '1.02rem',
            color: 'var(--text-muted)',
            maxWidth: '800px',
            margin: 0,
            lineHeight: 1.65
          }}
        >
          {config.description}
        </p>
      </div>

      {/* Glossy Trust & Security Badges Bar */}
      <div className="tool-trust-bar" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginBottom: '2rem' }}>
        <span className="glass-pill" style={{ color: '#10b981', borderColor: 'rgba(16, 185, 129, 0.3)' }}>
          🔒 100% In-Browser RAM
        </span>
        <span className="glass-pill" style={{ color: '#0ea5e9', borderColor: 'rgba(14, 165, 233, 0.3)' }}>
          ⚡ Zero Cloud Uploads
        </span>
        <span className="glass-pill" style={{ color: '#a855f7', borderColor: 'rgba(168, 85, 247, 0.3)' }}>
          ✨ Free &amp; Lossless Export
        </span>
        <span className="glass-pill" style={{ color: '#f59e0b', borderColor: 'rgba(245, 158, 11, 0.3)' }}>
          🛡️ No Registration Required
        </span>
      </div>

      {/* Elevated Frosted Glass Tool Workspace Container */}
      <div className="tool-workspace-glass" style={{ padding: '2rem 1.5rem', marginBottom: '3.5rem' }}>
        <div
          className="isolated-workspace-container"
          dangerouslySetInnerHTML={{ __html: rawPanel }}
        />
      </div>

      {/* Visual Step-by-Step How-To Guide */}
      {config.howTo && config.howTo.steps && (
        <section className="glass-panel" style={{ padding: '2.5rem 2rem', marginBottom: '3.5rem', borderRadius: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '1.6rem' }}>📖</span>
            <h2 style={{ fontSize: '1.45rem', margin: 0, fontWeight: 700, color: 'var(--text-color)', letterSpacing: '-0.02em' }}>
              {config.howTo.name}
            </h2>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', marginBottom: '2rem', lineHeight: 1.65 }}>
            {config.howTo.description}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {config.howTo.steps.map((step, idx) => (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '1.5rem',
                  borderRadius: '14px',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      background: 'linear-gradient(135deg, var(--indigo) 0%, #06b6d4 100%)',
                      color: '#ffffff',
                      fontSize: '0.85rem',
                      fontWeight: 800,
                      boxShadow: '0 4px 12px rgba(99, 102, 241, 0.35)'
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <h4 style={{ margin: 0, fontSize: '1.02rem', fontWeight: 700, color: 'var(--text-color)' }}>
                    {step.name}
                  </h4>
                </div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Key Architectural & Enterprise Highlights */}
      <section style={{ marginBottom: '3.5rem' }}>
        <h3 style={{ fontSize: '1.45rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-color)', letterSpacing: '-0.02em' }}>
          Engineered for Security, Speed &amp; Accuracy
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', marginBottom: '1.75rem' }}>
          Explore the architectural advantages of client-side browser computing over legacy cloud converters.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {features.map((f, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.65rem' }}>{f.icon}</div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.45rem 0', color: 'var(--text-color)' }}>
                {f.title}
              </h4>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Architecture: Client-Side vs Cloud Upload Comparison */}
      <section className="glass-panel" style={{ padding: '2.5rem 2rem', marginBottom: '3.5rem', borderRadius: '18px' }}>
        <h3 style={{ fontSize: '1.45rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-color)', letterSpacing: '-0.02em' }}>
          Client-Side Processing vs. Traditional Cloud Converters
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', marginBottom: '1.75rem', lineHeight: 1.65 }}>
          Traditional converter platforms upload your confidential personal and legal documents across the internet to remote cloud servers. Here is how Utilify&apos;s local execution architecture guarantees complete confidentiality:
        </p>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.92rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.12)', background: 'rgba(255, 255, 255, 0.03)' }}>
                <th style={{ padding: '1rem', color: 'var(--text-color)', fontWeight: 700 }}>Architecture Metric</th>
                <th style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: 800 }}>Utilify (In-Browser RAM)</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 600 }}>Traditional Cloud Converters</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
                <td style={{ padding: '1rem', fontWeight: 600 }}>Document Transmission</td>
                <td style={{ padding: '1rem', color: '#10b981', fontWeight: 700 }}>🔒 0 bytes sent (100% Local Device)</td>
                <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>Uploaded across public internet</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
                <td style={{ padding: '1rem', fontWeight: 600 }}>Data Retention &amp; Storage</td>
                <td style={{ padding: '1rem', color: '#10b981', fontWeight: 700 }}>Instantly destroyed on tab close</td>
                <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>Cached on cloud disks for 1-24 hours</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
                <td style={{ padding: '1rem', fontWeight: 600 }}>Processing Latency</td>
                <td style={{ padding: '1rem', color: '#10b981', fontWeight: 700 }}>⚡ Zero queue time (Near-native speed)</td>
                <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>Lagged by server load &amp; upload speed</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
                <td style={{ padding: '1rem', fontWeight: 600 }}>Privacy &amp; Compliance</td>
                <td style={{ padding: '1rem', color: '#10b981', fontWeight: 700 }}>GDPR, HIPAA, and Zero-Knowledge compliant</td>
                <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>Third-party cloud data exposure risk</td>
              </tr>
              <tr>
                <td style={{ padding: '1rem', fontWeight: 600 }}>Pricing &amp; Watermarks</td>
                <td style={{ padding: '1rem', color: '#10b981', fontWeight: 700 }}>✨ Free forever, zero watermarks</td>
                <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>Daily paywalls, watermarks, trial limits</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Comprehensive Frequently Asked Questions (FAQ) */}
      <section style={{ marginBottom: '3.5rem' }}>
        <h3 style={{ fontSize: '1.45rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-color)', letterSpacing: '-0.02em' }}>
          Frequently Asked Questions
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', marginBottom: '1.75rem' }}>
          Common technical, legal, and operational questions about {config.name}.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
              <h4 style={{ fontSize: '1.08rem', fontWeight: 700, margin: '0 0 0.5rem 0', color: 'var(--text-color)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: 'var(--primary-color)' }}>Q:</span> {faq.question}
              </h4>
              <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Converters & Utilities */}
      {relatedTools.length > 0 && (
        <section style={{ marginTop: '3.5rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '3rem' }}>
          <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '1.25rem', color: 'var(--text-color)', letterSpacing: '-0.02em' }}>
            Related {config.categoryName} Utilities
          </h3>
          <div className="showcase-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {relatedTools.map(r => (
              <div key={r.slug} className="showcase-card active-card glass-card" style={{ padding: '1.5rem', borderRadius: '16px' }}>
                <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{r.icon}</div>
                <h4 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--text-color)' }}>{r.name}</h4>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.55 }}>
                  {r.description.length > 90 ? r.description.slice(0, 87) + '...' : r.description}
                </p>
                <a href={`/tools/${r.slug}/`} className="secondary-btn" style={{ fontSize: '0.84rem', padding: '0.45rem 0.95rem', textDecoration: 'none', display: 'inline-block', borderRadius: '8px' }}>
                  Open {r.name.split(' ')[0]} ⚡
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Structured JSON-LD Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />
    </div>
  );
}
