export default function BrandLogo({ size = 32, showText = true }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem', textDecoration: 'none' }}>
      {/* Precision Geometric Vector Brand Emblem */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0, filter: 'drop-shadow(0 4px 12px rgba(99, 102, 241, 0.45))' }}
      >
        <defs>
          <linearGradient id="utilify-prism-1" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
          <linearGradient id="utilify-prism-2" x1="36" y1="4" x2="4" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="utilify-glass-sheen" x1="0" y1="0" x2="0" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Outer Hex-Prism Shield */}
        <path
          d="M20 3L35 11.66V28.34L20 37L5 28.34V11.66L20 3Z"
          fill="url(#utilify-prism-1)"
          fillOpacity="0.16"
          stroke="url(#utilify-prism-1)"
          strokeWidth="1.75"
        />

        {/* Inner Geometric "U" Prism Facets */}
        <path
          d="M13 13V23C13 26.866 16.134 30 20 30C23.866 30 27 26.866 27 23V13"
          stroke="url(#utilify-prism-2)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Dynamic Light Core / Spark Beam */}
        <path
          d="M20 9L23 18H17L20 27"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Specular Highlight Sheen */}
        <path
          d="M20 4L33 11.5L20 18L7 11.5L20 4Z"
          fill="url(#utilify-glass-sheen)"
        />
      </svg>

      {/* Brand Wordmark Typography */}
      {showText && (
        <span
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: `${size * 0.72}px`,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: 'var(--text-color)',
            display: 'inline-flex',
            alignItems: 'center'
          }}
        >
          <span style={{ background: 'linear-gradient(135deg, #a5b4fc 0%, #38bdf8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            U
          </span>
          <span>tilify</span>
        </span>
      )}
    </div>
  );
}
