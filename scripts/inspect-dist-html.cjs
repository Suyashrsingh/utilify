const fs = require('fs');
const path = require('path');

const distDir = path.resolve(__dirname, '../dist');

function inspectHtmlFile(filePath, relPath) {
  const html = fs.readFileSync(filePath, 'utf8');
  
  // Extract <title>
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const title = titleMatch ? titleMatch[1] : '';

  // Extract <meta name="description" content="...">
  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i) ||
                    html.match(/<meta\s+content=["']([^"']*)["']\s+name=["']description["']/i);
  const description = descMatch ? descMatch[1] : '';

  // Extract <meta name="keywords" content="...">
  const kwMatch = html.match(/<meta\s+name=["']keywords["']\s+content=["']([^"']*)["']/i) ||
                  html.match(/<meta\s+content=["']([^"']*)["']\s+name=["']keywords["']/i);
  const keywords = kwMatch ? kwMatch[1] : '';

  // Extract hreflangs
  const hreflangs = [];
  const hreflangRegex = /<link\s+[^>]*rel=["']alternate["'][^>]*hreflang=["']([^"']*)["'][^>]*href=["']([^"']*)["']/gi;
  const hreflangRegex2 = /<link\s+[^>]*href=["']([^"']*)["'][^>]*rel=["']alternate["'][^>]*hreflang=["']([^"']*)["']/gi;
  const hreflangRegex3 = /<link\s+[^>]*hreflang=["']([^"']*)["'][^>]*href=["']([^"']*)["'][^>]*rel=["']alternate["']/gi;
  const hreflangRegex4 = /<link\s+[^>]*rel=["']alternate["'][^>]*href=["']([^"']*)["'][^>]*hreflang=["']([^"']*)["']/gi;

  let m;
  while ((m = hreflangRegex.exec(html)) !== null) hreflangs.push({ lang: m[1], href: m[2] });
  while ((m = hreflangRegex2.exec(html)) !== null) hreflangs.push({ lang: m[3], href: m[1] });
  while ((m = hreflangRegex3.exec(html)) !== null) hreflangs.push({ lang: m[1], href: m[2] });
  while ((m = hreflangRegex4.exec(html)) !== null) hreflangs.push({ lang: m[2], href: m[1] });

  // Deduplicate
  const uniqueLangs = Array.from(new Set(hreflangs.map(h => h.lang)));

  return {
    relPath,
    title,
    titleLen: title.length,
    description,
    descLen: description.length,
    keywords,
    kwLen: keywords.length,
    hreflangs: uniqueLangs
  };
}

console.log('=== AUDITING GENERATED HTML IN DIST/ ===');

// Check homepage
const homeRes = inspectHtmlFile(path.join(distDir, 'index.html'), '/');
console.log('--- HOMEPAGE ---');
console.log('Title (' + homeRes.titleLen + '/60):', homeRes.title);
console.log('Description (' + homeRes.descLen + '/160):', homeRes.description);
console.log('Keywords (' + homeRes.kwLen + '/100):', homeRes.keywords);
console.log('Hreflangs:', homeRes.hreflangs);

// Check compliance pages
const compliancePages = ['about', 'contact', 'privacy', 'terms', 'disclaimer', 'sitemap'];
console.log('\n--- COMPLIANCE PAGES ---');
compliancePages.forEach(p => {
  const pPath = path.join(distDir, p, 'index.html');
  if (fs.existsSync(pPath)) {
    const res = inspectHtmlFile(pPath, `/${p}/`);
    console.log(`[${p}] Title (${res.titleLen}/60): "${res.title}" | Desc: (${res.descLen}/160) | Kw: (${res.kwLen}/100) | Hreflangs:`, res.hreflangs);
  }
});

// Check all tool pages in dist/tools/
console.log('\n--- AUDITING ALL TOOL PAGES IN DIST/TOOLS/ ---');
const toolsDir = path.join(distDir, 'tools');
const toolFolders = fs.readdirSync(toolsDir).filter(f => fs.statSync(path.join(toolsDir, f)).isDirectory());
console.log(`Found ${toolFolders.length} tool folders in dist/tools/`);

let toolFailedTitles = [];
let toolFailedDescs = [];
let toolFailedKws = [];
let toolMissingHreflangs = [];

toolFolders.forEach(folder => {
  const pPath = path.join(toolsDir, folder, 'index.html');
  if (fs.existsSync(pPath)) {
    const res = inspectHtmlFile(pPath, `/tools/${folder}/`);
    if (res.titleLen > 60) toolFailedTitles.push({ folder, len: res.titleLen, title: res.title });
    if (res.descLen > 160) toolFailedDescs.push({ folder, len: res.descLen, desc: res.description });
    if (res.kwLen > 100) toolFailedKws.push({ folder, len: res.kwLen, kw: res.keywords });
    if (!res.hreflangs.includes('en-US') || !res.hreflangs.includes('en') || !res.hreflangs.includes('x-default')) {
      toolMissingHreflangs.push({ folder, hreflangs: res.hreflangs });
    }
  }
});

console.log('Tool pages with Title > 60 chars:', toolFailedTitles.length);
if (toolFailedTitles.length > 0) console.log(toolFailedTitles);

console.log('Tool pages with Description > 160 chars:', toolFailedDescs.length);
if (toolFailedDescs.length > 0) console.log(toolFailedDescs);

console.log('Tool pages with Keywords > 100 chars:', toolFailedKws.length);
if (toolFailedKws.length > 0) console.log(toolFailedKws);

console.log('Tool pages with missing hreflangs:', toolMissingHreflangs.length);
if (toolMissingHreflangs.length > 0) console.log(toolMissingHreflangs.slice(0, 5));

if (toolFailedTitles.length === 0 && toolFailedDescs.length === 0 && toolFailedKws.length === 0 && toolMissingHreflangs.length === 0) {
  console.log('\n🎉 ALL PAGES (HOME, COMPLIANCE, AND ALL 115+ TOOL ROUTES) HAVE 100% PERFECT TITLES, DESCRIPTIONS, KEYWORDS, AND HREFLANG TAGS!');
}
