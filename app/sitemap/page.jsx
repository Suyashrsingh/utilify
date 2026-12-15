import BrandLogo from '../components/BrandLogo';
import { NativeAdSlot } from '../components/AdUnits';
import { tools, categoryNames } from '../../lib/tools-metadata';

export const metadata = {
  title: "Visual Sitemap - All 80+ Tools Directory",
  description: "Browse our complete directory of 80+ client-side utilities across PDF, image conversion, developer tools, and text utilities.",
  keywords: [
    'visual sitemap',
    'all online tools',
    'pdf converter list',
    'utilify tools'
  ],
  alternates: {
    canonical: "https://utilify.co.in/sitemap/",
    languages: {
      'en-US': "https://utilify.co.in/sitemap/",
      'en': "https://utilify.co.in/sitemap/",
      'x-default': "https://utilify.co.in/sitemap/"
    }
  }
};

export default function SitemapPage() {
  // Group tools by category
  const categories = Object.keys(categoryNames);

  return (
    <div className="view-container" style={{ padding: '1rem 0 4.5rem 0' }}>
      {/* Hero Header */}
      <section className="about-hero glass-panel" style={{ textAlign: 'center', padding: '4rem 1.75rem', borderRadius: '20px', marginBottom: '3rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <span className="glass-pill" style={{ color: 'var(--indigo)', borderColor: 'rgba(99, 102, 241, 0.3)', padding: '0.4rem 1rem' }}>
            <BrandLogo size={16} showText={false} />
            <span>FULL DIRECTORY</span>
          </span>
        </div>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.1rem, 4.2vw, 3rem)', fontWeight: 800, color: 'var(--text-color)', marginBottom: '0.85rem', letterSpacing: '-0.025em' }}>
          HTML Sitemap &amp; Visual Index
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', maxWidth: '750px', margin: '0 auto', lineHeight: 1.65 }}>
          Direct crawlable links to all {tools.length}+ active browser-based utilities, technical specifications, and platform legal disclosures.
        </p>
      </section>

      <NativeAdSlot eager={true} />

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {/* Primary Pages Card */}
        <div className="glass-card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
            <span style={{ color: 'var(--indigo)', display: 'inline-flex' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"></path></svg>
            </span>
            <h2 style={{ fontSize: '1.18rem', fontWeight: 700, margin: 0, color: 'var(--text-color)' }}>
              Primary &amp; Legal Views
            </h2>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <li>
              <a href="/" style={{ color: 'var(--text-color)', textDecoration: 'none', fontSize: '0.92rem', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: 'var(--primary-color)' }}>→</span> Home / Master Directory
              </a>
            </li>
            <li>
              <a href="/about/" style={{ color: 'var(--text-color)', textDecoration: 'none', fontSize: '0.92rem', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: 'var(--primary-color)' }}>→</span> About Utilify &amp; Founders
              </a>
            </li>
            <li>
              <a href="/privacy/" style={{ color: 'var(--text-color)', textDecoration: 'none', fontSize: '0.92rem', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: 'var(--primary-color)' }}>→</span> Privacy Policy (Zero-Storage)
              </a>
            </li>
            <li>
              <a href="/terms/" style={{ color: 'var(--text-color)', textDecoration: 'none', fontSize: '0.92rem', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: 'var(--primary-color)' }}>→</span> Terms of Service
              </a>
            </li>
            <li>
              <a href="/disclaimer/" style={{ color: 'var(--text-color)', textDecoration: 'none', fontSize: '0.92rem', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: 'var(--primary-color)' }}>→</span> General Disclaimer &amp; Cookie Audit
              </a>
            </li>
            <li>
              <a href="/contact/" style={{ color: 'var(--text-color)', textDecoration: 'none', fontSize: '0.92rem', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: 'var(--primary-color)' }}>→</span> Contact Support &amp; Engineering
              </a>
            </li>
          </ul>
        </div>

        {/* Dynamic Category Cards */}
        {categories.map((catKey) => {
          const categoryTools = tools.filter((t) => t.category === catKey);
          if (categoryTools.length === 0) return null;

          return (
            <div key={catKey} className="glass-card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.65rem', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--indigo)', display: 'inline-flex' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
                  </span>
                  <h2 style={{ fontSize: '1.18rem', fontWeight: 700, margin: 0, color: 'var(--text-color)' }}>
                    {categoryNames[catKey]}
                  </h2>
                </div>
                <span className="glass-pill" style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', color: 'var(--text-muted)' }}>
                  {categoryTools.length} tools
                </span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {categoryTools.map((t) => (
                  <li key={t.slug}>
                    <a
                      href={`/tools/${t.slug}/`}
                      style={{
                        color: 'var(--text-color)',
                        textDecoration: 'none',
                        fontSize: '0.91rem',
                        fontWeight: 500,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        transition: 'color 0.15s ease'
                      }}
                    >
                      <span style={{ color: 'var(--primary-color)' }}>→</span>
                      <span>{t.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
