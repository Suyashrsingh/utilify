export const metadata = {
  title: "Contact Us - Utilify Support & Developer Inquiries",
  description: "Get in touch with the Utilify team for feedback, bug reports, feature requests, or partnership inquiries. We typically respond within 24-48 hours.",
  alternates: {
    canonical: "https://utilify.co.in/contact/"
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
    <div className="view-container" style={{ padding: '2rem 0 4rem 0' }}>
      {/* Header */}
      <section className="about-hero" style={{ textAlign: 'center', padding: '3.5rem 1.5rem', background: 'var(--bg-hover)', borderRadius: '12px', marginBottom: '2.5rem', border: '1px solid var(--border-color)' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.4rem', fontWeight: 800, color: 'var(--text-color)', marginBottom: '0.75rem' }}>
          Contact Utilify Support &amp; Engineering
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', maxWidth: '680px', margin: '0 auto', lineHeight: 1.6 }}>
          Have a question about our zero-upload privacy architecture, found a bug, or want to suggest a new tool? We are here to help.
        </p>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
          Direct Channel: <a href="mailto:support@utilify.co.in" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>support@utilify.co.in</a> • SLA: 24–48 Business Hours
        </div>
      </section>

      {/* Main Split Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        {/* Left Column: Contact & Team Information */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="card" style={{ padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>📧</div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: '0 0 0.35rem 0', color: 'var(--text-color)' }}>
              Direct Email Support
            </h3>
            <p style={{ margin: '0 0 0.75rem 0', fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
              For general inquiries, enterprise licensing questions, or partnership opportunities:
            </p>
            <a href="mailto:support@utilify.co.in" style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--primary-color)', textDecoration: 'none' }}>
              support@utilify.co.in ↗
            </a>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Typical response time: Under 24 hours (Monday to Friday)
            </div>
          </div>

          <div className="card" style={{ padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>🔒</div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: '0 0 0.35rem 0', color: 'var(--text-color)' }}>
              Security &amp; Vulnerability Disclosures
            </h3>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              We take browser sandboxing and client privacy with utmost seriousness. If you believe you have identified an algorithmic bug or security concern, please email our lead systems architect directly at <a href="mailto:security@utilify.co.in" style={{ color: 'var(--primary-color)' }}>security@utilify.co.in</a> with technical reproduction steps.
            </p>
          </div>

          <div className="card" style={{ padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>🏢</div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: '0 0 0.35rem 0', color: 'var(--text-color)' }}>
              Development &amp; Core Maintainers
            </h3>
            <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              <strong>Rushikesh Wagh</strong> — Founder &amp; Lead Systems Architect<br />
              <strong>Suyash Singh</strong> — Co-Designer &amp; UI/UX Director
            </p>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              📍 Maharashtra, India • Serving a global community of developers &amp; creators
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Contact Form */}
        <div className="card" style={{ padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 700, margin: '0 0 0.5rem 0', color: 'var(--text-color)' }}>
            Send Us a Message
          </h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: '0 0 1.5rem 0', lineHeight: 1.5 }}>
            Fill out the form below and our team will get back to you directly via email.
          </p>

          <form action="mailto:support@utilify.co.in" method="GET" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
            <div>
              <label htmlFor="contact-name" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-color)', marginBottom: '0.35rem' }}>
                Your Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                placeholder="e.g. Alex Johnson"
                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-hover)', color: 'var(--text-color)', fontSize: '0.9rem' }}
              />
            </div>

            <div>
              <label htmlFor="contact-email" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-color)', marginBottom: '0.35rem' }}>
                Email Address *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                placeholder="alex@example.com"
                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-hover)', color: 'var(--text-color)', fontSize: '0.9rem' }}
              />
            </div>

            <div>
              <label htmlFor="contact-subject" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-color)', marginBottom: '0.35rem' }}>
                Subject / Inquiry Category *
              </label>
              <select
                id="contact-subject"
                name="subject"
                required
                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-hover)', color: 'var(--text-color)', fontSize: '0.9rem' }}
              >
                <option value="General Question">General Question</option>
                <option value="Feature Suggestion">Feature Suggestion / Tool Request</option>
                <option value="Bug Report">Bug Report</option>
                <option value="Advertising & Partnership">Advertising &amp; Partnership (Google AdSense)</option>
                <option value="Security Disclosure">Security &amp; Privacy Disclosure</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-color)', marginBottom: '0.35rem' }}>
                Message *
              </label>
              <textarea
                id="contact-message"
                name="body"
                required
                rows={4}
                placeholder="Describe your inquiry, bug, or feature request in detail..."
                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-hover)', color: 'var(--text-color)', fontSize: '0.9rem', resize: 'vertical' }}
              />
            </div>

            <button
              type="submit"
              className="primary-btn"
              style={{ marginTop: '0.5rem', padding: '0.85rem 1.5rem', fontSize: '0.95rem', fontWeight: 600, cursor: 'pointer', borderRadius: '8px' }}
            >
              Send Message ✉️
            </button>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              We strictly respect your privacy. We never share your email with third parties.
            </div>
          </form>
        </div>
      </div>

      {/* Support FAQs */}
      <section className="card" style={{ padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0 0 1rem 0', color: 'var(--text-color)' }}>
          Frequently Asked Support Questions
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          <div>
            <h4 style={{ fontSize: '0.98rem', fontWeight: 600, margin: '0 0 0.35rem 0', color: 'var(--text-color)' }}>
              How fast do you respond to messages?
            </h4>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
              Our engineering team responds to all legitimate inquiries within 24–48 business hours. For urgent security or privacy disclosures, we prioritize review within 12 hours.
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: '0.98rem', fontWeight: 600, margin: '0 0 0.35rem 0', color: 'var(--text-color)' }}>
              Can I request a custom client-side utility?
            </h4>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
              Yes! We actively build and expand tools based on user demand. Send us your requirements and use case, and our architects will evaluate adding it to the public suite.
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: '0.98rem', fontWeight: 600, margin: '0 0 0.35rem 0', color: 'var(--text-color)' }}>
              How is Utilify funded if it is 100% free?
            </h4>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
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
