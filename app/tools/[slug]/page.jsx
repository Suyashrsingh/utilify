import { notFound } from 'next/navigation';
import { tools, allSlugs, getToolConfig } from '../../../lib/tools-metadata';
import { toolPanels } from '../../../lib/tools-panels';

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
      }
    ]
  };

  return (
    <div className="tool-landing-page" style={{ padding: '1rem 0 3rem 0' }}>
      {/* Semantic Breadcrumbs */}
      <nav aria-label="Breadcrumbs" className="breadcrumbs-nav" style={{ marginBottom: '1.25rem' }}>
        <ol style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', listStyle: 'none', padding: 0, margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
          <li><a href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Home</a></li>
          <li aria-hidden="true">/</li>
          <li><a href="/#tools" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Tools</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>{config.name}</li>
        </ol>
      </nav>

      {/* Trust & Privacy Badges Bar */}
      <div className="tool-trust-bar" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.5rem' }}>
        <span className="badge" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
          🔒 100% In-Browser RAM
        </span>
        <span className="badge" style={{ background: 'rgba(14, 165, 233, 0.15)', color: '#0ea5e9', border: '1px solid rgba(14, 165, 233, 0.3)' }}>
          ⚡ Zero Cloud Uploads
        </span>
        <span className="badge" style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#6366f1', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
          ✨ Free &amp; Unlimited
        </span>
        <span className="badge" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b', border: '1px solid rgba(245, 158, 11, 0.3)' }}>
          🛡️ No Registration Required
        </span>
      </div>

      {/* Isolated Tool Workspace Panel */}
      <div
        className="isolated-workspace-container"
        dangerouslySetInnerHTML={{ __html: rawPanel }}
      />

      {/* Related Converters & Utilities */}
      {relatedTools.length > 0 && (
        <section className="related-tools-section" style={{ marginTop: '3rem', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>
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
