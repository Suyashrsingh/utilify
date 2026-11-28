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
        alternateName: ['Utilify', config.name],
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
            <span>{config.icon}</span>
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
            <span>100% In-Browser RAM</span>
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

      {/* Elevated Clean Tool Workspace Container */}
      <div
        className="tool-workspace-glass"
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: '14px',
          padding: '1.75rem 1.25rem',
          marginBottom: '3rem'
        }}
      >
        <div
          className="isolated-workspace-container"
          dangerouslySetInnerHTML={{ __html: rawPanel }}
        />
      </div>

      {/* Step-by-Step How-To Guide */}
      {config.howTo && config.howTo.steps && (
        <section
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: '14px',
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
                  padding: '1.25rem',
                  borderRadius: '10px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '26px',
                      height: '26px',
                      borderRadius: '6px',
                      background: 'var(--indigo)',
                      color: '#ffffff',
                      fontSize: '0.78rem',
                      fontWeight: 800
                    }}
                  >
                    {idx + 1}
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
                padding: '1.25rem',
                borderRadius: '10px'
              }}
            >
              <div style={{ fontSize: '1.65rem', marginBottom: '0.5rem' }}>{f.icon}</div>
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
                padding: '1.25rem',
                borderRadius: '10px'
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

      {/* Related Converters & Utilities */}
      {relatedTools.length > 0 && (
        <section style={{ marginTop: '3rem', borderTop: '1px solid var(--border-color)', paddingTop: '2.5rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--text-color)' }}>
            Related {config.categoryName} Utilities
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
            {relatedTools.map(r => (
              <div
                key={r.slug}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  padding: '1.15rem',
                  borderRadius: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>{r.icon}</div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 0.25rem 0', color: 'var(--text-color)' }}>{r.name}</h4>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', margin: '0 0 1rem 0', lineHeight: 1.5 }}>
                    {r.description.length > 90 ? r.description.slice(0, 87) + '...' : r.description}
                  </p>
                </div>
                <a
                  href={`/tools/${r.slug}/`}
                  className="secondary-btn"
                  style={{
                    fontSize: '0.84rem',
                    padding: '0.45rem 0.85rem',
                    textDecoration: 'none',
                    textAlign: 'center',
                    borderRadius: '6px'
                  }}
                >
                  Open Tool →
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
