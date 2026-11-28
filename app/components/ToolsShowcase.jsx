'use client';

import { useState, useMemo } from 'react';
import { tools } from '../../lib/tools-metadata';

export default function ToolsShowcase() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = useMemo(() => {
    const counts = { all: tools.length };
    tools.forEach(t => {
      counts[t.category] = (counts[t.category] || 0) + 1;
    });
    return [
      { id: 'all', label: 'All Utilities', icon: '⚡', count: counts.all },
      { id: 'pdf', label: 'PDF & Docs', icon: '📄', count: counts.pdf || 0 },
      { id: 'image', label: 'Image Converters', icon: '🖼️', count: counts.image || 0 },
      { id: 'creator', label: 'Social & Creator', icon: '📹', count: counts.creator || 0 },
      { id: 'developer', label: 'Dev & DevOps', icon: '💻', count: counts.developer || 0 },
      { id: 'calculator', label: 'Calculators & Math', icon: '🧮', count: counts.calculator || 0 },
      { id: 'security', label: 'Cyber Security', icon: '🔒', count: counts.security || 0 },
      { id: 'text', label: 'Text & Formatting', icon: '✍️', count: counts.text || 0 },
      { id: 'css', label: 'Design & CSS', icon: '🎨', count: counts.css || 0 }
    ];
  }, []);

  const filteredTools = useMemo(() => {
    let result = tools;

    if (activeCategory !== 'all') {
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
  }, [searchQuery, activeCategory]);

  return (
    <section className="tools-showcase" id="tools">
      <div className="showcase-header-row" style={{ marginBottom: '1.25rem' }}>
        <div>
          <h2 className="section-title" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-color)', margin: '0 0 0.35rem 0' }}>
            🎛️ Complete Platform Directory ({tools.length} In-Browser Tools)
          </h2>
          <p className="section-subtitle" style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-muted)' }}>
            Search, filter, and launch any utility instantly. Fast client-side execution with zero server uploads.
          </p>
        </div>
      </div>

      {/* Real-time Search Engine Input */}
      <div className="search-box-wrapper" style={{ margin: '1.25rem 0 1.5rem 0' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '760px' }}>
          <span style={{ position: 'absolute', left: '1.15rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1.25rem', pointerEvents: 'none' }}>
            🔍
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search any tool or keyword (e.g. sign pdf, jpg to pdf, thumbnail, compress, json)..."
            style={{
              width: '100%',
              padding: '0.95rem 1.15rem 0.95rem 3.25rem',
              borderRadius: '12px',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-card)',
              color: 'var(--text-color)',
              fontSize: '0.98rem',
              boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
              outline: 'none',
              transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
            }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              aria-label="Clear search query"
              style={{
                position: 'absolute',
                right: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'var(--bg-hover)',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                borderRadius: '50%',
                width: '26px',
                height: '26px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.85rem'
              }}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills Tray */}
      <div
        className="showcase-filters-tray"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.5rem',
          marginBottom: '1.5rem'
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
                gap: '0.45rem',
                padding: '0.5rem 0.95rem',
                borderRadius: '9999px',
                fontSize: '0.84rem',
                fontWeight: 600,
                cursor: 'pointer',
                border: isActive ? '1px solid var(--primary-color)' : '1px solid var(--border-color)',
                background: isActive ? 'var(--primary-color)' : 'var(--bg-card)',
                color: isActive ? '#ffffff' : 'var(--text-color)',
                transition: 'all 0.18s ease'
              }}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
              <span
                style={{
                  fontSize: '0.75rem',
                  padding: '0.1rem 0.45rem',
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

      {/* Results Count & Status */}
      <div style={{ marginBottom: '1.25rem', fontSize: '0.88rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          Showing <strong>{filteredTools.length}</strong> of {tools.length} utilities
          {searchQuery && <span> matching &ldquo;<strong>{searchQuery}</strong>&rdquo;</span>}
        </div>
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            style={{ background: 'none', border: 'none', color: 'var(--primary-color)', fontSize: '0.84rem', cursor: 'pointer', fontWeight: 600 }}
          >
            Clear Search
          </button>
        )}
      </div>

      {/* Tool Cards Grid */}
      {filteredTools.length === 0 ? (
        <div style={{ padding: '3.5rem 1.5rem', textAlign: 'center', background: 'var(--bg-card)', borderRadius: '14px', border: '1px solid var(--border-color)' }}>
          <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '0.5rem' }}>🔍</span>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-color)' }}>
            No matching tools found
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '480px', margin: '0 auto 1.25rem' }}>
            We could not find any utilities matching &ldquo;{searchQuery}&rdquo;. Try searching for &ldquo;pdf&rdquo;, &ldquo;image&rdquo;, &ldquo;calculator&rdquo;, or &ldquo;compress&rdquo;.
          </p>
          <button
            onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
            className="secondary-btn"
            style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem', fontWeight: 600, borderRadius: '8px' }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="showcase-grid" id="showcase-grid">
          {filteredTools.map(tool => (
            <div key={tool.slug} className="showcase-card active-card card" data-card-category={tool.category}>
              <div className="card-glow"></div>
              <div className="card-icon-wrapper" style={{ fontSize: '1.75rem' }}>{tool.icon}</div>
              <div className="card-info">
                <div className="card-status-row">
                  <span className="status-badge live">Client RAM</span>
                  <span className="card-tag">{tool.categoryName}</span>
                </div>
                <h3>{tool.name}</h3>
                <p>{tool.description.length > 120 ? tool.description.slice(0, 117) + '...' : tool.description}</p>
                <a href={`/tools/${tool.slug}/`} className="card-action-btn launch-tool-btn">
                  Open Tool ⚡
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
