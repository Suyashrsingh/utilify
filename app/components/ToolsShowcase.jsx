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

export default function ToolsShowcase() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [favorites, setFavorites] = useState([]);
  const searchInputRef = useRef(null);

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
      { id: 'all', label: 'All Tools', icon: '⚡', count: counts.all },
      { id: 'trending', label: 'Trending', icon: '🔥', count: counts.trending },
      { id: 'favorites', label: 'Saved', icon: '⭐', count: counts.favorites },
      { id: 'creator', label: 'Social & Creator', icon: '🐦', count: counts.creator || 0 },
      { id: 'developer', label: 'Code & DevOps', icon: '💻', count: counts.developer || 0 },
      { id: 'pdf', label: 'PDF & Documents', icon: '📄', count: counts.pdf || 0 },
      { id: 'css', label: 'CSS & Design', icon: '🪟', count: counts.css || 0 },
      { id: 'text', label: 'Text & Content', icon: '📖', count: counts.text || 0 },
      { id: 'image', label: 'Image Converters', icon: '🖼️', count: counts.image || 0 },
      { id: 'security', label: 'Security & Crypto', icon: '🔒', count: counts.security || 0 },
      { id: 'calculator', label: 'Calculators', icon: '🧮', count: counts.calculator || 0 }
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
          <span style={{ position: 'absolute', left: '1.15rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1.1rem', pointerEvents: 'none', color: 'var(--text-muted)' }}>
            🔍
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
                fontSize: '0.85rem'
              }}
            >
              ✕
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
              <span>{cat.icon}</span>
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
          <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '0.5rem' }}>🔍</span>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, margin: '0 0 0.35rem 0', color: 'var(--text-color)' }}>
            No tools found
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', maxWidth: '420px', margin: '0 auto 1.25rem' }}>
            {activeCategory === 'favorites'
              ? 'No saved tools yet. Click the ⭐ icon on any tool card to save it here.'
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '1.25rem' }}>
          {filteredTools.map(tool => {
            const isFav = favorites.includes(tool.slug);

            return (
              <div key={tool.slug} className="tool-card">
                <div>
                  {/* Top Bar: Icon + Category + Favorite */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                    <div className="tool-card-icon-box">
                      {tool.icon}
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
                          fontSize: '1.1rem',
                          cursor: 'pointer',
                          padding: '0.15rem',
                          lineHeight: 1,
                          opacity: isFav ? 1 : 0.35,
                          transition: 'all 0.15s ease',
                          transform: isFav ? 'scale(1.15)' : 'scale(1)'
                        }}
                      >
                        ⭐
                      </button>
                    </div>
                  </div>

                  {/* Tool Title */}
                  <h3 className="tool-card-title">
                    {tool.name}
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
      )}
    </section>
  );
}
