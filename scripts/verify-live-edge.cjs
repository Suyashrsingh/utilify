const https = require('https');

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ statusCode: res.statusCode, data }));
    }).on('error', reject);
  });
}

async function verifyLive() {
  const urls = [
    'https://utilify.co.in/',
    'https://utilify.co.in/about/',
    'https://utilify.co.in/tools/sign-pdf/',
    'https://utilify.co.in/tools/image-to-pdf/'
  ];

  for (const url of urls) {
    console.log(`\nChecking: ${url}`);
    try {
      const { statusCode, data } = await fetchUrl(url);
      console.log(`Status: ${statusCode}`);

      // Title
      const titleM = data.match(/<title>([^<]*)<\/title>/i);
      console.log('Title (' + (titleM ? titleM[1].length : 0) + '):', titleM ? titleM[1] : 'NOT FOUND');

      // Desc
      const descM = data.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i) ||
                    data.match(/<meta\s+content=["']([^"']*)["']\s+name=["']description["']/i);
      console.log('Desc (' + (descM ? descM[1].length : 0) + '):', descM ? descM[1] : 'NOT FOUND');

      // Kw
      const kwM = data.match(/<meta\s+name=["']keywords["']\s+content=["']([^"']*)["']/i) ||
                  data.match(/<meta\s+content=["']([^"']*)["']\s+name=["']keywords["']/i);
      console.log('Kw (' + (kwM ? kwM[1].length : 0) + '):', kwM ? kwM[1] : 'NOT FOUND');

      // Hreflang
      const hreflangs = [];
      const reg = /<link\s+[^>]*rel=["']alternate["'][^>]*hreflang=["']([^"']*)["'][^>]*href=["']([^"']*)["']/gi;
      let m;
      while ((m = reg.exec(data)) !== null) hreflangs.push(m[1]);
      console.log('Hreflangs:', hreflangs);
    } catch (err) {
      console.error('Error fetching', url, err.message);
    }
  }
}

verifyLive();
