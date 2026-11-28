'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import { tools, categoryNames } from '../../lib/tools-metadata';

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
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchInputRef = useRef(null);

  // Load favorites from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('utilify_favorites');
      if (saved) {
        setFavorites(JSON.parse(saved));
      }
    } catch (e) {}

    // Global keyboard shortcut: Ctrl+K or / to focus search
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (e.key === '/' && document.activeElement !== searchInputRef.current && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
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

  // Build categories with live counts
  const categories = useMemo(() => {
    const counts = { all: tools.length, trending: TRENDING_SLUGS.length, favorites: favorites.length };
    tools.forEach(t => {
      counts[t.category] = (counts[t.category] || 0) + 1;
    });

    return [
      { id: 'all', label: 'All Utilities', icon: '⚡', count: counts.all },
      { id: 'trending', label: 'Trending & Viral', icon: '🔥', count: counts.trending },
      { id: 'favorites', label: 'Saved Tools', icon: '⭐', count: counts.favorites },
      { id: 'creator', label: 'Social & Creator', icon: '🐦', count: counts.creator || 0 },
      { id: 'developer', label: 'Code & DevOps', icon: '💻', count: counts.developer || 0 },
      { id: 'pdf', label: 'PDF & Documents', icon: '📄', count: counts.pdf || 0 },
      { id: 'css', label: 'CSS & Design', icon: '🪟', count: counts.css || 0 },
      { id: 'text', label: 'Text & Content', icon: '📖', count: counts.text || 0 },
      { id: 'image', label: 'Image Converters', icon: '🖼️', count: counts.image || 0 },
      { id: 'security', label: 'Security & Crypto', icon: '🔒', count: counts.security || 0 },
      { id: 'calculator', label: 'Calculators & Math', icon: '🧮', count: counts.calculator || 0 }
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
      {/* 10015-Style Search & Command Hub */}
      <div className="search-box-wrapper glass-panel" style={{ padding: '2rem 1.75rem', borderRadius: '20px', marginBottom: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
          <span className="glass-pill" style={{ color: 'var(--indigo)', borderColor: 'rgba(99,102,241,0.3)', padding: '0.35rem 0.95rem', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.65rem', display: 'inline-flex' }}>
            ⚡ INSTANT IN-BROWSER WORKSPACE
          </span>
          <h2 style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.1rem)', fontWeight: 800, margin: '0.4rem 0', color: 'var(--text-color)', letterSpacing: '-0.025em' }}>
            Find Any Tool in One Click
          </h2>
          <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--text-muted)' }}>
            Search across all {tools.length}+ free utilities. Press <kbd style={{ padding: '0.15rem 0.45rem', borderRadius: '6px', background: 'var(--bg-hover)', border: '1px solid var(--border-color)', fontSize: '0.78rem', fontFamily: 'monospace' }}>Ctrl + K</kbd> or <kbd style={{ padding: '0.15rem 0.45rem', borderRadius: '6px', background: 'var(--bg-hover)', border: '1px solid var(--border-color)', fontSize: '0.78rem', fontFamily: 'monospace' }}>/</kbd> anywhere to jump.
          </p>
        </div>

        {/* Global Search Bar */}
        <div style={{ position: 'relative', width: '100%', maxWidth: '780px', margin: '0 auto' }}>
          <span style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1.3rem', pointerEvents: 'none', opacity: 0.85 }}>
            🔍
          </span>
          <input
            ref={searchInputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
            placeholder="Search code to image, tweet mockup, sign pdf, bionic reading, glassmorphism, scanned pdf, etc..."
            style={{
              width: '100%',
              padding: '1.1rem 4rem 1.1rem 3.5rem',
              borderRadius: '16px',
              border: isSearchFocused ? '1px solid var(--indigo)' : '1px solid var(--border-color)',
              background: 'var(--bg-card)',
              color: 'var(--text-color)',
              fontSize: '1.02rem',
              boxShadow: isSearchFocused ? '0 0 0 4px rgba(99, 102, 241, 0.25), 0 8px 28px rgba(0,0,0,0.1)' : '0 6px 24px rgba(0,0,0,0.06)',
              outline: 'none',
              transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          />
          {searchQuery ? (
            <button
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              style={{
                position: 'absolute',
                right: '1.25rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'var(--bg-hover)',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                borderRadius: '50%',
                width: '28px',
                height: '28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.9rem'
              }}
            >
              ✕
            </button>
          ) : (
            <div style={{ position: 'absolute', right: '1.25rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', display: 'flex', gap: '0.35rem' }}>
              <kbd style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', background: 'var(--bg-hover)', border: '1px solid var(--border-color)', fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
                ⌘K
              </kbd>
            </div>
          )}
        </div>

        {/* Quick Trending Chips */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.25rem' }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>🔥 Popular:</span>
          {['Code to Image', 'Tweet to Image', 'Sign PDF', 'Bionic Reading', 'Glassmorphism', 'Scanned PDF', 'Keyboard Tester', 'CPS Test'].map((item) => (
            <button
              key={item}
              onClick={() => setSearchQuery(item)}
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border-color)',
                padding: '0.25rem 0.75rem',
                borderRadius: '9999px',
                fontSize: '0.78rem',
                color: 'var(--text-color)',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--indigo)'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Pills Tray */}
      <div
        className="showcase-filters-tray"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.55rem',
          marginBottom: '2rem'
        }}
      >
        {categories.map(cat => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`filter-pill ${isActive ? 'active' : ''}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.55rem 1.05rem',
                borderRadius: '9999px',
                fontSize: '0.86rem',
                fontWeight: 600,
                cursor: 'pointer',
                border: isActive ? '1px solid var(--primary-color)' : '1px solid var(--border-color)',
                background: isActive ? 'var(--primary-color)' : 'var(--bg-card)',
                color: isActive ? '#ffffff' : 'var(--text-color)',
                boxShadow: isActive ? '0 4px 16px rgba(99, 102, 241, 0.35)' : 'none',
                transition: 'all 0.18s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
              <span
                style={{
                  fontSize: '0.75rem',
                  padding: '0.12rem 0.5rem',
                  borderRadius: '10px',
                  background: isActive ? 'rgba(255,255,255,0.25)' : 'var(--bg-hover)',
                  color: isActive ? '#ffffff' : 'var(--text-muted)'
                }}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Results Header */}
      <div style={{ marginBottom: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          Showing <strong>{filteredTools.length}</strong> of {tools.length} utilities
          {activeCategory !== 'all' && <span> in <strong>{categories.find(c => c.id === activeCategory)?.label}</strong></span>}
          {searchQuery && <span> matching &ldquo;<strong>{searchQuery}</strong>&rdquo;</span>}
        </div>
        {(searchQuery || activeCategory !== 'all') && (
          <button
            onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
            style={{ background: 'none', border: 'none', color: 'var(--primary-color)', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}
          >
            Reset All Filters
          </button>
        )}
      </div>

      {/* Tool Cards Grid */}
      {filteredTools.length === 0 ? (
        <div className="glass-panel" style={{ padding: '4rem 1.5rem', textAlign: 'center', borderRadius: '18px' }}>
          <span style={{ fontSize: '3rem', display: 'block', marginBottom: '0.75rem' }}>🔍</span>
          <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-color)' }}>
            No tools found
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', maxWidth: '480px', margin: '0 auto 1.5rem' }}>
            {activeCategory === 'favorites' 
              ? "You haven't saved any favorite tools yet. Click the ⭐ icon on any tool card to bookmark it here!"
              : `We couldn't find any tools matching "${searchQuery}". Try searching for "code", "pdf", "image", or "converter".`}
          </p>
          <button
            onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
            className="primary-btn"
            style={{ padding: '0.65rem 1.5rem', fontSize: '0.92rem', fontWeight: 600, borderRadius: '10px' }}
          >
            View All Utilities
          </button>
        </div>
      ) : (
        <div className="showcase-grid" id="showcase-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '1.5rem' }}>
          {filteredTools.map(tool => {
            const isFav = favorites.includes(tool.slug);
            const isTrending = TRENDING_SLUGS.includes(tool.slug);

            return (
              <div
                key={tool.slug}
                className="glass-card tool-card-item"
                style={{
                  padding: '1.65rem',
                  borderRadius: '18px',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease'
                }}
              >
                {/* Top Row: Icon + Badges + Favorite Star */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.15rem' }}>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '14px',
                      background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(168,85,247,0.2))',
                      border: '1px solid rgba(99,102,241,0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.65rem',
                      flexShrink: 0
                    }}
                  >
                    {tool.icon}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    {isTrending && (
                      <span className="glass-pill" style={{ fontSize: '0.7rem', padding: '0.2rem 0.55rem', color: '#f59e0b', borderColor: 'rgba(245, 158, 11, 0.3)' }}>
                        🔥 HOT
                      </span>
                    )}
                    <span className="glass-pill" style={{ fontSize: '0.7rem', padding: '0.2rem 0.55rem', color: '#10b981', borderColor: 'rgba(16, 185, 129, 0.3)' }}>
                      RAM
                    </span>
                    <button
                      onClick={(e) => toggleFavorite(tool.slug, e)}
                      title={isFav ? "Remove from Saved" : "Save to Favorites"}
                      aria-label={isFav ? "Remove from Saved" : "Save to Favorites"}
                      style={{
                        background: 'none',
                        border: 'none',
                        fontSize: '1.15rem',
                        cursor: 'pointer',
                        padding: '0.2rem',
                        lineHeight: 1,
                        filter: isFav ? 'drop-shadow(0 0 6px rgba(245, 158, 11, 0.6))' : 'grayscale(100%) opacity(40%)',
                        transition: 'transform 0.15s ease'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                      ⭐
                    </button>
                  </div>
                </div>

                {/* Card Title & Category */}
                <div style={{ marginBottom: '0.65rem' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--indigo)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {tool.categoryName}
                  </span>
                  <h3 style={{ fontSize: '1.18rem', fontWeight: 700, margin: '0.25rem 0 0 0', color: 'var(--text-color)', letterSpacing: '-0.02em', lineHeight: 1.35 }}>
                    {tool.name}
                  </h3>
                </div>

                {/* Description */}
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: '0 0 1.5rem 0', lineHeight: 1.6, flex: 1 }}>
                  {tool.description.length > 115 ? tool.description.slice(0, 112) + '...' : tool.description}
                </p>

                {/* Action Button */}
                <a
                  href={`/tools/${tool.slug}/`}
                  className="secondary-btn"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1rem',
                    borderRadius: '12px',
                    textDecoration: 'none',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--primary-color)';
                    e.currentTarget.style.color = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '';
                    e.currentTarget.style.color = '';
                  }}
                >
                  <span>Open Tool</span>
                  <span>⚡</span>
                </a>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
