import BrandLogo from '../components/BrandLogo';
import { NativeAdSlot } from '../components/AdUnits';

export const metadata = {
  title: "Disclaimer & Cookie Audit",
  description: "Transparency disclosures regarding calculation accuracy, client-side cryptographic safety, advertising partners, and cookie management on Utilify.",
  keywords: [
    'utilify disclaimer',
    'cookie audit',
    'adsense disclosures',
    'terms'
  ],
  alternates: {
    canonical: "https://utilify.co.in/disclaimer/",
    languages: {
      'en-US': "https://utilify.co.in/disclaimer/",
      'en': "https://utilify.co.in/disclaimer/",
      'x-default': "https://utilify.co.in/disclaimer/"
    }
  }
};

export default function DisclaimerPage() {
  return (
    <div className="view-container" style={{ padding: '1rem 0 4.5rem 0' }}>
      {/* Hero Header */}
      <section className="about-hero glass-panel" style={{ textAlign: 'center', padding: '4rem 1.75rem', borderRadius: '20px', marginBottom: '3rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <span className="glass-pill" style={{ color: '#f59e0b', borderColor: 'rgba(245, 158, 11, 0.3)', padding: '0.4rem 1rem' }}>
            <BrandLogo size={16} showText={false} />
            <span>TRANSPARENCY &amp; COMPLIANCE</span>
          </span>
        </div>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.1rem, 4.2vw, 3rem)', fontWeight: 800, color: 'var(--text-color)', marginBottom: '0.85rem', letterSpacing: '-0.025em' }}>
          Platform Disclaimer &amp; Cookie Audit
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', maxWidth: '750px', margin: '0 auto', lineHeight: 1.65 }}>
          Transparency disclosures regarding calculation precision, client-side cryptographic safety, Google AdSense, and comprehensive cookie audits.
        </p>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '1.25rem' }}>
          Last Updated: November 2026 • Verified for AdSense Compliance
        </div>
      </section>

      <NativeAdSlot />

      {/* Main Content Article */}
      <article className="glass-panel" style={{ padding: '3rem 2.25rem', borderRadius: '20px' }}>
        <div className="blog-content" style={{ lineHeight: 1.75, color: 'var(--text-color)' }}>
          {/* Section 1 */}
          <div className="glass-card" style={{ padding: '1.75rem', borderRadius: '16px', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 0.75rem 0', color: 'var(--text-color)', letterSpacing: '-0.02em' }}>
              1. Informational &amp; Technical Utility Disclaimer
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', margin: 0 }}>
              The computational formulas, converters, and algorithms hosted on <strong>Utilify</strong> (<a href="https://utilify.co.in/" style={{ color: 'var(--primary-color)' }}>https://utilify.co.in/</a>) are provided for general educational, productivity, and developer utility purposes only. While our engineering team rigorously tests each tool for algorithmic accuracy across major browsers, we make no express guarantees regarding absolute perfection or fitness for specific legal filings.
            </p>
          </div>

          {/* Section 2 */}
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            2. Financial, Tax &amp; Academic Calculators Disclaimer
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
            Financial utilities on Utilify—including the <strong>GST Tax Calculator</strong>, <strong>EMI Loan Calculator</strong>, <strong>Simple Loan Calculator</strong>, and <strong>CGPA Calculator</strong>—produce mathematical estimates based on user-supplied variables.
          </p>
          <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '12px', borderLeft: '4px solid #f59e0b', marginBottom: '2.5rem' }}>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-color)', fontWeight: 600 }}>
              Notice: Not Certified Financial Advice — These calculators are intended as planning aids. They do not substitute for certified chartered accountancy, formal banking loan appraisals, or institutional academic transcripts.
            </p>
          </div>

          {/* Section 3 */}
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            3. Cryptographic Safety &amp; Zero-Knowledge Keys
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
            Utilify offers client-side cryptographic functions including AES-GCM file encryption, SHA-256 / SHA-512 cryptographic hashing, and secure password generation powered by the browser&apos;s native W3C Web Cryptography API.
          </p>
          <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '12px', borderLeft: '4px solid #ef4444', marginBottom: '2.5rem' }}>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-color)', fontWeight: 600 }}>
              Important: Irreversible Encryption Notice — Because Utilify retains zero server logs or secret keys, <strong>we cannot recover lost passwords or decrypt lost files under any circumstances</strong>. Always store your decryption keys securely.
            </p>
          </div>

          {/* Section 4 */}
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            4. Google AdSense Advertising Transparency
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>
            Utilify is funded through non-intrusive advertisements served by <strong>Google AdSense</strong>. Google uses cookies to display ads relevant to previous web visits. Utilify strictly adheres to Google Publisher Policies, AdSense Terms, and Search Essentials guidelines.
          </p>

          {/* Section 5: Cookie Breakdown Table */}
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            5. Comprehensive Cookie &amp; Storage Audit
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
            Below is a complete, transparent audit of all cookies and browser storage keys utilized across Utilify:
          </p>
          <div style={{ overflowX: 'auto', marginBottom: '2.5rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border-color)', background: 'rgba(99, 102, 241, 0.08)' }}>
                  <th style={{ padding: '0.85rem 0.75rem', fontWeight: 700, color: 'var(--text-color)' }}>Storage Key / Cookie</th>
                  <th style={{ padding: '0.85rem 0.75rem', fontWeight: 700, color: 'var(--text-color)' }}>Provider</th>
                  <th style={{ padding: '0.85rem 0.75rem', fontWeight: 700, color: 'var(--text-color)' }}>Purpose</th>
                  <th style={{ padding: '0.85rem 0.75rem', fontWeight: 700, color: 'var(--text-color)' }}>Retention</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '0.75rem', fontWeight: 600 }}><code>theme</code></td>
                  <td style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Utilify (localStorage)</td>
                  <td style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Stores Dark / Light UI theme selection</td>
                  <td style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Persistent</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '0.75rem', fontWeight: 600 }}><code>utilify_cookie_consent</code></td>
                  <td style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Utilify (localStorage)</td>
                  <td style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Tracks user acknowledgment of cookie consent</td>
                  <td style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Persistent</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '0.75rem', fontWeight: 600 }}><code>_gads, __gpi</code></td>
                  <td style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Google AdSense</td>
                  <td style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Serves non-intrusive contextual / personalized ads</td>
                  <td style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>13 Months</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.75rem', fontWeight: 600 }}><code>IDE</code> (doubleclick.net)</td>
                  <td style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Google DoubleClick</td>
                  <td style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Prevents ad fatigue and measures click performance</td>
                  <td style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>1 Year</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Contact */}
          <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '14px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.5rem 0', color: 'var(--text-color)' }}>
              Need Clarification?
            </h3>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-muted)' }}>
              If you have any questions or require an algorithmic audit for your organization, reach out to <a href="mailto:support@utilify.co.in" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>support@utilify.co.in</a>.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
