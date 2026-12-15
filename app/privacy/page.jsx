import BrandLogo from '../components/BrandLogo';
import { NativeAdSlot } from '../components/AdUnits';

export const metadata = {
  title: "Privacy Policy - Data Guarantee",
  description: "Read Utilify's privacy policy. All document parsing, text formatting, and file conversions occur exclusively in your local device RAM with zero uploads.",
  keywords: [
    'privacy policy',
    'client side privacy',
    'zero upload tools',
    'data security'
  ],
  alternates: {
    canonical: "https://utilify.co.in/privacy/",
    languages: {
      'en-US': "https://utilify.co.in/privacy/",
      'en': "https://utilify.co.in/privacy/",
      'x-default': "https://utilify.co.in/privacy/"
    }
  }
};

export default function PrivacyPage() {
  return (
    <div className="view-container" style={{ padding: '1rem 0 4.5rem 0' }}>
      {/* Hero Header */}
      <section className="about-hero glass-panel" style={{ textAlign: 'center', padding: '4rem 1.75rem', borderRadius: '20px', marginBottom: '3rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <span className="glass-pill" style={{ color: '#10b981', borderColor: 'rgba(16, 185, 129, 0.3)', padding: '0.4rem 1rem' }}>
            <BrandLogo size={16} showText={false} />
            <span>ZERO-KNOWLEDGE ARCHITECTURE</span>
          </span>
        </div>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.1rem, 4.2vw, 3rem)', fontWeight: 800, color: 'var(--text-color)', marginBottom: '0.85rem', letterSpacing: '-0.025em' }}>
          Privacy Policy &amp; Data Protection
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', maxWidth: '750px', margin: '0 auto', lineHeight: 1.65 }}>
          Comprehensive legal privacy statement, 100% client-side memory execution guarantees, Google AdSense disclosures, and GDPR/CCPA regulatory compliance.
        </p>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '1.25rem' }}>
          Last Updated: November 2026 • Effective Date: January 1, 2026
        </div>
      </section>

      <NativeAdSlot />

      {/* Main Legal Content */}
      <article className="glass-panel" style={{ padding: '3rem 2.25rem', borderRadius: '20px' }}>
        <div className="blog-content" style={{ lineHeight: 1.75, color: 'var(--text-color)' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', marginBottom: '1.75rem' }}>
            Welcome to <strong>Utilify</strong> (accessible at <a href="https://utilify.co.in/" style={{ color: 'var(--primary-color)' }}>https://utilify.co.in/</a>, also referred to as &ldquo;Utilify AI&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the Platform&rdquo;). Protecting the privacy, integrity, and confidentiality of our visitors is our paramount commitment. This comprehensive Privacy Policy documents the types of information processed by Utilify, our strict zero-cloud-storage architecture, and our disclosures regarding third-party advertising partners including Google AdSense.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', marginBottom: '2.5rem' }}>
            If you have questions or require further details regarding our data protection standards, contact our engineering and legal team via email at <a href="mailto:support@utilify.co.in" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>support@utilify.co.in</a>.
          </p>

          {/* Section 1 */}
          <div className="glass-card" style={{ padding: '1.75rem', borderRadius: '16px', borderLeft: '4px solid #10b981', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 0.75rem 0', color: 'var(--text-color)', letterSpacing: '-0.02em' }}>
              1. Groundbreaking Client-Side Sandboxing (Zero Server Uploads)
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', margin: '0 0 1rem 0' }}>
              Unlike conventional web utility platforms that upload your files, confidential documents, and sensitive payloads to remote cloud servers (such as AWS, Google Cloud, or Microsoft Azure), <strong>Utilify executes all utilities 100% locally inside your web browser&apos;s memory (RAM)</strong> using WebAssembly, HTML5 Canvas, and the W3C Web Cryptography API.
            </p>
            <ul style={{ paddingLeft: '1.25rem', margin: 0, color: 'var(--text-muted)', fontSize: '0.93rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <li><strong>Zero Document Transmission:</strong> PDF documents, digital signatures, images, photos, and source text loaded into any of our 70+ utilities are parsed and processed locally on your physical device. They are NEVER uploaded to any remote server or cloud database.</li>
              <li><strong>Automatic In-Memory Garbage Collection:</strong> As soon as you refresh or close your browser tab, all temporary in-memory buffers holding your file data are instantly and irreversibly cleared by your browser&apos;s native garbage collector.</li>
              <li><strong>Full Offline Capability:</strong> Once loaded, you can disconnect your device from the internet (airplane mode) and continue signing PDFs, compressing images, or formatting JSON with 100% operational fidelity.</li>
            </ul>
          </div>

          {/* Section 2 */}
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            2. Google AdSense &amp; Third-Party Advertising Partners
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
            To keep our suite of 70+ developer and creator utilities completely free forever without paywalls, subscriptions, or feature locks, Utilify partners with third-party advertising vendors, predominantly <strong>Google AdSense</strong> (Publisher ID: <code>ca-pub-7303951708201651</code>).
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
            Third-party vendors, including Google, use cookies, web beacons, and JavaScript tags to serve ads based on a user&apos;s prior visits to Utilify or other websites across the web. These technologies allow ad networks to automatically receive your IP address, measure the effectiveness of their advertising campaigns, and deliver non-intrusive contextual or personalized advertising.
          </p>
          <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '12px', marginBottom: '2rem' }}>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-color)', fontWeight: 600 }}>
              Pure Isolation Guarantee: Utilify has zero access to or control over third-party cookies. Furthermore, our client-side tools NEVER transmit document content, uploaded photos, or text inputs to Google AdSense or any external ad partner.
            </p>
          </div>

          {/* Section 3 */}
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            3. The Google DoubleClick DART Cookie &amp; Opt-Out
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
            Google is one of our third-party advertising partners. Google uses cookies, specifically the <strong>DoubleClick DART cookie</strong>, to serve ads to our site visitors based on their visit to <a href="https://utilify.co.in/">https://utilify.co.in/</a> and other sites on the internet.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
            Visitors may opt out of the use of the DART cookie and personalized advertising by visiting the Google Ad and Content Network Privacy Policy:
          </p>
          <ul style={{ paddingLeft: '1.25rem', marginBottom: '2rem', color: 'var(--text-muted)', fontSize: '0.93rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-color)' }}>Google Ads Privacy Policy</a></li>
            <li><a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-color)' }}>Google Ads Personalization Settings</a></li>
            <li><a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-color)' }}>Digital Advertising Alliance (DAA) Consumer Choice Tool</a></li>
            <li><a href="https://optout.networkadvertising.org/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-color)' }}>Network Advertising Initiative (NAI) Opt-Out Page</a></li>
          </ul>

          {/* Section 4 */}
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            4. Minimal LocalStorage Usage &amp; Cookie Audit
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
            Utilify uses minimal browser storage mechanisms solely to deliver core user preferences:
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
            <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '12px' }}>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-color)', marginBottom: '0.35rem' }}><code>theme</code> (localStorage)</div>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>Stores your preference for Dark or Light visual mode across browser sessions.</p>
            </div>
            <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '12px' }}>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-color)', marginBottom: '0.35rem' }}><code>utilify_cookie_consent</code> (localStorage)</div>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>Remembers that you have reviewed the cookie banner so you aren&apos;t prompted repeatedly.</p>
            </div>
          </div>

          {/* Section 5 */}
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            5. Server Log Files &amp; Edge Network Infrastructure
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>
            Utilify follows industry-standard server logging procedures provided by our edge CDN hosting provider (Cloudflare). Information collected by CDN log files includes IP addresses, browser types, Internet Service Providers (ISP), date/time stamps, referring/exit pages, and routing telemetry. This data is strictly aggregated and never linked to personally identifiable information. It is utilized exclusively for DDoS mitigation, edge caching routing, and uptime monitoring.
          </p>

          {/* Section 6 */}
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            6. GDPR Data Protection Rights (European Users)
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
            Under the European Union General Data Protection Regulation (GDPR), every user is entitled to specific fundamental data rights. Because Utilify operates on a zero-knowledge, client-side basis, we do not store your files or personally identifying data. Nevertheless, we uphold all GDPR entitlements:
          </p>
          <ul style={{ paddingLeft: '1.25rem', marginBottom: '2rem', color: 'var(--text-muted)', fontSize: '0.93rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            <li><strong>The right to access:</strong> You have the right to request copies of your personal data.</li>
            <li><strong>The right to rectification:</strong> You have the right to request that we correct any inaccurate information.</li>
            <li><strong>The right to erasure:</strong> You have the right to request that we erase your data under certain conditions.</li>
            <li><strong>The right to restrict processing:</strong> You have the right to request restriction of your data processing.</li>
            <li><strong>The right to data portability:</strong> You have the right to request transfer of your data to another organization.</li>
          </ul>

          {/* Section 7 */}
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            7. CCPA Rights (California Consumer Privacy Act)
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
            Under the California Consumer Privacy Act (CCPA), California consumers have the right to request disclosures regarding collected data categories, request data deletion, and opt out of data sales.
          </p>
          <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '12px', marginBottom: '2rem' }}>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-color)', fontWeight: 600 }}>
              Zero Commercial Sale Policy: Utilify does NOT sell personal data, browsing telemetry, or user files under any circumstances.
            </p>
          </div>

          {/* Section 8 & 9 */}
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            8. Children&apos;s Online Privacy Protection (COPPA)
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>
            Utilify does not knowingly collect any personally identifiable information from children under the age of 13. If you believe your child has submitted personal information on our platform, please contact us immediately at <a href="mailto:support@utilify.co.in" style={{ color: 'var(--primary-color)' }}>support@utilify.co.in</a> and we will promptly remove such records.
          </p>

          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            9. Consent &amp; Inquiries
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: 0 }}>
            By using our website, you hereby consent to our Privacy Policy and agree to its terms. If you have questions regarding this policy, reach out anytime at <a href="mailto:support@utilify.co.in" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>support@utilify.co.in</a>.
          </p>
        </div>
      </article>
    </div>
  );
}
