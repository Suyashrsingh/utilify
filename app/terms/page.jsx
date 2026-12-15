import BrandLogo from '../components/BrandLogo';
import { NativeAdSlot } from '../components/AdUnits';

export const metadata = {
  title: "Terms of Service - Platform Agreement",
  description: "Terms of Service governing your use of Utilify's 80+ client-side browser utilities and developer tools. Fast, private, and free.",
  keywords: [
    'terms of service',
    'platform agreement',
    'acceptable use',
    'utilify terms'
  ],
  alternates: {
    canonical: "https://utilify.co.in/terms/",
    languages: {
      'en-US': "https://utilify.co.in/terms/",
      'en': "https://utilify.co.in/terms/",
      'x-default': "https://utilify.co.in/terms/"
    }
  }
};

export default function TermsPage() {
  return (
    <div className="view-container" style={{ padding: '1rem 0 4.5rem 0' }}>
      {/* Hero Header */}
      <section className="about-hero glass-panel" style={{ textAlign: 'center', padding: '4rem 1.75rem', borderRadius: '20px', marginBottom: '3rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <span className="glass-pill" style={{ color: 'var(--indigo)', borderColor: 'rgba(99, 102, 241, 0.3)', padding: '0.4rem 1rem' }}>
            <BrandLogo size={16} showText={false} />
            <span>PLATFORM AGREEMENT</span>
          </span>
        </div>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.1rem, 4.2vw, 3rem)', fontWeight: 800, color: 'var(--text-color)', marginBottom: '0.85rem', letterSpacing: '-0.025em' }}>
          Terms of Service
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', maxWidth: '750px', margin: '0 auto', lineHeight: 1.65 }}>
          Legal terms, acceptable use policies, intellectual property rights, and platform guidelines governing your use of Utilify.
        </p>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '1.25rem' }}>
          Last Updated: November 2026 • Effective Date: January 1, 2026
        </div>
      </section>

      <NativeAdSlot />

      {/* Main Content Article */}
      <article className="glass-panel" style={{ padding: '3rem 2.25rem', borderRadius: '20px' }}>
        <div className="blog-content" style={{ lineHeight: 1.75, color: 'var(--text-color)' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', marginBottom: '1.75rem' }}>
            These Terms of Service (&ldquo;Terms&rdquo;) constitute a legally binding agreement between you (&ldquo;you&rdquo; or &ldquo;user&rdquo;) and <strong>Utilify</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;), governing your access to and use of the <a href="https://utilify.co.in/" style={{ color: 'var(--primary-color)' }}>https://utilify.co.in/</a> website and all affiliated browser-based utilities.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', marginBottom: '2.5rem' }}>
            By accessing or using Utilify, you confirm that you have read, understood, and agreed to be bound by all of these Terms. If you do not agree, you are expressly prohibited from using the platform and must discontinue use immediately.
          </p>

          {/* Section 1 */}
          <div className="glass-card" style={{ padding: '1.75rem', borderRadius: '16px', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 0.75rem 0', color: 'var(--text-color)', letterSpacing: '-0.02em' }}>
              1. Intellectual Property &amp; Platform Ownership
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', margin: '0 0 1rem 0' }}>
              Unless otherwise indicated, the Site, its proprietary client-side source code, algorithms, visual styles, brand emblems, and graphics are owned and operated by Lead Systems Architect <strong>Rushikesh Wagh</strong> and UI/UX Director <strong>Suyash Singh</strong>, protected under intellectual property and copyright laws.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', margin: 0 }}>
              You are granted a limited, revocable, non-exclusive license to access and use Utilify for personal and commercial file processing workflows.
            </p>
          </div>

          {/* Section 2 */}
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            2. Permitted Commercial &amp; Personal Use
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
            Utilify is designed to empower professionals, creators, and students with free, barrier-free tools. You are explicitly permitted to:
          </p>
          <ul style={{ paddingLeft: '1.25rem', marginBottom: '2rem', color: 'var(--text-muted)', fontSize: '0.93rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li>Utilize all 70+ utilities for personal, educational, corporate, or commercial business tasks.</li>
            <li>Incorporate generated signatures, converted PDFs, compressed images, formatted text, and cryptographic hashes into commercial products, legal contracts, and client projects without royalties or mandatory attribution.</li>
            <li>Run the application in offline environments for confidential corporate operations.</li>
          </ul>

          {/* Section 3 */}
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            3. Prohibited Activities
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
            You may not access or use Utilify for any unauthorized or harmful purpose. Prohibited activities include:
          </p>
          <ul style={{ paddingLeft: '1.25rem', marginBottom: '2rem', color: 'var(--text-muted)', fontSize: '0.93rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li>Executing automated bots, scraping scripts, or distributed stress tests that harm our edge CDN hosting.</li>
            <li>Attempting to bypass security safeguards, reverse-engineer proprietary algorithms, or manipulate ads.</li>
            <li>Using digital signature tools to forge fraudulent documents or commit identity theft.</li>
          </ul>

          {/* Section 4 */}
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            4. Google AdSense &amp; Third-Party Services
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>
            The platform displays advertisements served by Google AdSense to fund server infrastructure, domain registration, and ongoing maintenance. We do not endorse any third-party products advertised, and transactions with advertisers are solely between you and the respective vendor.
          </p>

          {/* Section 5 */}
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            5. Disclaimer of Warranties
          </h2>
          <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '14px', borderLeft: '4px solid #f59e0b', marginBottom: '2rem' }}>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
              UTILIFY AND ALL UTILITY TOOLS ARE PROVIDED ON AN &ldquo;AS-IS&rdquo; AND &ldquo;AS-AVAILABLE&rdquo; BASIS. TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT CALCULATIONS OR FILE CONVERSIONS ARE ERROR-FREE OR UNINTERRUPTED.
            </p>
          </div>

          {/* Section 6 */}
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            6. Limitation of Liability
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>
            IN NO EVENT SHALL UTILIFY, ITS FOUNDER RUSHIKESH WAGH, CO-DESIGNER SUYASH SINGH, OR AFFILIATES BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM THE USE OF OR INABILITY TO USE THE SITE, INCLUDING LOSS OF DATA, DECRYPTION ISSUES, OR BUSINESS INTERRUPTION.
          </p>

          {/* Section 7 */}
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            7. Governing Law &amp; Jurisdiction
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>
            These Terms shall be governed by and construed in accordance with the laws of India, applicable within the State of Maharashtra, without regard to conflict of law principles. Any legal disputes shall be submitted exclusively to the competent courts of Pune, Maharashtra, India.
          </p>

          {/* Contact */}
          <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '14px', marginTop: '2rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.5rem 0', color: 'var(--text-color)' }}>
              Questions Regarding Terms?
            </h3>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-muted)' }}>
              For formal legal notices or inquiries, contact our legal desk at <a href="mailto:support@utilify.co.in" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>support@utilify.co.in</a>.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
