'use client';

import { useState, useMemo } from 'react';
import { tools, categoryNames } from '../../lib/tools-metadata';

export default function ToolsShowcase() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = useMemo(() => {
    const counts = { all: tools.length };
    tools.forEach(t => {
      counts[t.category] = (counts[t.category] || 0) + 1;
    });
    return [
      { id: 'all', label: 'All Tools', count: counts.all },
      { id: 'pdf', label: 'PDF & Documents', count: counts.pdf || 0 },
      { id: 'image', label: 'Image Converters', count: counts.image || 0 },
      { id: 'creator', label: 'Social & Creator', count: counts.creator || 0 },
      { id: 'developer', label: 'Developer & DevOps', count: counts.developer || 0 },
      { id: 'calculator', label: 'Calculators & Math', count: counts.calculator || 0 },
      { id: 'security', label: 'Cyber Security', count: counts.security || 0 },
      { id: 'text', label: 'Text & Content', count: counts.text || 0 },
      { id: 'css', label: 'CSS & Design', count: counts.css || 0 }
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
      <div className="showcase-header-row">
        <div>
          <h2 className="section-title">
            🎛️ Platform Tools Directory ({tools.length} Active Utilities)
          </h2>
          <p className="section-subtitle">
            All utilities execute 100% locally in your browser memory via WebAssembly and JavaScript. Zero files are uploaded to any server.
          </p>
        </div>
      </div>

      {/* Real-time Search Engine Input */}
      <div className="search-box-wrapper" style={{ margin: '1.5rem 0' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '720px' }}>
          <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1.2rem', pointerEvents: 'none' }}>
            🔍
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search any tool or converter (e.g. sign pdf, jpg to pdf, thumbnail, compress, qr, json)..."
            style={{
              width: '100%',
              padding: '0.9rem 1rem 0.9rem 3rem',
              borderRadius: '12px',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-card)',
              color: 'var(--text-color)',
              fontSize: '1rem',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              outline: 'none'
            }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              style={{
                position: 'absolute',
                right: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                fontSize: '1rem'
              }}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="showcase-filters-tray" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.75rem' }}>
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`filter-pill ${activeCategory === cat.id ? 'active' : ''}`}
            style={{
              padding: '0.45rem 0.9rem',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
              border: activeCategory === cat.id ? '1px solid var(--primary-color)' : '1px solid var(--border-color)',
              background: activeCategory === cat.id ? 'var(--primary-color)' : 'var(--bg-card)',
              color: activeCategory === cat.id ? '#ffffff' : 'var(--text-color)',
              transition: 'all 0.15s ease'
            }}
          >
            {cat.label} ({cat.count})
          </button>
        ))}
      </div>

      {/* Results Count */}
      <div style={{ marginBottom: '1.25rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
        Showing <strong>{filteredTools.length}</strong> of {tools.length} utilities
        {searchQuery && <span> matching &ldquo;<strong>{searchQuery}</strong>&rdquo;</span>}
      </div>

      {/* Tool Cards Grid */}
      {filteredTools.length === 0 ? (
        <div style={{ padding: '3rem 1rem', textAlign: 'center', background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '0.5rem' }}>🔍</span>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>No matching tools found</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Try searching for a different keyword like &ldquo;pdf&rdquo;, &ldquo;image&rdquo;, &ldquo;calculator&rdquo;, or &ldquo;converter&rdquo;.</p>
          <button
            onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
            className="secondary-btn"
            style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="showcase-grid" id="showcase-grid">
          {filteredTools.map(tool => (
            <div key={tool.slug} className="showcase-card active-card card" data-card-category={tool.category}>
              <div className="card-glow"></div>
              <div className="card-icon-wrapper">{tool.icon}</div>
              <div className="card-info">
                <div className="card-status-row">
                  <span className="status-badge live">Live</span>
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
