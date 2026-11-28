const fs = require('fs');
const path = require('path');

const appJsPath = path.join(__dirname, '../app.js');
const appJs = fs.readFileSync(appJsPath, 'utf8');

const safeProxyHeader = `// Utilify Client Tool Engine with Safe DOM Proxy for Next.js isolated routes
(function() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  // Safe DOM Element Proxy for non-rendered tools
  const realGetElementById = document.getElementById.bind(document);
  const dummyTarget = document.createElement("div");
  const noopProxy = new Proxy(dummyTarget, {
    get(target, prop) {
      if (prop === 'addEventListener' || prop === 'removeEventListener') return () => {};
      if (prop === 'classList') return { add: ()=>{}, remove: ()=>{}, contains: ()=>false, toggle: ()=>{} };
      if (prop === 'style') return {};
      if (prop === 'dataset') return {};
      if (prop === 'setAttribute' || prop === 'removeAttribute' || prop === 'getAttribute') return () => null;
      if (prop === 'querySelectorAll' || prop === 'getElementsByTagName') return () => [];
      if (prop === 'querySelector') return () => null;
      if (prop === 'appendChild' || prop === 'removeChild' || prop === 'replaceChild') return () => {};
      if (prop === 'value') return '';
      if (prop === 'textContent' || prop === 'innerHTML') return '';
      return undefined;
    },
    set() { return true; }
  });

  document.getElementById = function(id) {
    const el = realGetElementById(id);
    if (el) return el;
    return noopProxy;
  };
})();
`;

const engineContent = safeProxyHeader + '\n\n' + appJs;
fs.writeFileSync(path.join(__dirname, '../public/engine.js'), engineContent, 'utf8');
console.log('✅ public/engine.js generated successfully! Size:', engineContent.length);
