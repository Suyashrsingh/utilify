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
    <div className="tool-landing-page" style={{ padding: '1rem 0 3.5rem 0' }}>
      {/* Semantic Breadcrumbs Trail */}
      <nav aria-label="Breadcrumbs" className="breadcrumbs-nav" style={{ marginBottom: '1.25rem' }}>
        <ol style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', listStyle: 'none', padding: 0, margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
          <li><a href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Home</a></li>
          <li aria-hidden="true">/</li>
          <li><a href="/#tools" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Tools</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>{config.name}</li>
        </ol>
      </nav>

      {/* Primary Semantic H1 Header with High-Intent Target Keywords */}
      <div className="tool-page-header" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 700, color: 'var(--indigo)', marginBottom: '0.5rem', background: 'rgba(99, 102, 241, 0.1)', padding: '0.25rem 0.75rem', borderRadius: '9999px', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
          <span>{config.icon}</span>
          <span>{config.categoryName}</span>
        </div>
        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.75rem, 3.5vw, 2.4rem)',
          fontWeight: 800,
          color: 'var(--text-color)',
          letterSpacing: '-0.02em',
          lineHeight: 1.2,
          margin: '0 0 0.5rem 0'
        }}>
          {config.name}
        </h1>
        <p style={{
          fontSize: '1rem',
          color: 'var(--text-muted)',
          maxWidth: '780px',
          margin: 0,
          lineHeight: 1.6
        }}>
          {config.description}
        </p>
      </div>

      {/* Trust & Privacy Badges Bar */}
      <div className="tool-trust-bar" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.75rem' }}>
        <span className="badge" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '0.35rem 0.75rem', borderRadius: '6px', fontSize: '0.84rem', fontWeight: 600 }}>
          🔒 100% In-Browser RAM
        </span>
        <span className="badge" style={{ background: 'rgba(14, 165, 233, 0.15)', color: '#0ea5e9', border: '1px solid rgba(14, 165, 233, 0.3)', padding: '0.35rem 0.75rem', borderRadius: '6px', fontSize: '0.84rem', fontWeight: 600 }}>
          ⚡ Zero Cloud Uploads
        </span>
        <span className="badge" style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#6366f1', border: '1px solid rgba(99, 102, 241, 0.3)', padding: '0.35rem 0.75rem', borderRadius: '6px', fontSize: '0.84rem', fontWeight: 600 }}>
          ✨ Free &amp; Unlimited
        </span>
        <span className="badge" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b', border: '1px solid rgba(245, 158, 11, 0.3)', padding: '0.35rem 0.75rem', borderRadius: '6px', fontSize: '0.84rem', fontWeight: 600 }}>
          🛡️ No Registration Required
        </span>
      </div>

      {/* Isolated Tool Workspace Panel */}
      <div
        className="isolated-workspace-container"
        dangerouslySetInnerHTML={{ __html: rawPanel }}
      />

      {/* Visual Step-by-Step How-To Guide */}
      {config.howTo && config.howTo.steps && (
        <section className="tool-guide-section card" style={{ marginTop: '3.5rem', padding: '2rem', borderRadius: '14px', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '1.6rem' }}>📖</span>
            <h2 style={{ fontSize: '1.4rem', margin: 0, fontWeight: 700, color: 'var(--text-color)' }}>
              {config.howTo.name}
            </h2>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.75rem', lineHeight: 1.6 }}>
            {config.howTo.description}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {config.howTo.steps.map((step, idx) => (
              <div key={idx} style={{ padding: '1.25rem', background: 'var(--bg-hover)', borderRadius: '10px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '28px', height: '28px', borderRadius: '50%', background: 'var(--primary-color)', color: '#fff', fontSize: '0.85rem', fontWeight: 700 }}>
                    {idx + 1}
                  </span>
                  <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: 'var(--text-color)' }}>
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

      {/* Key Architectural & Enterprise Highlights */}
      <section className="tool-features-section" style={{ marginTop: '3.5rem' }}>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-color)' }}>
          Why Millions Trust Utilify for {config.categoryName}
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
          Built for privacy-conscious developers, businesses, creators, and legal professionals worldwide.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {features.map((f, idx) => (
            <div key={idx} className="card" style={{ padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{f.icon}</div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 600, margin: '0 0 0.4rem 0', color: 'var(--text-color)' }}>
                {f.title}
              </h4>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Architecture: Client-Side vs Cloud Upload Comparison */}
      <section className="tool-tech-section card" style={{ marginTop: '3.5rem', padding: '2rem', borderRadius: '14px', border: '1px solid var(--border-color)' }}>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-color)' }}>
          Client-Side Processing vs. Traditional Cloud Converters
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
          Most online utilities force you to transmit sensitive personal or corporate documents to remote servers. Here is how Utilify&apos;s local WebAssembly engine provides a superior, 100% private computing environment:
        </p>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border-color)', background: 'var(--bg-hover)' }}>
                <th style={{ padding: '0.85rem 1rem', color: 'var(--text-color)', fontWeight: 600 }}>Architecture Metric</th>
                <th style={{ padding: '0.85rem 1rem', color: 'var(--primary-color)', fontWeight: 700 }}>Utilify (In-Browser RAM)</th>
                <th style={{ padding: '0.85rem 1rem', color: 'var(--text-muted)', fontWeight: 600 }}>Traditional Cloud Converters</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '0.85rem 1rem', fontWeight: 600 }}>Document Transmission</td>
                <td style={{ padding: '0.85rem 1rem', color: '#10b981', fontWeight: 600 }}>🔒 0 bytes sent (100% Local Device)</td>
                <td style={{ padding: '0.85rem 1rem', color: 'var(--text-muted)' }}>Uploaded across public internet</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '0.85rem 1rem', fontWeight: 600 }}>Data Retention &amp; Storage</td>
                <td style={{ padding: '0.85rem 1rem', color: '#10b981', fontWeight: 600 }}>Instantly destroyed on tab close</td>
                <td style={{ padding: '0.85rem 1rem', color: 'var(--text-muted)' }}>Cached on cloud disks for 1-24 hours</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '0.85rem 1rem', fontWeight: 600 }}>Processing Latency</td>
                <td style={{ padding: '0.85rem 1rem', color: '#10b981', fontWeight: 600 }}>⚡ Zero queue time (Near-native speed)</td>
                <td style={{ padding: '0.85rem 1rem', color: 'var(--text-muted)' }}>Lagged by server load &amp; upload speed</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '0.85rem 1rem', fontWeight: 600 }}>Privacy &amp; Compliance</td>
                <td style={{ padding: '0.85rem 1rem', color: '#10b981', fontWeight: 600 }}>GDPR, HIPAA, and Zero-Knowledge compliant</td>
                <td style={{ padding: '0.85rem 1rem', color: 'var(--text-muted)' }}>Third-party cloud data exposure risk</td>
              </tr>
              <tr>
                <td style={{ padding: '0.85rem 1rem', fontWeight: 600 }}>Pricing &amp; Watermarks</td>
                <td style={{ padding: '0.85rem 1rem', color: '#10b981', fontWeight: 600 }}>✨ Free forever, zero watermarks</td>
                <td style={{ padding: '0.85rem 1rem', color: 'var(--text-muted)' }}>Daily paywalls, watermarks, trial limits</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Comprehensive Frequently Asked Questions (FAQ) */}
      <section className="tool-faq-section" style={{ marginTop: '3.5rem' }}>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-color)' }}>
          Frequently Asked Questions
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
          Common questions regarding privacy, legal compliance, and technical capabilities of {config.name}.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, idx) => (
            <div key={idx} className="card" style={{ padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 600, margin: '0 0 0.5rem 0', color: 'var(--text-color)' }}>
                ❓ {faq.question}
              </h4>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Converters & Utilities */}
      {relatedTools.length > 0 && (
        <section className="related-tools-section" style={{ marginTop: '3.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '2.5rem' }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-color)' }}>
            Related {config.categoryName} Utilities
          </h3>
          <div className="showcase-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
            {relatedTools.map(r => (
              <div key={r.slug} className="showcase-card active-card card" style={{ padding: '1.25rem' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>{r.icon}</div>
                <h4 style={{ fontSize: '1.05rem', marginBottom: '0.3rem' }}>{r.name}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                  {r.description.length > 90 ? r.description.slice(0, 87) + '...' : r.description}
                </p>
                <a href={`/tools/${r.slug}/`} className="secondary-btn" style={{ fontSize: '0.82rem', padding: '0.4rem 0.8rem', textDecoration: 'none', display: 'inline-block' }}>
                  Use {r.name} ⚡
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
