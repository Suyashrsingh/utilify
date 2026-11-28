'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import { tools } from '../../lib/tools-metadata';

const TRENDING_SLUGS = [
  'code-to-image-converter',
  'tweet-to-image-converter',
  'sign-pdf',
  'bionic-reading-converter',
  'css-glassmorphism-generator',
  'make-pdf-look-scanned',
  'keyboard-tester',
  'cps-test',
  'jpg-to-pdf',
  'compress-pdf',
  'image-compressor',
  'json-prettifier-validator'
];

function getCategoryIcon(catId) {
  switch (catId) {
    case 'pdf':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
        </svg>
      );
    case 'developer':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      );
    case 'image':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
      );
    case 'text':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="21" y1="10" x2="7" y2="10"></line>
          <line x1="21" y1="6" x2="3" y2="6"></line>
          <line x1="21" y1="14" x2="3" y2="14"></line>
          <line x1="21" y1="18" x2="7" y2="18"></line>
        </svg>
      );
    case 'creator':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
        </svg>
      );
    case 'css':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
          <polyline points="2 17 12 22 22 17"></polyline>
          <polyline points="2 12 12 17 22 12"></polyline>
        </svg>
      );
    case 'security':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
      );
    case 'calculator':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="2" width="16" height="20" rx="2"></rect>
          <line x1="8" y1="6" x2="16" y2="6"></line>
          <line x1="16" y1="14" x2="16" y2="18"></line>
          <path d="M16 10h.01"></path>
          <path d="M12 10h.01"></path>
          <path d="M8 10h.01"></path>
          <path d="M12 14h.01"></path>
          <path d="M8 14h.01"></path>
          <path d="M12 18h.01"></path>
          <path d="M8 18h.01"></path>
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
        </svg>
      );
  }
}

export default function ToolsShowcase() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [favorites, setFavorites] = useState([]);
  const searchInputRef = useRef(null);
  const observerRef = useRef(null);

  const INITIAL_BATCH = 24;
  const [visibleLimit, setVisibleLimit] = useState(INITIAL_BATCH);

  useEffect(() => {
    setVisibleLimit(INITIAL_BATCH);
  }, [activeCategory, searchQuery]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('utilify_favorites');
      if (saved) setFavorites(JSON.parse(saved));
    } catch (e) {}

    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleFavorite = (slug, e) => {
    e.preventDefault();
    e.stopPropagation();
    let updated;
    if (favorites.includes(slug)) {
      updated = favorites.filter(s => s !== slug);
    } else {
      updated = [...favorites, slug];
    }
    setFavorites(updated);
    try {
      localStorage.setItem('utilify_favorites', JSON.stringify(updated));
    } catch (e) {}
  };

  const categories = useMemo(() => {
    const counts = { all: tools.length, trending: TRENDING_SLUGS.length, favorites: favorites.length };
    tools.forEach(t => {
      counts[t.category] = (counts[t.category] || 0) + 1;
    });

    return [
      { id: 'all', label: 'All Tools', count: counts.all },
      { id: 'trending', label: 'Trending', count: counts.trending },
      { id: 'favorites', label: 'Saved', count: counts.favorites },
      { id: 'creator', label: 'Social & Creator', count: counts.creator || 0 },
      { id: 'developer', label: 'Code & DevOps', count: counts.developer || 0 },
      { id: 'pdf', label: 'PDF & Documents', count: counts.pdf || 0 },
      { id: 'css', label: 'CSS & Design', count: counts.css || 0 },
      { id: 'text', label: 'Text & Content', count: counts.text || 0 },
      { id: 'image', label: 'Image Converters', count: counts.image || 0 },
      { id: 'security', label: 'Security & Crypto', count: counts.security || 0 },
      { id: 'calculator', label: 'Calculators', count: counts.calculator || 0 }
    ];
  }, [favorites]);

  const filteredTools = useMemo(() => {
    let result = tools;

    if (activeCategory === 'trending') {
      result = result.filter(t => TRENDING_SLUGS.includes(t.slug));
    } else if (activeCategory === 'favorites') {
      result = result.filter(t => favorites.includes(t.slug));
    } else if (activeCategory !== 'all') {
      result = result.filter(t => t.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(t => {
        return (
          t.name.toLowerCase().includes(q) ||
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.slug.toLowerCase().includes(q) ||
          (t.queries && t.queries.some(k => k.toLowerCase().includes(q)))
        );
      });
    }

    return result;
  }, [searchQuery, activeCategory, favorites]);

  // Progressive DOM rendering to maintain lean DOM size (<800 nodes) for optimal SEO & Google PageSpeed
  const displayedTools = useMemo(() => {
    if (searchQuery.trim() || activeCategory !== 'all') {
      return filteredTools;
    }
    return filteredTools.slice(0, visibleLimit);
  }, [filteredTools, searchQuery, activeCategory, visibleLimit]);

  useEffect(() => {
    if (!observerRef.current) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0] && entries[0].isIntersecting) {
        setVisibleLimit(prev => Math.min(prev + 24, tools.length));
      }
    }, { rootMargin: '400px' });

    observer.observe(observerRef.current);
    return () => observer.disconnect();
  }, [filteredTools.length]);

  return (
    <section className="tools-showcase" id="tools" style={{ scrollMarginTop: '80px' }}>
      {/* Search Header Container */}
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: '14px',
          padding: '1.75rem',
          marginBottom: '2rem'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 800, margin: '0 0 0.35rem 0', color: 'var(--text-color)' }}>
            Search Utilities Directory
          </h2>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Press <kbd style={{ padding: '0.15rem 0.4rem', borderRadius: '4px', background: 'var(--bg-hover)', border: '1px solid var(--border-color)', fontSize: '0.75rem', fontFamily: 'monospace' }}>Ctrl + K</kbd> to search anytime.
          </p>
        </div>

        {/* Search Input */}
        <div style={{ position: 'relative', maxWidth: '680px', margin: '0 auto' }}>
          <span style={{ position: 'absolute', left: '1.15rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-muted)', display: 'inline-flex' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </span>
          <input
            ref={searchInputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tools (e.g. sign pdf, code to image, bionic reading, compress)..."
            style={{
              width: '100%',
              padding: '0.9rem 3.5rem 0.9rem 3rem',
              borderRadius: '10px',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-hover)',
              color: 'var(--text-color)',
              fontSize: '0.96rem',
              outline: 'none',
              transition: 'border-color 0.15s ease'
            }}
            onFocus={(e) => e.target.style.borderColor = 'var(--indigo)'}
            onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              style={{
                position: 'absolute',
                right: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '4px'
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          )}
        </div>

        {/* Quick popular chips */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '0.45rem', marginTop: '1rem' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Quick:</span>
          {['Code to Image', 'Tweet to Image', 'Sign PDF', 'Bionic Reading', 'Glassmorphism', 'Scanned PDF', 'Keyboard Tester', 'CPS Test'].map((item) => (
            <button
              key={item}
              onClick={() => setSearchQuery(item)}
              style={{
                background: 'var(--bg-hover)',
                border: '1px solid var(--border-color)',
                padding: '0.2rem 0.65rem',
                borderRadius: '6px',
                fontSize: '0.78rem',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                transition: 'color 0.15s ease, border-color 0.15s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--indigo)';
                e.currentTarget.style.borderColor = 'var(--indigo)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-muted)';
                e.currentTarget.style.borderColor = 'var(--border-color)';
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Pills Tray */}
      <div className="categories-filter-bar" style={{ marginBottom: '1.75rem' }}>
        {categories.map(cat => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`category-tab-btn ${isActive ? 'active' : ''}`}
            >
              <span>{cat.label}</span>
              <span className="tab-count">
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Results Header */}
      <div style={{ marginBottom: '1.25rem', fontSize: '0.88rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          Showing <strong>{filteredTools.length}</strong> of {tools.length} utilities
          {activeCategory !== 'all' && <span> in <strong>{categories.find(c => c.id === activeCategory)?.label}</strong></span>}
          {searchQuery && <span> matching &ldquo;<strong>{searchQuery}</strong>&rdquo;</span>}
        </div>
        {(searchQuery || activeCategory !== 'all') && (
          <button
            onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
            style={{ background: 'none', border: 'none', color: 'var(--indigo)', fontSize: '0.84rem', cursor: 'pointer', fontWeight: 600 }}
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Proper Tool Cards Grid */}
      {filteredTools.length === 0 ? (
        <div style={{ padding: '3.5rem 1.5rem', textAlign: 'center', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '14px', boxShadow: 'var(--card-shadow)' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.75rem', color: 'var(--text-muted)' }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, margin: '0 0 0.35rem 0', color: 'var(--text-color)' }}>
            No tools found
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', maxWidth: '420px', margin: '0 auto 1.25rem' }}>
            {activeCategory === 'favorites'
              ? 'No saved tools yet. Click the star icon on any tool card to save it here.'
              : `No utilities matching "${searchQuery}". Try searching for another term.`}
          </p>
          <button
            onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
            className="secondary-btn"
            style={{ padding: '0.55rem 1.25rem', fontSize: '0.88rem' }}
          >
            Show All Tools
          </button>
        </div>
      ) : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '1.25rem' }}>
            {displayedTools.map(tool => {
              const isFav = favorites.includes(tool.slug);

              return (
                <div
                  key={tool.slug}
                  className="tool-card"
                  style={{ cursor: 'pointer' }}
                  onClick={(e) => {
                    if (!e.target.closest('button') && !e.target.closest('a')) {
                      window.location.href = `/tools/${tool.slug}/`;
                    }
                  }}
                >
                  <div>
                    {/* Top Bar: Clean SVG Icon + Category + Favorite */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                      <div className="tool-card-icon-box">
                        {getCategoryIcon(tool.category)}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span className="tool-card-cat-badge">
                          {tool.categoryName}
                        </span>
                        <button
                          onClick={(e) => toggleFavorite(tool.slug, e)}
                          title={isFav ? "Remove from Saved" : "Save Tool"}
                          aria-label={isFav ? "Remove from Saved" : "Save Tool"}
                          style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: '0.2rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: isFav ? 'var(--indigo)' : 'var(--text-muted)',
                            transition: 'color 0.15s ease'
                          }}
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill={isFav ? "var(--indigo)" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Tool Title */}
                    <h3 className="tool-card-title">
                      <a href={`/tools/${tool.slug}/`} style={{ color: 'inherit', textDecoration: 'none' }}>
                        {tool.name}
                      </a>
                    </h3>

                    {/* Clean 2-Line Description */}
                    <p className="tool-card-desc">
                      {tool.description.length > 110 ? tool.description.slice(0, 107) + '...' : tool.description}
                    </p>
                  </div>

                  {/* Bottom Launch Button */}
                  <a href={`/tools/${tool.slug}/`} className="tool-card-btn">
                    <span>Open Tool</span>
                    <span className="arrow-icon">→</span>
                  </a>
                </div>
              );
            })}
          </div>

          {/* Progressive Infinite-Scroll Sentinel & Load More Trigger */}
          {activeCategory === 'all' && !searchQuery.trim() && visibleLimit < filteredTools.length && (
            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
              <div ref={observerRef} style={{ width: '100%', height: '10px' }} aria-hidden="true" />
              <button
                onClick={() => setVisibleLimit(filteredTools.length)}
                className="secondary-btn"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.65rem 1.6rem',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                <span>Show All {filteredTools.length} Utilities</span>
                <span style={{ opacity: 0.65, fontSize: '0.82rem' }}>({filteredTools.length - visibleLimit} more)</span>
                <span>↓</span>
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
