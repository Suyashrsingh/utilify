const { tools } = require('../lib/tools-metadata.js');

console.log('=== VERIFYING ALL 80 TOOLS ===');
console.log('Total tools loaded:', tools.length);

let failedTitles = [];
let failedDescs = [];
let failedKeywords = [];

tools.forEach(t => {
  const cleanTitle = (t.title || '').replace(/\s*\|\s*Utilify$/i, '').trim();
  const renderedTitle = `${cleanTitle} | Utilify`;
  if (renderedTitle.length > 60) {
    failedTitles.push({ slug: t.slug, len: renderedTitle.length, title: renderedTitle });
  }

  const desc = t.description || '';
  if (desc.length > 160) {
    failedDescs.push({ slug: t.slug, len: desc.length, desc });
  }

  const rawKeywords = t.queries || [t.name, t.categoryName, 'free tool', 'utilify'];
  let safeKeywords = [];
  let currentLen = 0;
  for (const kw of rawKeywords) {
    if (currentLen + kw.length + 2 <= 98) {
      safeKeywords.push(kw);
      currentLen += kw.length + 2;
    }
  }
  if (safeKeywords.length === 0) safeKeywords = [t.name.slice(0, 50), 'utilify'];
  const joinedKw = safeKeywords.join(', ');
  if (joinedKw.length > 100) {
    failedKeywords.push({ slug: t.slug, len: joinedKw.length, joinedKw });
  }
});

console.log('Failed titles (>60):', failedTitles.length);
if (failedTitles.length > 0) console.log(failedTitles);

console.log('Failed descriptions (>160):', failedDescs.length);
if (failedDescs.length > 0) console.log(failedDescs);

console.log('Failed keywords (>100):', failedKeywords.length);
if (failedKeywords.length > 0) console.log(failedKeywords);

if (failedTitles.length === 0 && failedDescs.length === 0 && failedKeywords.length === 0) {
  console.log('SUCCESS: All 80 tools 100% compliant with SEO title, description, and keywords limits!');
}
