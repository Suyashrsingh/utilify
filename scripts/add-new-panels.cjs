const fs = require('fs');
const path = require('path');

const panelsPath = path.join(__dirname, '../lib/tools-panels.js');
let content = fs.readFileSync(panelsPath, 'utf8');

// Build panels for the 8 tools
const panels = {
  code2img: `<section class="panel" id="panel-code2img" role="tabpanel" aria-labelledby="sidebar-menu">
    <header class="app-header">
        <div class="logo-area-desktop">
            <span class="logo-icon">💻</span>
            <h2>Code to Image Converter – Beautiful Syntax Code Snippets</h2>
        </div>
        <p class="tagline">Convert source code into beautiful, shareable image graphics with macOS window controls, customizable gradients, themes, and high-res PNG export.</p>
    </header>
    <div class="tool-split-layout">
        <div class="tool-left-col">
            <div class="input-card card" style="padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
                <h3>✍️ Source Code &amp; Settings</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                    <div>
                        <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Language:</label>
                        <select id="code2img-lang" class="custom-select" style="width:100%; padding:0.55rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-card); color:var(--text-color);">
                            <option value="javascript">JavaScript / TypeScript</option>
                            <option value="python">Python</option>
                            <option value="html">HTML / CSS</option>
                            <option value="json">JSON</option>
                            <option value="sql">SQL</option>
                            <option value="rust">Rust / C++</option>
                        </select>
                    </div>
                    <div>
                        <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Editor Theme:</label>
                        <select id="code2img-theme" class="custom-select" style="width:100%; padding:0.55rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-card); color:var(--text-color);">
                            <option value="dracula">Dracula (Dark)</option>
                            <option value="nord">Nord Frost (Deep Blue)</option>
                            <option value="monokai">Monokai (Warm)</option>
                            <option value="cyberpunk">Cyberpunk Neon</option>
                            <option value="one-light">One Light</option>
                        </select>
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                    <div>
                        <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Background Gradient:</label>
                        <select id="code2img-gradient" class="custom-select" style="width:100%; padding:0.55rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-card); color:var(--text-color);">
                            <option value="cosmic">Cosmic Violet</option>
                            <option value="sunset">Sunset Orange</option>
                            <option value="ocean">Deep Ocean</option>
                            <option value="emerald">Emerald Forest</option>
                            <option value="transparent">Transparent / None</option>
                        </select>
                    </div>
                    <div>
                        <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Canvas Padding:</label>
                        <select id="code2img-padding" class="custom-select" style="width:100%; padding:0.55rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-card); color:var(--text-color);">
                            <option value="32">Medium (32px)</option>
                            <option value="16">Compact (16px)</option>
                            <option value="48">Spacious (48px)</option>
                            <option value="64">Extra Wide (64px)</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Code Snippet:</label>
                    <textarea id="code2img-input" class="app-input" style="width:100%; height:220px; font-family: monospace; font-size:0.86rem; line-height:1.5; padding:0.75rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-hover); color:var(--text-color);" placeholder="// Type or paste your code snippet here
function calculateYield(principal, rate, years) {
  const amount = principal * Math.pow(1 + rate / 100, years);
  return amount.toFixed(2);
}

console.log(calculateYield(1000, 7.5, 5));"></textarea>
                </div>
                <button id="code2img-download-btn" class="primary-btn" style="width:100%; padding:0.85rem; font-size:1rem; font-weight:700; border-radius:10px; display:flex; align-items:center; justify-content:center; gap:0.5rem;">
                    <span>⚡ Download Code Image (PNG)</span>
                </button>
            </div>
        </div>
        <div class="tool-right-col">
            <div class="output-card card" style="padding: 1.5rem; display: flex; flex-direction: column; align-items: center; justify-content: center; overflow: hidden;">
                <h3 style="margin-bottom:1rem; align-self: flex-start;">🖼️ Live Image Preview</h3>
                <div id="code2img-preview-box" style="width: 100%; max-width: 580px; padding: 32px; border-radius: 16px; background: linear-gradient(135deg, #6366f1, #a855f7, #ec4899); box-shadow: 0 12px 36px rgba(0,0,0,0.25); display: flex; justify-content: center;">
                    <div id="code2img-window" style="width: 100%; background: #1e1e2e; border-radius: 10px; overflow: hidden; box-shadow: 0 8px 24px rgba(0,0,0,0.35); border: 1px solid rgba(255,255,255,0.1);">
                        <div style="padding: 10px 14px; background: rgba(0,0,0,0.2); display: flex; align-items: center; gap: 6px;">
                            <span style="width: 10px; height: 10px; border-radius: 50%; background: #ff5f56; display: inline-block;"></span>
                            <span style="width: 10px; height: 10px; border-radius: 50%; background: #ffbd2e; display: inline-block;"></span>
                            <span style="width: 10px; height: 10px; border-radius: 50%; background: #27c93f; display: inline-block;"></span>
                            <span style="margin-left: 8px; font-size: 0.75rem; color: #a6adc8; font-family: monospace;">snippet.js</span>
                        </div>
                        <pre id="code2img-preview-text" style="margin: 0; padding: 16px; font-family: 'Fira Code', 'Courier New', monospace; font-size: 0.86rem; line-height: 1.5; color: #cdd6f4; white-space: pre-wrap; word-break: break-all;"></pre>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <article class="blog-card" style="margin-top: 2rem;">
        <header>
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
                <span class="blog-tag" style="background: rgba(99, 102, 241, 0.15); color: var(--indigo); font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:1px; padding:0.35rem 0.75rem; border-radius:50px;">Developer Tools</span>
                <span style="font-size:0.8rem; color:var(--text-muted); font-weight:500;">⏱️ 3 min read • Code to Image</span>
            </div>
            <h2>Create High-Resolution Code Snippet Images Online with Zero Uploads</h2>
            <div style="font-size:0.85rem; color:var(--text-muted); margin-top:0.5rem;">Written by <strong>Rushikesh Wagh</strong> &amp; <strong>Suyash Singh</strong> • Updated: November 2026</div>
        </header>
        <div class="blog-content">
            <p>
                Developers, technical writers, and educators frequently need to share clean snippets of source code across Twitter / X, LinkedIn, blog articles, and slide presentations. Taking messy screen clippings often leads to distorted text, blurry fonts, and inconsistent window borders.
            </p>
            <p>
                Utilify's <strong>Code to Image Converter</strong> lets you generate production-grade code graphics directly inside your browser. With sleek macOS-style window controls, customizable syntax themes, and vibrant gradient backgrounds, you can export retina-ready PNG images instantly in local RAM without sending your proprietary code to any remote server.
            </p>
            <h3>How to Use Code to Image Converter</h3>
            <ul>
                <li><strong>Step 1:</strong> Paste your source code snippet into the editor.</li>
                <li><strong>Step 2:</strong> Choose your language, color theme, gradient backdrop, and canvas padding.</li>
                <li><strong>Step 3:</strong> Click <em>⚡ Download Code Image (PNG)</em> to export your crisp graphic immediately.</li>
            </ul>
        </div>
    </article>
</section>`,

  tweet2img: `<section class="panel" id="panel-tweet2img" role="tabpanel" aria-labelledby="sidebar-menu">
    <header class="app-header">
        <div class="logo-area-desktop">
            <span class="logo-icon">🐦</span>
            <h2>Tweet to Image Converter – Mockup Twitter / X Posts</h2>
        </div>
        <p class="tagline">Generate realistic, high-resolution Twitter / X post mockups with custom avatar, verified badge, retweets, and likes. Export as crisp PNG.</p>
    </header>
    <div class="tool-split-layout">
        <div class="tool-left-col">
            <div class="input-card card" style="padding: 1.5rem; display: flex; flex-direction: column; gap: 0.9rem;">
                <h3>✍️ Post Customization</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                    <div>
                        <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Display Name:</label>
                        <input type="text" id="tweet2img-name" value="Suyash Singh" class="app-input" style="width:100%; padding:0.55rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-card); color:var(--text-color);">
                    </div>
                    <div>
                        <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Username (@handle):</label>
                        <input type="text" id="tweet2img-handle" value="suyashsingh" class="app-input" style="width:100%; padding:0.55rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-card); color:var(--text-color);">
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                    <div>
                        <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Verified Badge:</label>
                        <select id="tweet2img-verified" class="custom-select" style="width:100%; padding:0.55rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-card); color:var(--text-color);">
                            <option value="blue" selected>Verified (Blue Check)</option>
                            <option value="gold">Business (Gold Check)</option>
                            <option value="none">None</option>
                        </select>
                    </div>
                    <div>
                        <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Theme:</label>
                        <select id="tweet2img-theme" class="custom-select" style="width:100%; padding:0.55rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-card); color:var(--text-color);">
                            <option value="dark" selected>Lights Out (Black)</option>
                            <option value="dim">Dim (Navy Blue)</option>
                            <option value="light">Default (Light)</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Tweet Content:</label>
                    <textarea id="tweet2img-text" class="app-input" style="width:100%; height:90px; padding:0.65rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-hover); color:var(--text-color); font-size:0.92rem; line-height:1.5;">Building high-performance client-side web tools with zero cloud uploads. 80+ developer and creator utilities completely free on Utilify. 🚀</textarea>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                    <div>
                        <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Retweets / Reposts:</label>
                        <input type="text" id="tweet2img-retweets" value="1,420" class="app-input" style="width:100%; padding:0.55rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-card); color:var(--text-color);">
                    </div>
                    <div>
                        <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Likes:</label>
                        <input type="text" id="tweet2img-likes" value="8,940" class="app-input" style="width:100%; padding:0.55rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-card); color:var(--text-color);">
                    </div>
                </div>
                <button id="tweet2img-download-btn" class="primary-btn" style="width:100%; padding:0.85rem; font-size:1rem; font-weight:700; border-radius:10px; display:flex; align-items:center; justify-content:center; gap:0.5rem;">
                    <span>⚡ Download Tweet Image (PNG)</span>
                </button>
            </div>
        </div>
        <div class="tool-right-col">
            <div class="output-card card" style="padding: 1.5rem; display: flex; flex-direction: column; align-items: center; justify-content: center;">
                <h3 style="margin-bottom:1rem; align-self: flex-start;">📱 Live Tweet Preview</h3>
                <div id="tweet2img-card" style="width: 100%; max-width: 520px; background: #000000; color: #ffffff; border-radius: 16px; padding: 1.5rem; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 10px 30px rgba(0,0,0,0.35); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.85rem;">
                        <div style="display: flex; align-items: center; gap: 0.75rem;">
                            <div id="tweet2img-avatar-preview" style="width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg, #6366f1, #06b6d4); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.1rem; color: #fff;">S</div>
                            <div>
                                <div style="display: flex; align-items: center; gap: 0.35rem;">
                                    <span id="tweet2img-preview-name" style="font-weight: 700; font-size: 0.98rem; color: #fff;">Suyash Singh</span>
                                    <span id="tweet2img-preview-badge" style="color: #1d9bf0; font-size: 1rem;">✓</span>
                                </div>
                                <div id="tweet2img-preview-handle" style="font-size: 0.85rem; color: #71767b;">@suyashsingh</div>
                            </div>
                        </div>
                        <span style="font-size: 1.25rem; color: #71767b;">𝕏</span>
                    </div>
                    <div id="tweet2img-preview-content" style="font-size: 1rem; line-height: 1.5; margin-bottom: 1rem; color: #e7e9ea; word-break: break-word;">
                        Building high-performance client-side web tools with zero cloud uploads. 80+ developer and creator utilities completely free on Utilify. 🚀
                    </div>
                    <div style="font-size: 0.82rem; color: #71767b; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 0.75rem; margin-bottom: 0.75rem;">
                        10:24 AM · Nov 28, 2026 · <span style="color: #1d9bf0;">128.5K Views</span>
                    </div>
                    <div style="display: flex; gap: 1.5rem; font-size: 0.86rem; color: #71767b;">
                        <span><strong id="tweet2img-preview-retweets" style="color:#fff;">1,420</strong> Reposts</span>
                        <span><strong id="tweet2img-preview-likes" style="color:#fff;">8,940</strong> Likes</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <article class="blog-card" style="margin-top: 2rem;">
        <header>
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
                <span class="blog-tag" style="background: rgba(99, 102, 241, 0.15); color: var(--indigo); font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:1px; padding:0.35rem 0.75rem; border-radius:50px;">Social Creator</span>
                <span style="font-size:0.8rem; color:var(--text-muted); font-weight:500;">⏱️ 3 min read • Tweet to Image</span>
            </div>
            <h2>Generate High-Resolution Twitter / X Mockup Cards Free</h2>
            <div style="font-size:0.85rem; color:var(--text-muted); margin-top:0.5rem;">Written by <strong>Rushikesh Wagh</strong> &amp; <strong>Suyash Singh</strong> • Updated: November 2026</div>
        </header>
        <div class="blog-content">
            <p>
                Whether highlighting positive user testimonials on landing pages, creating engaging social slides, or illustrating educational concepts, Twitter/X post cards are a universal medium for sharing ideas online.
            </p>
            <p>
                Utilify's <strong>Tweet to Image Converter</strong> lets you draft clean, crisp social mockups with custom handles, verified checkmarks, dark/light themes, and engagement stats. The tool runs 100% in local memory using HTML5 canvas rasterization, producing sharp PNG downloads.
            </p>
        </div>
    </article>
</section>`,

  bionic: `<section class="panel" id="panel-bionic" role="tabpanel" aria-labelledby="sidebar-menu">
    <header class="app-header">
        <div class="logo-area-desktop">
            <span class="logo-icon">📖</span>
            <h2>Bionic Reading Converter – Speed Read 3x Faster</h2>
        </div>
        <p class="tagline">Convert plain text into Bionic Reading format by bolding fixation points of words to guide your eyes and dramatically increase comprehension speed.</p>
    </header>
    <div class="tool-split-layout">
        <div class="tool-left-col">
            <div class="input-card card" style="padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
                <h3>✍️ Text Input &amp; Fixation Controls</h3>
                <div>
                    <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Fixation Intensity (Letters Bolder):</label>
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <input type="range" id="bionic-fixation" min="1" max="4" value="2" style="flex:1;">
                        <span id="bionic-fixation-val" style="font-weight:700; font-size:0.9rem; min-width:30px;">2</span>
                    </div>
                </div>
                <div>
                    <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Font Size:</label>
                    <select id="bionic-size" class="custom-select" style="width:100%; padding:0.55rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-card); color:var(--text-color);">
                        <option value="1.05rem" selected>Standard (1.05rem)</option>
                        <option value="1.2rem">Large (1.2rem)</option>
                        <option value="1.35rem">Extra Large (1.35rem)</option>
                    </select>
                </div>
                <div>
                    <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Paste Article or Book Excerpt:</label>
                    <textarea id="bionic-input" class="app-input" style="width:100%; height:180px; padding:0.75rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-hover); color:var(--text-color); font-size:0.92rem; line-height:1.6;" placeholder="Paste any article or study notes here to convert into bionic reading..."></textarea>
                </div>
                <div style="display:flex; gap:0.75rem;">
                    <button id="bionic-copy-btn" class="primary-btn" style="flex:1; padding:0.75rem; font-weight:700; border-radius:8px;">📋 Copy Formatted Text</button>
                    <button id="bionic-clear-btn" class="secondary-btn" style="padding:0.75rem 1rem; border-radius:8px;">Clear</button>
                </div>
            </div>
        </div>
        <div class="tool-right-col">
            <div class="output-card card" style="padding: 1.5rem; display: flex; flex-direction: column; min-height: 380px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                    <h3>⚡ Fast Reading View</h3>
                    <span id="bionic-words-count" style="font-size:0.85rem; color:var(--text-muted);">0 words</span>
                </div>
                <div id="bionic-output" style="flex:1; padding:1.25rem; border-radius:10px; background:var(--bg-hover); border:1px solid var(--border-color); color:var(--text-color); font-size:1.05rem; line-height:1.75; overflow-y:auto; max-height:420px; word-break:break-word;">
                    <span style="color:var(--text-muted);">Converted bionic reading text will appear here instantly...</span>
                </div>
            </div>
        </div>
    </div>
    <article class="blog-card" style="margin-top: 2rem;">
        <header>
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
                <span class="blog-tag" style="background: rgba(99, 102, 241, 0.15); color: var(--indigo); font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:1px; padding:0.35rem 0.75rem; border-radius:50px;">Reading &amp; Productivity</span>
                <span style="font-size:0.8rem; color:var(--text-muted); font-weight:500;">⏱️ 3 min read • Bionic Reading</span>
            </div>
            <h2>Increase Reading Speed &amp; Comprehension with Bionic Reading</h2>
            <div style="font-size:0.85rem; color:var(--text-muted); margin-top:0.5rem;">Written by <strong>Rushikesh Wagh</strong> &amp; <strong>Suyash Singh</strong> • Updated: November 2026</div>
        </header>
        <div class="blog-content">
            <p>
                Bionic Reading is a reading method that guides the eyes through text using artificial fixation points. By emphasizing and bolding the initial letters of each word, your brain completes the word automatically without needing to decipher every individual character.
            </p>
            <p>
                This enables students, researchers, and voracious readers to absorb dense academic articles, technical whitepapers, and books up to 3 times faster while reducing eye fatigue.
            </p>
        </div>
    </article>
</section>`,

  glassgen: `<section class="panel" id="panel-glassgen" role="tabpanel" aria-labelledby="sidebar-menu">
    <header class="app-header">
        <div class="logo-area-desktop">
            <span class="logo-icon">🪟</span>
            <h2>CSS Glassmorphism Generator – Interactive Frosted Glass UI</h2>
        </div>
        <p class="tagline">Design modern frosted glass UI cards with real-time blur, transparency, border, and specular highlight controls. Copy production-ready CSS with 1 click.</p>
    </header>
    <div class="tool-split-layout">
        <div class="tool-left-col">
            <div class="input-card card" style="padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
                <h3>⚙️ Glassmorphism Controls</h3>
                <div>
                    <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Blur Radius: <strong id="glassgen-blur-val">16px</strong></label>
                    <input type="range" id="glassgen-blur" min="0" max="40" value="16" style="width:100%;">
                </div>
                <div>
                    <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Background Opacity: <strong id="glassgen-opacity-val">0.18</strong></label>
                    <input type="range" id="glassgen-opacity" min="0.05" max="0.8" step="0.01" value="0.18" style="width:100%;">
                </div>
                <div>
                    <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Border Opacity: <strong id="glassgen-border-val">0.25</strong></label>
                    <input type="range" id="glassgen-border" min="0" max="1" step="0.05" value="0.25" style="width:100%;">
                </div>
                <div>
                    <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Border Radius: <strong id="glassgen-radius-val">16px</strong></label>
                    <input type="range" id="glassgen-radius" min="0" max="40" value="16" style="width:100%;">
                </div>
                <div>
                    <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Preview Wallpaper:</label>
                    <select id="glassgen-bg-select" class="custom-select" style="width:100%; padding:0.55rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-card); color:var(--text-color);">
                        <option value="mesh">Vibrant Mesh (Purple/Cyan/Pink)</option>
                        <option value="neon">Cyber Neon Dark</option>
                        <option value="sunset">Sunset Horizon</option>
                    </select>
                </div>
                <div style="margin-top:0.5rem;">
                    <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Generated CSS:</label>
                    <textarea id="glassgen-css-code" readonly style="width:100%; height:110px; font-family:monospace; font-size:0.84rem; line-height:1.4; padding:0.65rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-hover); color:var(--text-color);"></textarea>
                </div>
                <button id="glassgen-copy-btn" class="primary-btn" style="width:100%; padding:0.75rem; font-weight:700; border-radius:8px;">📋 Copy CSS Code</button>
            </div>
        </div>
        <div class="tool-right-col">
            <div class="output-card card" style="padding: 1.5rem; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 420px;">
                <h3 style="margin-bottom:1rem; align-self: flex-start;">✨ Live Glass Card Preview</h3>
                <div id="glassgen-preview-container" style="width:100%; max-width:480px; height:320px; border-radius:18px; padding:2rem; background: linear-gradient(135deg, #ec4899, #8b5cf6, #3b82f6); display:flex; align-items:center; justify-content:center; box-shadow:0 12px 32px rgba(0,0,0,0.25); position:relative; overflow:hidden;">
                    <div style="position:absolute; width:120px; height:120px; border-radius:50%; background:#facc15; top:20px; left:30px; filter:blur(10px);"></div>
                    <div style="position:absolute; width:140px; height:140px; border-radius:50%; background:#06b6d4; bottom:20px; right:30px; filter:blur(10px);"></div>
                    <div id="glassgen-card" style="width:100%; max-width:320px; padding:1.75rem; border-radius:16px; background:rgba(255,255,255,0.18); backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px); border:1px solid rgba(255,255,255,0.25); box-shadow:0 8px 32px rgba(0,0,0,0.2); color:#ffffff; position:relative; z-index:2; text-align:center;">
                        <div style="font-size:2rem; margin-bottom:0.5rem;">💎</div>
                        <h4 style="margin:0 0 0.35rem 0; font-size:1.15rem; font-weight:700;">Glassmorphic Card</h4>
                        <p style="margin:0; font-size:0.85rem; opacity:0.9; line-height:1.5;">Frosted glass effect created with pure CSS backdrop-filter.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <article class="blog-card" style="margin-top: 2rem;">
        <header>
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
                <span class="blog-tag" style="background: rgba(99, 102, 241, 0.15); color: var(--indigo); font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:1px; padding:0.35rem 0.75rem; border-radius:50px;">UI Design</span>
                <span style="font-size:0.8rem; color:var(--text-muted); font-weight:500;">⏱️ 3 min read • Glassmorphism CSS</span>
            </div>
            <h2>Mastering Modern Glassmorphism &amp; Frosted Glass UI in CSS</h2>
            <div style="font-size:0.85rem; color:var(--text-muted); margin-top:0.5rem;">Written by <strong>Rushikesh Wagh</strong> &amp; <strong>Suyash Singh</strong> • Updated: November 2026</div>
        </header>
        <div class="blog-content">
            <p>
                Glassmorphism is a leading modern UI trend characterized by translucent frosted glass panels, subtle border highlights, multi-layered depth, and vibrant blurred backgrounds. Made famous by Apple macOS Big Sur and Windows 11 Fluent Design, it creates a tactile, elevated visual experience.
            </p>
            <p>
                Utilify's <strong>CSS Glassmorphism Generator</strong> allows developers to tweak blur radius, transparency levels, and border specular strokes in real time, outputting lightweight vanilla CSS code ready for any web framework.
            </p>
        </div>
    </article>
</section>`,

  pdfscan: `<section class="panel" id="panel-pdfscan" role="tabpanel" aria-labelledby="sidebar-menu">
    <header class="app-header">
        <div class="logo-area-desktop">
            <span class="logo-icon">🖨️</span>
            <h2>Make PDF Look Scanned – Realistic Document Scanner Simulator</h2>
        </div>
        <p class="tagline">Turn digital PDFs and images into authentic-looking physical scanned documents with simulated paper tilt, copier noise, grayscale jitter, and contrast.</p>
    </header>
    <div class="tool-split-layout">
        <div class="tool-left-col">
            <div class="input-card card" style="padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
                <h3>📥 Document Upload</h3>
                <div class="premium-dropzone" id="pdfscan-dropzone">
                    <span>📁 Click or Drag PDF or Image (JPG/PNG) here</span>
                    <input type="file" id="pdfscan-file" accept="application/pdf,image/png,image/jpeg" style="display:none;">
                </div>
                <div id="pdfscan-meta" style="display:none; font-size:0.88rem; color:var(--text-muted);">
                    File: <strong id="pdfscan-filename" style="color:var(--text-color);"></strong>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                    <div>
                        <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Color Mode:</label>
                        <select id="pdfscan-mode" class="custom-select" style="width:100%; padding:0.55rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-card); color:var(--text-color);">
                            <option value="grayscale" selected>Office Grayscale</option>
                            <option value="bw">Black &amp; White Copier</option>
                            <option value="color">Color Scan</option>
                        </select>
                    </div>
                    <div>
                        <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Scanner Noise:</label>
                        <select id="pdfscan-noise" class="custom-select" style="width:100%; padding:0.55rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-card); color:var(--text-color);">
                            <option value="medium" selected>Medium Noise</option>
                            <option value="low">Subtle Noise</option>
                            <option value="high">Heavy Grain Copier</option>
                        </select>
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                    <div>
                        <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Page Tilt Angle:</label>
                        <select id="pdfscan-tilt" class="custom-select" style="width:100%; padding:0.55rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-card); color:var(--text-color);">
                            <option value="slight-right" selected>Slight Right (+0.8°)</option>
                            <option value="slight-left">Slight Left (-0.8°)</option>
                            <option value="none">Perfect Straight (0°)</option>
                        </select>
                    </div>
                    <div>
                        <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Paper Blur:</label>
                        <select id="pdfscan-blur" class="custom-select" style="width:100%; padding:0.55rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-card); color:var(--text-color);">
                            <option value="slight" selected>Slight Optical Blur</option>
                            <option value="crisp">Crisp Focus</option>
                        </select>
                    </div>
                </div>
                <button id="pdfscan-download-btn" class="primary-btn" disabled style="width:100%; padding:0.85rem; font-size:1rem; font-weight:700; border-radius:10px; display:flex; align-items:center; justify-content:center; gap:0.5rem;">
                    <span>⚡ Process &amp; Download Scanned Document</span>
                </button>
            </div>
        </div>
        <div class="tool-right-col">
            <div class="output-card card" style="padding: 1.5rem; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 380px;">
                <div style="font-size:3rem; margin-bottom:1rem;">🖨️</div>
                <h3 style="margin-bottom:0.5rem;">Scanner Simulation</h3>
                <p style="font-size:0.88rem; color:var(--text-muted); max-width:340px; text-align:center; line-height:1.6;">
                    Upload any digital contract or document to give it an authentic physical photocopied look without printing or using an actual hardware scanner.
                </p>
            </div>
        </div>
    </div>
    <article class="blog-card" style="margin-top: 2rem;">
        <header>
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
                <span class="blog-tag" style="background: rgba(99, 102, 241, 0.15); color: var(--indigo); font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:1px; padding:0.35rem 0.75rem; border-radius:50px;">PDF Utility</span>
                <span style="font-size:0.8rem; color:var(--text-muted); font-weight:500;">⏱️ 3 min read • Look Scanned PDF</span>
            </div>
            <h2>How to Make Digital PDFs Look Scanned Online for Free</h2>
            <div style="font-size:0.85rem; color:var(--text-muted); margin-top:0.5rem;">Written by <strong>Rushikesh Wagh</strong> &amp; <strong>Suyash Singh</strong> • Updated: November 2026</div>
        </header>
        <div class="blog-content">
            <p>
                Many organizations, banks, and academic institutions still require documents to be &ldquo;scanned&rdquo; rather than digitally exported as crisp vector PDFs. Printing documents out simply to scan them back onto a computer wastes paper, ink, and time.
            </p>
            <p>
                Utilify's <strong>Make PDF Look Scanned</strong> simulator adds realistic optical imperfections—such as slight rotation angles, authentic grain noise, and contrast adjustments—all in your local browser RAM without sending your confidential paperwork across the internet.
            </p>
        </div>
    </article>
</section>`,

  keytest: `<section class="panel" id="panel-keytest" role="tabpanel" aria-labelledby="sidebar-menu">
    <header class="app-header">
        <div class="logo-area-desktop">
            <span class="logo-icon">⌨️</span>
            <h2>Keyboard Tester Online – Test Keys, Rollover &amp; Latency</h2>
        </div>
        <p class="tagline">Test mechanical and laptop keyboard keys in real-time. Detect stuck keys, key chattering, N-key rollover, and key codes with instant visual feedback.</p>
    </header>
    <div class="input-card card" style="padding: 1.5rem; margin-bottom: 1.5rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; margin-bottom:1.25rem;">
            <div>
                <span style="font-size:0.9rem; color:var(--text-muted);">Last Key Pressed: </span>
                <strong id="keytest-last-key" style="font-size:1.1rem; color:var(--primary-color);">None</strong>
                <span style="font-size:0.85rem; color:var(--text-muted); margin-left:0.75rem;">Code: <code id="keytest-last-code">-</code></span>
            </div>
            <div style="display:flex; gap:0.75rem;">
                <span style="font-size:0.88rem; color:var(--text-muted); align-self:center;">Keys Tested: <strong id="keytest-tested-count" style="color:var(--text-color);">0</strong></span>
                <button id="keytest-reset-btn" class="secondary-btn" style="padding:0.45rem 1rem; border-radius:8px; font-size:0.85rem;">🔄 Reset Keyboard</button>
            </div>
        </div>
        <!-- Virtual Keyboard Layout -->
        <div id="keytest-board" style="display:flex; flex-direction:column; gap:6px; background:var(--bg-hover); padding:1rem; border-radius:12px; border:1px solid var(--border-color); overflow-x:auto;">
            <!-- Row 1: Function keys -->
            <div class="key-row" style="display:flex; gap:6px;">
                <div class="k-key" data-key="Escape" style="padding:8px 12px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem; font-weight:700;">ESC</div>
                <div style="width:16px;"></div>
                <div class="k-key" data-key="F1" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">F1</div>
                <div class="k-key" data-key="F2" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">F2</div>
                <div class="k-key" data-key="F3" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">F3</div>
                <div class="k-key" data-key="F4" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">F4</div>
                <div style="width:16px;"></div>
                <div class="k-key" data-key="F5" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">F5</div>
                <div class="k-key" data-key="F6" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">F6</div>
                <div class="k-key" data-key="F7" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">F7</div>
                <div class="k-key" data-key="F8" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">F8</div>
                <div style="width:16px;"></div>
                <div class="k-key" data-key="F9" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">F9</div>
                <div class="k-key" data-key="F10" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">F10</div>
                <div class="k-key" data-key="F11" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">F11</div>
                <div class="k-key" data-key="F12" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">F12</div>
            </div>
            <!-- Row 2: Numbers -->
            <div class="key-row" style="display:flex; gap:6px;">
                <div class="k-key" data-key="Backquote" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">~</div>
                <div class="k-key" data-key="Digit1" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">1</div>
                <div class="k-key" data-key="Digit2" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">2</div>
                <div class="k-key" data-key="Digit3" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">3</div>
                <div class="k-key" data-key="Digit4" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">4</div>
                <div class="k-key" data-key="Digit5" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">5</div>
                <div class="k-key" data-key="Digit6" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">6</div>
                <div class="k-key" data-key="Digit7" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">7</div>
                <div class="k-key" data-key="Digit8" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">8</div>
                <div class="k-key" data-key="Digit9" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">9</div>
                <div class="k-key" data-key="Digit0" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">0</div>
                <div class="k-key" data-key="Minus" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">-</div>
                <div class="k-key" data-key="Equal" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">=</div>
                <div class="k-key" data-key="Backspace" style="padding:8px 16px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">BACKSPACE</div>
            </div>
            <!-- Row 3: QWERTY -->
            <div class="key-row" style="display:flex; gap:6px;">
                <div class="k-key" data-key="Tab" style="padding:8px 14px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">TAB</div>
                <div class="k-key" data-key="KeyQ" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">Q</div>
                <div class="k-key" data-key="KeyW" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">W</div>
                <div class="k-key" data-key="KeyE" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">E</div>
                <div class="k-key" data-key="KeyR" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">R</div>
                <div class="k-key" data-key="KeyT" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">T</div>
                <div class="k-key" data-key="KeyY" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">Y</div>
                <div class="k-key" data-key="KeyU" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">U</div>
                <div class="k-key" data-key="KeyI" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">I</div>
                <div class="k-key" data-key="KeyO" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">O</div>
                <div class="k-key" data-key="KeyP" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">P</div>
                <div class="k-key" data-key="BracketLeft" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">[</div>
                <div class="k-key" data-key="BracketRight" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">]</div>
                <div class="k-key" data-key="Backslash" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">\\</div>
            </div>
            <!-- Row 4: ASDF -->
            <div class="key-row" style="display:flex; gap:6px;">
                <div class="k-key" data-key="CapsLock" style="padding:8px 16px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">CAPS</div>
                <div class="k-key" data-key="KeyA" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">A</div>
                <div class="k-key" data-key="KeyS" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">S</div>
                <div class="k-key" data-key="KeyD" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">D</div>
                <div class="k-key" data-key="KeyF" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">F</div>
                <div class="k-key" data-key="KeyG" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">G</div>
                <div class="k-key" data-key="KeyH" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">H</div>
                <div class="k-key" data-key="KeyJ" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">J</div>
                <div class="k-key" data-key="KeyK" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">K</div>
                <div class="k-key" data-key="KeyL" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">L</div>
                <div class="k-key" data-key="Semicolon" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">;</div>
                <div class="k-key" data-key="Quote" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">'</div>
                <div class="k-key" data-key="Enter" style="padding:8px 20px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem; font-weight:700;">ENTER</div>
            </div>
            <!-- Row 5: ZXCV -->
            <div class="key-row" style="display:flex; gap:6px;">
                <div class="k-key" data-key="ShiftLeft" style="padding:8px 20px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">SHIFT</div>
                <div class="k-key" data-key="KeyZ" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">Z</div>
                <div class="k-key" data-key="KeyX" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">X</div>
                <div class="k-key" data-key="KeyC" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">C</div>
                <div class="k-key" data-key="KeyV" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">V</div>
                <div class="k-key" data-key="KeyB" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">B</div>
                <div class="k-key" data-key="KeyN" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">N</div>
                <div class="k-key" data-key="KeyM" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">M</div>
                <div class="k-key" data-key="Comma" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">,</div>
                <div class="k-key" data-key="Period" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">.</div>
                <div class="k-key" data-key="Slash" style="padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">/</div>
                <div class="k-key" data-key="ShiftRight" style="padding:8px 24px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">SHIFT</div>
            </div>
            <!-- Row 6: Space -->
            <div class="key-row" style="display:flex; gap:6px;">
                <div class="k-key" data-key="ControlLeft" style="padding:8px 14px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">CTRL</div>
                <div class="k-key" data-key="AltLeft" style="padding:8px 14px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">ALT</div>
                <div class="k-key" data-key="Space" style="flex:1; padding:8px 10px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem; text-align:center;">SPACEBAR</div>
                <div class="k-key" data-key="AltRight" style="padding:8px 14px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">ALT</div>
                <div class="k-key" data-key="ControlRight" style="padding:8px 14px; border-radius:6px; background:var(--bg-card); border:1px solid var(--border-color); font-size:0.75rem;">CTRL</div>
            </div>
        </div>
    </div>
</section>`,

  cpstest: `<section class="panel" id="panel-cpstest" role="tabpanel" aria-labelledby="sidebar-menu">
    <header class="app-header">
        <div class="logo-area-desktop">
            <span class="logo-icon">⚡</span>
            <h2>CPS Test (Clicks Per Second) – Click Speed Test</h2>
        </div>
        <p class="tagline">Measure your mouse clicking speed with 1s, 5s, and 10s tests. Track clicks per second, jitter clicking records, and earn skill rank badges.</p>
    </header>
    <div class="input-card card" style="padding: 1.75rem; display: flex; flex-direction: column; align-items: center; max-width: 680px; margin: 0 auto;">
        <div style="display:flex; justify-content:center; gap:0.5rem; margin-bottom:1.5rem;">
            <button class="cps-time-btn active filter-pill" data-time="5" style="padding:0.5rem 1.25rem; font-weight:700;">5 Seconds</button>
            <button class="cps-time-btn filter-pill" data-time="1" style="padding:0.5rem 1.25rem; font-weight:700;">1 Second</button>
            <button class="cps-time-btn filter-pill" data-time="10" style="padding:0.5rem 1.25rem; font-weight:700;">10 Seconds</button>
        </div>
        <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap:1rem; width:100%; margin-bottom:1.5rem; text-align:center;">
            <div style="background:var(--bg-hover); padding:1rem; border-radius:10px; border:1px solid var(--border-color);">
                <div style="font-size:0.82rem; color:var(--text-muted); margin-bottom:0.25rem;">Time Left</div>
                <div id="cps-timer" style="font-size:1.75rem; font-weight:800; color:var(--text-color);">5.0s</div>
            </div>
            <div style="background:var(--bg-hover); padding:1rem; border-radius:10px; border:1px solid var(--border-color);">
                <div style="font-size:0.82rem; color:var(--text-muted); margin-bottom:0.25rem;">Total Clicks</div>
                <div id="cps-clicks" style="font-size:1.75rem; font-weight:800; color:var(--indigo);">0</div>
            </div>
            <div style="background:var(--bg-hover); padding:1rem; border-radius:10px; border:1px solid var(--border-color);">
                <div style="font-size:0.82rem; color:var(--text-muted); margin-bottom:0.25rem;">CPS Score</div>
                <div id="cps-score" style="font-size:1.75rem; font-weight:800; color:#10b981;">0.0</div>
            </div>
        </div>
        <!-- Click target area -->
        <div id="cps-pad" style="width:100%; height:200px; border-radius:16px; background:linear-gradient(135deg, rgba(99,102,241,0.15), rgba(168,85,247,0.15)); border:2px dashed var(--indigo); display:flex; flex-direction:column; align-items:center; justify-content:center; cursor:pointer; user-select:none; transition:transform 0.05s ease; box-shadow:0 8px 24px rgba(0,0,0,0.06);">
            <div style="font-size:2.5rem; margin-bottom:0.5rem;">👆</div>
            <div id="cps-pad-text" style="font-size:1.2rem; font-weight:800; color:var(--text-color);">CLICK HERE TO START!</div>
            <div style="font-size:0.85rem; color:var(--text-muted); margin-top:0.25rem;">Click as fast as humanly possible</div>
        </div>
        <div id="cps-result-badge" style="display:none; margin-top:1.5rem; text-align:center;">
            <div style="font-size:1.2rem; font-weight:800; color:var(--text-color);" id="cps-rank-title">Rank: 🐇 Rabbit (Fast!)</div>
            <button id="cps-restart-btn" class="primary-btn" style="margin-top:0.75rem; padding:0.55rem 1.5rem; border-radius:8px;">Restart Test</button>
        </div>
    </div>
</section>`,

  imgascii: `<section class="panel" id="panel-imgascii" role="tabpanel" aria-labelledby="sidebar-menu">
    <header class="app-header">
        <div class="logo-area-desktop">
            <span class="logo-icon">🎨</span>
            <h2>Image to ASCII Art Converter – Text Art Generator</h2>
        </div>
        <p class="tagline">Convert photos and logos into high-resolution ASCII character art. Customize character width, contrast, inverted mode, and copy or download text.</p>
    </header>
    <div class="tool-split-layout">
        <div class="tool-left-col">
            <div class="input-card card" style="padding: 1.5rem; display:flex; flex-direction:column; gap:1rem;">
                <h3>📥 Upload Photo</h3>
                <div class="premium-dropzone" id="imgascii-dropzone">
                    <span>📁 Click or Drag Image (JPG/PNG/WebP) here</span>
                    <input type="file" id="imgascii-file" accept="image/*" style="display:none;">
                </div>
                <div>
                    <label style="display:block; font-size:0.84rem; font-weight:600; margin-bottom:0.35rem;">Output Character Width: <strong id="imgascii-width-val">80 chars</strong></label>
                    <input type="range" id="imgascii-width" min="40" max="140" value="80" style="width:100%;">
                </div>
                <div style="display:flex; gap:1rem;">
                    <label style="display:flex; align-items:center; gap:0.5rem; font-size:0.88rem; cursor:pointer;">
                        <input type="checkbox" id="imgascii-invert"> Invert Dark / Light
                    </label>
                </div>
                <div style="display:flex; gap:0.75rem;">
                    <button id="imgascii-copy-btn" class="primary-btn" style="flex:1; padding:0.75rem; border-radius:8px;">📋 Copy ASCII Text</button>
                    <button id="imgascii-download-btn" class="secondary-btn" style="padding:0.75rem 1rem; border-radius:8px;">💾 Download .TXT</button>
                </div>
            </div>
        </div>
        <div class="tool-right-col">
            <div class="output-card card" style="padding: 1.5rem; display:flex; flex-direction:column; min-height:420px;">
                <h3 style="margin-bottom:0.75rem;">🖼️ ASCII Art Output</h3>
                <pre id="imgascii-output" style="flex:1; font-family:monospace; font-size:6px; line-height:6px; letter-spacing:1px; background:#000; color:#10b981; padding:1rem; border-radius:10px; overflow:auto; max-height:460px; white-space:pre; margin:0;">Upload an image to see ASCII conversion...</pre>
            </div>
        </div>
    </div>
</section>`
};

// Check if code2img is already present in tools-panels.js
if (!content.includes('code2img:')) {
  // Find the closing brace of export const toolPanels = { ... };
  const lastBraceIdx = content.lastIndexOf('};');
  if (lastBraceIdx !== -1) {
    const beforeBrace = content.substring(0, lastBraceIdx).trim();
    const trailing = content.substring(lastBraceIdx);
    
    let toAppend = '';
    for (const [key, val] of Object.entries(panels)) {
      toAppend += `,\n  "${key}": ${JSON.stringify(val)}`;
    }
    
    content = beforeBrace + toAppend + '\n' + trailing;
    fs.writeFileSync(panelsPath, content, 'utf8');
    console.log('✅ Successfully added 8 new panels into lib/tools-panels.js!');
  }
} else {
  console.log('ℹ️ New panels already exist in lib/tools-panels.js');
}
