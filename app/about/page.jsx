import BrandLogo from '../components/BrandLogo';
import { NativeAdSlot } from '../components/AdUnits';

export const metadata = {
  title: "About Utilify - Privacy Web Platform",
  description: "Learn about Utilify, a zero-cloud-storage web utility suite executing 80+ tools 100% locally in your browser memory for pure privacy.",
  keywords: [
    'about utilify',
    'client-side tools',
    'privacy web tools',
    'offline utilities'
  ],
  alternates: {
    canonical: "https://utilify.co.in/about/",
    languages: {
      'en-US': "https://utilify.co.in/about/",
      'en': "https://utilify.co.in/about/",
      'x-default': "https://utilify.co.in/about/"
    }
  }
};

export default function AboutPage() {
  return (
    <div className="view-container" style={{ padding: '1rem 0 4.5rem 0' }}>
      {/* Hero */}
      <section className="about-hero glass-panel" style={{ textAlign: 'center', padding: '4rem 1.75rem', borderRadius: '20px', marginBottom: '3rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <span className="glass-pill" style={{ color: 'var(--indigo)', borderColor: 'rgba(99, 102, 241, 0.3)', padding: '0.4rem 1rem' }}>
            <BrandLogo size={16} showText={false} />
            <span>ORIGIN &amp; MISSION</span>
          </span>
        </div>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.1rem, 4.2vw, 3rem)', fontWeight: 800, color: 'var(--text-color)', marginBottom: '0.85rem', letterSpacing: '-0.025em' }}>
          About Utilify
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', maxWidth: '750px', margin: '0 auto', lineHeight: 1.65 }}>
          Pioneering offline-first web computing with 80+ professional utilities for creators, developers, and businesses—engineered for speed, algorithmic accuracy, and 100% client-side privacy.
        </p>
        <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '1.25rem' }}>
          Founded &amp; Maintained by <strong>Rushikesh Wagh</strong> • Co-Designed by <strong>Suyash Singh</strong>
        </div>
      </section>

      <NativeAdSlot eager={true} />

      {/* Main Content Article */}
      <article className="glass-panel" style={{ padding: '3rem 2.25rem', borderRadius: '20px' }}>
        <div className="blog-content" style={{ lineHeight: 1.7, color: 'var(--text-color)' }}>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 800, marginBottom: '0.85rem', letterSpacing: '-0.02em' }}>
            The Privacy Crisis in Web Utilities &amp; Our Origin
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', marginBottom: '1.5rem', lineHeight: 1.65 }}>
            Every single day, millions of creators, software engineers, and remote professionals use online tools to perform everyday tasks: convert an image to a PDF, sign an NDA contract, inspect a JSON payload, format text for social media, or generate a secure password. Tragically, the overwhelming majority of traditional web utilities operate on an antiquated and hazardous model: <strong>they force users to upload their confidential files to remote third-party cloud servers</strong>.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', marginBottom: '2rem', lineHeight: 1.65 }}>
            This server-dependent architecture creates massive privacy vulnerabilities: sensitive legal contracts, corporate financial spreadsheets, personal identification photos, and proprietary source code are transmitted across public networks and stored on cloud disks. These databases are vulnerable to data breaches, unauthorized employee access, and corporate data harvesting.
          </p>
          <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '14px', borderLeft: '4px solid var(--primary-color)', marginBottom: '2.5rem' }}>
            <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-color)' }}>
              &ldquo;Utilify was founded to permanently solve this problem. Built on the foundational engineering philosophy of &lsquo;Local Execution First, Zero Remote Knowledge&rsquo;, Utilify brings desktop-grade computing power straight into your web browser sandbox. Every single operation executes 100% client-side in your device&apos;s local memory (RAM).&rdquo;
            </p>
          </div>

          <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
            The Technical Architecture Behind Utilify
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', marginBottom: '1.5rem', lineHeight: 1.65 }}>
            Building high-performance client-side utilities capable of handling large binary files and complex computations without a backend server requires bleeding-edge web technologies:
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
            <div className="glass-card" style={{ padding: '1.35rem', borderRadius: '12px' }}>
              <h4 style={{ margin: '0 0 0.35rem 0', fontSize: '1.02rem', fontWeight: 700 }}>WebAssembly (Wasm) Engine</h4>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                Running compiled binary bytecode directly inside modern browser runtimes achieves near-native C/C++ execution speeds without hardware throttling.
              </p>
            </div>
            <div className="glass-card" style={{ padding: '1.35rem', borderRadius: '12px' }}>
              <h4 style={{ margin: '0 0 0.35rem 0', fontSize: '1.02rem', fontWeight: 700 }}>W3C Web Cryptography API</h4>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                Cryptographic hashing (SHA-256) and AES encryption utilize your OS hardware-accelerated cryptographic primitives, guaranteeing mathematically verified security.
              </p>
            </div>
            <div className="glass-card" style={{ padding: '1.35rem', borderRadius: '12px' }}>
              <h4 style={{ margin: '0 0 0.35rem 0', fontSize: '1.02rem', fontWeight: 700 }}>HTML5 Canvas Rasterization</h4>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                Document previewing, signature stamping, and image conversion are handled via 2D canvas contexts, ensuring pixel-perfect fidelity.
              </p>
            </div>
            <div className="glass-card" style={{ padding: '1.35rem', borderRadius: '12px' }}>
              <h4 style={{ margin: '0 0 0.35rem 0', fontSize: '1.02rem', fontWeight: 700 }}>Ephemeral In-Memory Heap</h4>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                Files exist exclusively in transient memory. The moment you refresh or close the tab, the browser garbage collector irreversibly destroys all memory buffers.
              </p>
            </div>
          </div>

          <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '1.25rem', letterSpacing: '-0.02em' }}>
            Engineering &amp; Design Leadership
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', margin: '1.5rem 0 2.5rem' }}>
            <div className="glass-card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(79, 70, 229, 0.08)', color: 'var(--indigo)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.85rem' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
              </div>
              <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-color)' }}>Rushikesh Wagh</h4>
              <div style={{ fontSize: '0.85rem', color: 'var(--indigo)', fontWeight: 700, marginBottom: '0.85rem' }}>Founder, Lead Systems Architect &amp; Software Engineer</div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                Specializing in full-stack architecture, client-side cryptography, and distributed systems. Rushikesh architected Utilify&apos;s offline-first execution framework, ensuring that all 70+ tools operate without network dependencies, data storage, or server bottlenecks.
              </p>
            </div>
            <div className="glass-card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(79, 70, 229, 0.08)', color: 'var(--indigo)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.85rem' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5"></circle><circle cx="17.5" cy="10.5" r=".5"></circle><circle cx="8.5" cy="7.5" r=".5"></circle><circle cx="6.5" cy="12.5" r=".5"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg>
              </div>
              <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-color)' }}>Suyash Singh</h4>
              <div style={{ fontSize: '0.85rem', color: 'var(--indigo)', fontWeight: 700, marginBottom: '0.85rem' }}>Co-Designer &amp; UI/UX Director</div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                Passionate about ergonomic interface design, design tokens, and digital accessibility. Suyash engineered Utilify&apos;s clean aesthetics, responsive typography scales, and WCAG 2.1 AA accessibility standards for effortless multi-device usage.
              </p>
            </div>
          </div>

          <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '2.5rem', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
            Editorial Standards &amp; Quality Verification
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', lineHeight: 1.65 }}>
            Every tool on Utilify is subject to strict mathematical verification and ongoing structural maintenance. Cryptographic tools are verified against official NIST test vectors; financial calculators are audited against statutory formulas; and all tools are tested across Chromium, Gecko, and WebKit browser engines.
          </p>
        </div>
      </article>
    </div>
  );
}
