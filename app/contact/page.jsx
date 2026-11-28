export const metadata = {
  title: "Contact Us - Utilify Support & Developer Inquiries",
  description: "Get in touch with the Utilify team for feedback, bug reports, feature requests, or partnership inquiries.",
  alternates: {
    canonical: "https://utilify.co.in/contact/"
  }
};

export default function ContactPage() {
  return (
    <div className="view-container" style={{ padding: '2rem 0' }}>
      <div dangerouslySetInnerHTML={{ __html: "<section class=\"about-hero\" style=\"text-align: center; padding: 4rem 2rem; background: var(--bg-hover); border-radius: 12px; margin-bottom: 2rem;\">\n                <h2 style=\"font-family: var(--font-heading); font-size: 2.5rem; font-weight: 800; color: var(--text-color); margin-bottom: 0.5rem;\">Get in Touch</h2>\n                <p style=\"font-size: 1.1rem; color: var(--text-muted); max-width: 700px; margin: 0 auto;\">Have questions, feature suggestions, or business inquiries? Drop us a message.</p>\n            </section>\n            \n            <div class=\"contact-split-layout\">\n                <!-- Left: Information Cards -->\n                <div class=\"contact-info-col\">\n                    <div class=\"contact-info-card card\">\n                        <div class=\"info-icon\">📧</div>\n                        <div class=\"info-details\">\n                            <h4>Direct Email Support</h4>\n                            <p><a href=\"mailto:support@utilify.co.in\">support@utilify.co.in</a></p>\n                            <span>Typical response time: Under 24 hours</span>\n                        </div>\n                    </div>\n                    \n                    <div class=\"contact-info-card card\">\n                        <div class=\"info-icon\">🔒</div>\n                        <div class=\"info-details\">\n                            <h4>100% Client-Side Privacy</h4>\n                            <p>All data processed by our tools stays in your browser memory. We never transmit your files or inputs to any servers.</p>\n                        </div>\n                    </div>\n                    \n                    <div class=\"contact-info-card card\">\n                        <div class=\"info-icon\">⚡</div>\n                        <div class=\"info-details\">\n                            <h4>Open Source & Public Credits</h4>\n                            <p>Designed and Engineered by <strong>Rushikesh Wagh</strong>. Logo badges by <strong>Suyash Singh</strong>.</p>\n                        </div>\n                    </div>" }} />
    </div>
  );
}
