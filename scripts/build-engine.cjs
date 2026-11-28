const fs = require('fs');
const path = require('path');

const appJsPath = path.join(__dirname, '../app.js');
const appJs = fs.readFileSync(appJsPath, 'utf8');

const safeProxyHeader = `// Utilify Client Tool Engine with Bulletproof DOM Proxy for Next.js isolated routes
(function() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const realGetElementById = document.getElementById.bind(document);

  function createNoopProxy() {
    const dummy = document.createElement("div");
    const safeStyle = new Proxy({}, {
      get: () => "",
      set: () => true
    });
    const safeClassList = {
      add: () => {},
      remove: () => {},
      toggle: () => false,
      contains: () => false
    };
    const safeContext = {
      fillRect: () => {},
      clearRect: () => {},
      drawImage: () => {},
      beginPath: () => {},
      closePath: () => {},
      stroke: () => {},
      fill: () => {},
      arc: () => {},
      moveTo: () => {},
      lineTo: () => {},
      scale: () => {},
      rotate: () => {},
      translate: () => {},
      save: () => {},
      restore: () => {},
      measureText: () => ({ width: 0 }),
      getImageData: () => ({ data: [] }),
      putImageData: () => {},
      createImageData: () => ({ data: [] }),
      createLinearGradient: () => ({ addColorStop: () => {} })
    };

    const noopProxy = new Proxy(dummy, {
      get(target, prop) {
        if (prop === 'addEventListener' || prop === 'removeEventListener') return () => {};
        if (prop === 'classList') return safeClassList;
        if (prop === 'style') return safeStyle;
        if (prop === 'dataset') return {};
        if (prop === 'value') return '';
        if (prop === 'textContent' || prop === 'innerHTML' || prop === 'innerText') return '';
        if (prop === 'checked' || prop === 'disabled') return false;
        if (prop === 'files') return [];
        if (prop === 'width' || prop === 'height') return 0;
        if (prop === 'getContext') return () => safeContext;
        if (prop === 'getBoundingClientRect') return () => ({ top: 0, left: 0, width: 0, height: 0, bottom: 0, right: 0 });
        if (prop === 'querySelectorAll' || prop === 'getElementsByTagName') return () => [];
        if (prop === 'querySelector') return () => null;
        if (prop === 'closest' || prop === 'parentElement' || prop === 'parentNode') return () => noopProxy;
        if (prop === 'toDataURL') return () => 'data:image/png;base64,';
        if (prop === 'focus' || prop === 'blur' || prop === 'click' || prop === 'select' || prop === 'reset') return () => {};
        if (prop === 'setAttribute' || prop === 'removeAttribute') return () => {};
        if (prop === 'getAttribute') return () => null;
        if (prop === 'appendChild' || prop === 'removeChild' || prop === 'replaceChild') return () => {};
        if (prop === 'scrollIntoView') return () => {};
        
        // Safe fallback for chained methods
        return (...args) => noopProxy;
      },
      set() { return true; }
    });

    return noopProxy;
  }

  const globalNoop = createNoopProxy();

  document.getElementById = function(id) {
    const el = realGetElementById(id);
    if (el) return el;
    return globalNoop;
  };
})();
`;

const engineContent = safeProxyHeader + '\n\n' + appJs;
fs.writeFileSync(path.join(__dirname, '../public/engine.js'), engineContent, 'utf8');
console.log('✅ public/engine.js generated successfully! Size:', engineContent.length);
