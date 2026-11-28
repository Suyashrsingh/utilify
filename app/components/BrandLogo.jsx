export default function BrandLogo({ size = 32, showText = true }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem', textDecoration: 'none' }}>
      {/* Clean 2-Color Modern Vector Emblem */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        <rect width="36" height="36" rx="9" fill="#4f46e5" />
        <path
          d="M12 11V20C12 23.3137 14.6863 26 18 26C21.3137 26 24 23.3137 24 20V11"
          stroke="#ffffff"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="18" cy="18" r="2.5" fill="#ffffff" />
      </svg>

      {/* Clean Solid Wordmark */}
      {showText && (
        <span
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: `${size * 0.72}px`,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: 'var(--text-color)',
            lineHeight: 1
          }}
        >
          <span style={{ color: '#4f46e5' }}>U</span>tilify
        </span>
      )}
    </div>
  );
}
