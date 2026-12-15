import BrandLogo from '../components/BrandLogo';
import { NativeAdSlot } from '../components/AdUnits';

export const metadata = {
  title: "Contact Us - Support & Inquiries",
  description: "Get in touch with the Utilify team for feedback, bug reports, feature requests, or partnership inquiries. We typically respond within 24-48 hours.",
  keywords: [
    'contact utilify',
    'support',
    'developer feedback',
    'bug reports'
  ],
  alternates: {
    canonical: "https://utilify.co.in/contact/",
    languages: {
      'en-US': "https://utilify.co.in/contact/",
      'en': "https://utilify.co.in/contact/",
      'x-default': "https://utilify.co.in/contact/"
    }
  }
};

export default function ContactPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Utilify Support & Engineering',
    url: 'https://utilify.co.in/contact/',
    description: 'Get in touch with the Utilify engineering and design team for support, feature requests, or business inquiries.',
    mainEntity: {
      '@type': 'Organization',
      name: 'Utilify',
      url: 'https://utilify.co.in/',
      email: 'support@utilify.co.in',
      founders: [
        {
          '@type': 'Person',
          name: 'Rushikesh Wagh',
          jobTitle: 'Lead Systems Architect & Software Engineer'
        },
        {
          '@type': 'Person',
          name: 'Suyash Singh',
          jobTitle: 'Co-Designer & UI/UX Director'
        }
      ]
    }
  };

  return (
    <div className="view-container" style={{ padding: '1rem 0 4.5rem 0' }}>
      {/* Header */}
      <section className="about-hero glass-panel" style={{ textAlign: 'center', padding: '4rem 1.75rem', borderRadius: '20px', marginBottom: '3rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <span className="glass-pill" style={{ color: 'var(--indigo)', borderColor: 'rgba(99, 102, 241, 0.3)', padding: '0.4rem 1rem' }}>
            <BrandLogo size={16} showText={false} />
            <span>DIRECT SUPPORT CHANNELS</span>
          </span>
        </div>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: 'var(--text-color)', marginBottom: '0.85rem', letterSpacing: '-0.025em' }}>
          Contact Utilify Support &amp; Engineering
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto', lineHeight: 1.65 }}>
          Have a question regarding our client-side zero-storage architecture, want to report a bug, or suggest a new tool? Our core engineering team is here to assist.
        </p>
        <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '1.25rem' }}>
          Official Channel: <a href="mailto:support@utilify.co.in" style={{ color: 'var(--primary-color)', fontWeight: 600, textDecoration: 'none' }}>support@utilify.co.in</a> • SLA: 24–48 Business Hours
        </div>
      </section>

      <NativeAdSlot eager={true} />

      {/* Main Split Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', marginBottom: '3.5rem' }}>
        {/* Left Column: Contact & Team Information */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="glass-card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(79, 70, 229, 0.08)', color: 'var(--indigo)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
            </div>
            <h3 style={{ fontSize: '1.18rem', fontWeight: 700, margin: '0 0 0.35rem 0', color: 'var(--text-color)' }}>
              Direct Email Support
            </h3>
            <p style={{ margin: '0 0 0.85rem 0', fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              For general inquiries, enterprise licensing questions, or partnership opportunities:
            </p>
            <a href="mailto:support@utilify.co.in" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--primary-color)', textDecoration: 'none' }}>
              support@utilify.co.in ↗
            </a>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Typical response time: Under 24 hours (Monday to Friday)
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(79, 70, 229, 0.08)', color: 'var(--indigo)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            </div>
            <h3 style={{ fontSize: '1.18rem', fontWeight: 700, margin: '0 0 0.35rem 0', color: 'var(--text-color)' }}>
              Security &amp; Vulnerability Disclosures
            </h3>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
              We take browser sandboxing and client privacy with utmost seriousness. If you believe you have identified an algorithmic bug or security concern, please email our lead systems architect directly at <a href="mailto:security@utilify.co.in" style={{ color: 'var(--primary-color)', textDecoration: 'none', fontWeight: 600 }}>security@utilify.co.in</a> with technical reproduction steps.
            </p>
          </div>

          <div className="glass-card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(79, 70, 229, 0.08)', color: 'var(--indigo)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            </div>
            <h3 style={{ fontSize: '1.18rem', fontWeight: 700, margin: '0 0 0.35rem 0', color: 'var(--text-color)' }}>
              Development &amp; Core Maintainers
            </h3>
            <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
              <strong>Rushikesh Wagh</strong> — Founder &amp; Lead Systems Architect<br />
              <strong>Suyash Singh</strong> — Co-Designer &amp; UI/UX Director
            </p>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Maharashtra, India • Serving a global community of developers &amp; creators
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Contact Form */}
        <div className="glass-panel" style={{ padding: '2.25rem', borderRadius: '18px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 0.45rem 0', color: 'var(--text-color)', letterSpacing: '-0.02em' }}>
            Send Us a Message
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: '0 0 1.75rem 0', lineHeight: 1.55 }}>
            Fill out the form below and our team will get back to you directly via email.
          </p>

          <form action="mailto:support@utilify.co.in" method="GET" style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', flex: 1 }}>
            <div>
              <label htmlFor="contact-name" style={{ display: 'block', fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-color)', marginBottom: '0.4rem' }}>
                Your Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                placeholder="e.g. Alex Johnson"
                style={{ width: '100%', padding: '0.85rem 1.15rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.12)', background: 'rgba(255, 255, 255, 0.04)', color: 'var(--text-color)', fontSize: '0.95rem', outline: 'none' }}
              />
            </div>

            <div>
              <label htmlFor="contact-email" style={{ display: 'block', fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-color)', marginBottom: '0.4rem' }}>
                Email Address *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                placeholder="alex@example.com"
                style={{ width: '100%', padding: '0.85rem 1.15rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.12)', background: 'rgba(255, 255, 255, 0.04)', color: 'var(--text-color)', fontSize: '0.95rem', outline: 'none' }}
              />
            </div>

            <div>
              <label htmlFor="contact-subject" style={{ display: 'block', fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-color)', marginBottom: '0.4rem' }}>
                Subject / Inquiry Category *
              </label>
              <select
                id="contact-subject"
                name="subject"
                required
                style={{ width: '100%', padding: '0.85rem 1.15rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.12)', background: 'var(--bg-dark)', color: 'var(--text-color)', fontSize: '0.95rem', outline: 'none' }}
              >
                <option value="General Question">General Question</option>
                <option value="Feature Suggestion">Feature Suggestion / Tool Request</option>
                <option value="Bug Report">Bug Report</option>
                <option value="Advertising & Partnership">Advertising &amp; Partnership (Google AdSense)</option>
                <option value="Security Disclosure">Security &amp; Privacy Disclosure</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" style={{ display: 'block', fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-color)', marginBottom: '0.4rem' }}>
                Message *
              </label>
              <textarea
                id="contact-message"
                name="body"
                required
                rows={4}
                placeholder="Describe your inquiry, bug, or feature request in detail..."
                style={{ width: '100%', padding: '0.85rem 1.15rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.12)', background: 'rgba(255, 255, 255, 0.04)', color: 'var(--text-color)', fontSize: '0.95rem', resize: 'vertical', outline: 'none' }}
              />
            </div>

            <button
              type="submit"
              className="primary-btn"
              style={{ marginTop: '0.5rem', padding: '0.9rem 1.75rem', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', borderRadius: '10px' }}
            >
              Send Message
            </button>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              We strictly respect your privacy. We never share your email with third parties.
            </div>
          </form>
        </div>
      </div>

      {/* Support FAQs */}
      <section className="glass-panel" style={{ padding: '2.5rem', borderRadius: '18px' }}>
        <h3 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 1.25rem 0', color: 'var(--text-color)', letterSpacing: '-0.02em' }}>
          Frequently Asked Support Questions
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.75rem' }}>
          <div>
            <h4 style={{ fontSize: '1.02rem', fontWeight: 700, margin: '0 0 0.4rem 0', color: 'var(--text-color)' }}>
              How fast do you respond to messages?
            </h4>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Our engineering team responds to all legitimate inquiries within 24–48 business hours. For urgent security or privacy disclosures, we prioritize review within 12 hours.
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: '1.02rem', fontWeight: 700, margin: '0 0 0.4rem 0', color: 'var(--text-color)' }}>
              Can I request a custom client-side utility?
            </h4>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Yes! We actively build and expand tools based on user demand. Send us your requirements and use case, and our architects will evaluate adding it to the public suite.
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: '1.02rem', fontWeight: 700, margin: '0 0 0.4rem 0', color: 'var(--text-color)' }}>
              How is Utilify funded if it is 100% free?
            </h4>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Utilify is supported through non-intrusive banner advertisements served via certified partners such as Google AdSense. We do not sell user data, offer premium tiers, or gate features behind paywalls.
            </p>
          </div>
        </div>
      </section>

      {/* Structured Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
