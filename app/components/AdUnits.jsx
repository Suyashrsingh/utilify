'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Isolated, lazy-loaded iframe banner for atOptions-based ad units.
 * Using srcDoc prevents global window.atOptions collisions when multiple
 * ad units appear on the same page and eliminates layout shift (CLS = 0).
 */
export function BannerAdSlot({ adKey, width, height, label = 'Advertisement', className = '', eager = false }) {
  const containerRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(eager);

  useEffect(() => {
    if (eager || shouldLoad) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [eager, shouldLoad]);

  const srcDoc = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
</head>
<body>
<script>
  atOptions = {
    'key' : '${adKey}',
    'format' : 'iframe',
    'height' : ${height},
    'width' : ${width},
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bellnewyork.org/22/${adKey}"></script>
</body>
</html>`;

  return (
    <div
      ref={containerRef}
      className={`ad-slot-wrapper ${className}`.trim()}
      aria-label={label}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '1.25rem auto',
        maxWidth: '100%',
        overflow: 'hidden'
      }}
    >
      <span
        style={{
          fontSize: '0.68rem',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          color: 'var(--text-muted)',
          opacity: 0.7,
          marginBottom: '0.35rem',
          userSelect: 'none'
        }}
      >
        {label}
      </span>
      <div
        style={{
          width: `${width}px`,
          maxWidth: '100%',
          height: `${height}px`,
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: '10px',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {shouldLoad ? (
          <iframe
            title={`${label} ${width}x${height}`}
            srcDoc={srcDoc}
            width={width}
            height={height}
            scrolling="no"
            loading="lazy"
            style={{
              border: 'none',
              width: `${width}px`,
              height: `${height}px`,
              maxWidth: '100%',
              display: 'block',
              overflow: 'hidden'
            }}
          />
        ) : null}
      </div>
    </div>
  );
}

/**
 * Responsive Leaderboard:
 * - Desktop / Tablet (>= 768px): 728x90 Leaderboard (8850ff1f63a6d83ef35601a56bc5767b)
 * - Mobile (< 768px): 320x50 Mobile Banner (48fa8684c0eb3ba19c7ed26c9043dd34)
 */
export function ResponsiveLeaderboardAd({ eager = false }) {
  const [isMobile, setIsMobile] = useState(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (isMobile === null) {
    return (
      <div style={{ minHeight: '98px', margin: '1.25rem auto' }} aria-hidden="true" />
    );
  }

  return isMobile ? (
    <BannerAdSlot
      adKey="48fa8684c0eb3ba19c7ed26c9043dd34"
      width={320}
      height={50}
      eager={eager}
    />
  ) : (
    <BannerAdSlot
      adKey="8850ff1f63a6d83ef35601a56bc5767b"
      width={728}
      height={90}
      eager={eager}
    />
  );
}

/**
 * Responsive Footer / Mid-Page Banner:
 * - >= 500px: 468x60 Banner (de41dd5ef9fbe211bae16d8160feb66d)
 * - < 500px: 320x50 Mobile Banner (48fa8684c0eb3ba19c7ed26c9043dd34)
 */
export function ResponsiveBanner468Ad() {
  const [isSmall, setIsSmall] = useState(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 500px)');
    const update = () => setIsSmall(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (isSmall === null) {
    return <div style={{ minHeight: '78px', margin: '1.25rem auto' }} aria-hidden="true" />;
  }

  return isSmall ? (
    <BannerAdSlot
      adKey="48fa8684c0eb3ba19c7ed26c9043dd34"
      width={320}
      height={50}
    />
  ) : (
    <BannerAdSlot
      adKey="de41dd5ef9fbe211bae16d8160feb66d"
      width={468}
      height={60}
    />
  );
}

/**
 * 300x250 Medium Rectangle (64258b287033cd6fd81db66fb2a20cd5)
 */
export function MediumRectangleAd() {
  return (
    <BannerAdSlot
      adKey="64258b287033cd6fd81db66fb2a20cd5"
      width={300}
      height={250}
    />
  );
}

/**
 * Native Banner (e7c21a78db2d3ea1e81582e94a4b4cc5)
 */
export function NativeAdSlot() {
  const wrapperRef = useRef(null);

  useEffect(() => {
    const container = document.getElementById('container-e7c21a78db2d3ea1e81582e94a4b4cc5');
    if (!container) return;

    container.innerHTML = '';
    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = 'https://bellnewyork.org/21/e7c21a78db2d3ea1e81582e94a4b4cc5';

    const parent = wrapperRef.current;
    if (parent) {
      parent.appendChild(script);
    }

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-label="Sponsored Content"
      style={{
        margin: '1.75rem auto',
        padding: '1rem',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: '14px',
        boxShadow: 'var(--card-shadow)',
        maxWidth: '100%',
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          fontSize: '0.68rem',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          color: 'var(--text-muted)',
          opacity: 0.7,
          marginBottom: '0.5rem',
          textAlign: 'center'
        }}
      >
        Sponsored
      </div>
      <div id="container-e7c21a78db2d3ea1e81582e94a4b4cc5" />
    </div>
  );
}

/**
 * Desktop Side Rails (only mounted on wide screens >= 1560px so they never
 * overlap the 1200px main content or cause horizontal scrolling):
 * - Left Rail: 160x300 Skyscraper (21c6c5204aba24f1646cd76b355569d9)
 * - Right Rail: 160x600 Wide Skyscraper (dcebe05cb40a64d35b87075322a2fd6b)
 */
export function DesktopSideRailAds() {
  const [isWide, setIsWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1560px)');
    const update = () => setIsWide(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (!isWide) return null;

  return (
    <>
      <aside
        aria-label="Left Sidebar Advertisement"
        style={{
          position: 'fixed',
          top: '110px',
          left: '16px',
          zIndex: 20,
          width: '164px'
        }}
      >
        <BannerAdSlot
          adKey="21c6c5204aba24f1646cd76b355569d9"
          width={160}
          height={300}
          eager={true}
        />
      </aside>
      <aside
        aria-label="Right Sidebar Advertisement"
        style={{
          position: 'fixed',
          top: '110px',
          right: '16px',
          zIndex: 20,
          width: '164px'
        }}
      >
        <BannerAdSlot
          adKey="dcebe05cb40a64d35b87075322a2fd6b"
          width={160}
          height={600}
          eager={true}
        />
      </aside>
    </>
  );
}
