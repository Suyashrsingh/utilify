const fs = require('fs');
const path = require('path');

// Compile tools dynamically from lib/tools-metadata.js
const metaPath = path.join(__dirname, '../lib/tools-metadata.js');
const metaCode = fs.readFileSync(metaPath, 'utf8');

const cjsCode = metaCode
  .replace(/export const categoryNames =/g, 'const categoryNames =')
  .replace(/export const tools =/g, 'const tools =')
  .replace(/export const toolBySlug =/g, 'const toolBySlug =')
  .replace(/export const toolByKey =/g, 'const toolByKey =')
  .replace(/export const aliases =/g, 'const aliases =')
  .replace(/export const allSlugs =/g, 'const allSlugs =')
  .replace(/export function getToolConfig[\s\S]*$/, '') + '\nmodule.exports = { tools };';

const m = new module.constructor();
m._compile(cjsCode, 'lib/tools-metadata.js');
const { tools } = m.exports;

const ardManifest = {
  "$schema": "https://agentresource.discovery/schema/v1.json",
  "version": "1.0",
  "platform": "Utilify",
  "canonical_url": "https://utilify.co.in",
  "llms_txt": "https://utilify.co.in/llms.txt",
  "publisher": {
    "name": "Suyash Singh & Rushikesh Wagh",
    "url": "https://utilify.co.in/about"
  },
  "entries": tools.map(tool => ({
    "identifier": `urn:air:utilify.co.in:tools:${tool.slug}`,
    "displayName": tool.name,
    "type": "text/html",
    "url": `https://utilify.co.in/tools/${tool.slug}/`,
    "description": tool.description,
    "representativeQueries": tool.queries || [tool.name.toLowerCase()],
    "tags": [tool.category, tool.slug, "utility", "client-side", "offline-first", "wasm"]
  }))
};

const jsonStr = JSON.stringify(ardManifest, null, 2);

function safeWrite(filePath, data) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, data, 'utf8');
}

safeWrite(path.join(__dirname, '..', 'public', '.well-known', 'ard.json'), jsonStr);
safeWrite(path.join(__dirname, '..', '.well-known', 'ard.json'), jsonStr);

console.log(`[ARD Generator] Successfully generated valid ARD Manifest with ${tools.length} entries!`);
