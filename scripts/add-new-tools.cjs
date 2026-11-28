const fs = require('fs');
const path = require('path');

const metadataPath = path.join(__dirname, '../lib/tools-metadata.js');
let content = fs.readFileSync(metadataPath, 'utf8');

const newTools = [
  {
    slug: "code-to-image-converter",
    toolKey: "code2img",
    panelKey: "code2img",
    name: "Code to Image Converter",
    title: "Code to Image Converter – Beautiful Syntax Code Snippets | Utilify",
    description: "Convert source code snippets into beautiful, shareable image graphics with macOS window controls, customizable gradients, themes, and high-res PNG export.",
    category: "developer",
    categoryName: "Developer & DevOps",
    icon: "💻",
    queries: [
      "code to image converter",
      "carbon code to image",
      "create image from code",
      "source code screenshot generator"
    ],
    howTo: {
      name: "How to Convert Code to Beautiful Images Online Free",
      description: "Paste your code snippet, choose a syntax language, theme, and gradient background, then export as a crisp PNG image.",
      steps: [
        { name: "Paste Code Snippet", text: "Type or paste your source code into the editor workspace." },
        { name: "Select Theme & Background", text: "Pick your favorite syntax theme, gradient wallpaper, and window styling." },
        { name: "Export High-Res PNG", text: "Click 'Download Code Image' to save a retina-grade graphic locally." }
      ]
    }
  },
  {
    slug: "tweet-to-image-converter",
    toolKey: "tweet2img",
    panelKey: "tweet2img",
    name: "Tweet to Image Converter",
    title: "Tweet to Image Converter – Mockup Twitter / X Posts | Utilify",
    description: "Generate realistic, high-resolution Twitter / X post mockups with custom avatar, verified badge, retweets, and likes. Export as crisp PNG.",
    category: "creator",
    categoryName: "Social & Creator",
    icon: "🐦",
    queries: [
      "tweet to image converter",
      "fake tweet generator",
      "twitter post mockup maker",
      "tweet screenshot generator"
    ],
    howTo: {
      name: "How to Convert Tweets to High-Res Images Online Free",
      description: "Customize tweet text, user handle, profile picture, metrics, and theme to generate a pristine social card image.",
      steps: [
        { name: "Enter Tweet Details", text: "Customize the user display name, @handle, avatar, and post text." },
        { name: "Adjust Metrics & Theme", text: "Set timestamp, retweet/like counts, and toggle dark, dim, or light mode." },
        { name: "Download Image", text: "Export the tweet card as a high-resolution PNG ready for presentations or social sharing." }
      ]
    }
  },
  {
    slug: "bionic-reading-converter",
    toolKey: "bionic",
    panelKey: "bionic",
    name: "Bionic Reading Converter",
    title: "Bionic Reading Converter – Speed Read Articles & Books 3x Faster | Utilify",
    description: "Convert plain text into Bionic Reading format by bolding fixation points of words to guide your eyes and dramatically increase comprehension speed.",
    category: "text",
    categoryName: "Text & Content",
    icon: "📖",
    queries: [
      "bionic reading converter",
      "speed reading text converter",
      "bold first letters speed read",
      "fast reading text generator"
    ],
    howTo: {
      name: "How to Convert Text to Bionic Reading Online Free",
      description: "Paste any book excerpt, article, or study notes to instantly generate optimized bionic reading text.",
      steps: [
        { name: "Paste Plain Text", text: "Paste your article, book chapter, or document text into the input field." },
        { name: "Adjust Fixation Level", text: "Choose how many letters per word get bolded using the interactive slider." },
        { name: "Read or Copy Text", text: "Read directly in the distraction-free viewer or copy formatted text to your clipboard." }
      ]
    }
  },
  {
    slug: "css-glassmorphism-generator",
    toolKey: "glassgen",
    panelKey: "glassgen",
    name: "CSS Glassmorphism Generator",
    title: "CSS Glassmorphism Generator – Interactive Frosted Glass UI | Utilify",
    description: "Design modern frosted glass UI cards with real-time blur, transparency, border, and specular highlight controls. Copy production-ready CSS with 1 click.",
    category: "css",
    categoryName: "CSS & Design",
    icon: "🪟",
    queries: [
      "css glassmorphism generator",
      "frosted glass css generator",
      "backdrop filter blur css maker",
      "glass effect generator"
    ],
    howTo: {
      name: "How to Generate CSS Glassmorphism Code Online Free",
      description: "Adjust sliders for backdrop-filter blur, opacity, border, and shadows, then copy cross-browser CSS code.",
      steps: [
        { name: "Adjust Glass Sliders", text: "Modify blur radius, background opacity, border stroke, and border radius." },
        { name: "Preview with Wallpaper", text: "Switch preview background gradients to verify contrast and glass sheen." },
        { name: "Copy CSS Code", text: "Click 'Copy CSS' to paste standard vanilla CSS into your project." }
      ]
    }
  },
  {
    slug: "make-pdf-look-scanned",
    toolKey: "pdfscan",
    panelKey: "pdfscan",
    name: "Make PDF Look Scanned",
    title: "Make PDF Look Scanned – Realistic Document Scanner Simulator | Utilify",
    description: "Turn digital PDFs and images into authentic-looking physical scanned documents with simulated paper tilt, copier noise, grayscale jitter, and contrast.",
    category: "pdf",
    categoryName: "PDF & Documents",
    icon: "🖨️",
    queries: [
      "make pdf look scanned",
      "look scanned pdf generator",
      "add scan effect to pdf",
      "fake scanned document generator"
    ],
    howTo: {
      name: "How to Make a PDF Look Scanned Online Free",
      description: "Upload any clean digital PDF or image, apply scanner artifacts, and download a realistic scanned PDF without server uploads.",
      steps: [
        { name: "Upload Document", text: "Drop your PDF file or image into the local browser scanner workspace." },
        { name: "Configure Scanner Effects", text: "Select noise intensity, paper tilt angle, and color/grayscale mode." },
        { name: "Download Scanned PDF", text: "Process 100% in RAM and download your authentic scanned document." }
      ]
    }
  },
  {
    slug: "keyboard-tester",
    toolKey: "keytest",
    panelKey: "keytest",
    name: "Keyboard Tester Online",
    title: "Keyboard Tester Online – Test Keys, Rollover & Latency Free | Utilify",
    description: "Test mechanical and laptop keyboard keys in real-time. Detect stuck keys, key chattering, N-key rollover, and key codes with instant visual feedback.",
    category: "developer",
    categoryName: "Developer & DevOps",
    icon: "⌨️",
    queries: [
      "keyboard tester online",
      "test keyboard keys",
      "mechanical keyboard test",
      "keyboard rollover tester"
    ],
    howTo: {
      name: "How to Test Keyboard Keys Online Free",
      description: "Press keys on your physical keyboard to see them light up on the virtual keyboard layout.",
      steps: [
        { name: "Press Any Key", text: "Press keys on your keyboard; the virtual layout instantly lights up upon detection." },
        { name: "Check Key Codes & Rollover", text: "View exact JavaScript keyCodes, event names, and verify simultaneous key presses." },
        { name: "Reset or Export Log", text: "Click 'Reset Test' to clear tested keys or verify specific key combinations." }
      ]
    }
  },
  {
    slug: "cps-test",
    toolKey: "cpstest",
    panelKey: "cpstest",
    name: "CPS Test (Clicks Per Second)",
    title: "CPS Test – Clicks Per Second Speed & Reaction Test | Utilify",
    description: "Measure your mouse clicking speed with 1s, 5s, and 10s tests. Track clicks per second, jitter clicking records, and earn skill rank badges.",
    category: "creator",
    categoryName: "Social & Creator",
    icon: "⚡",
    queries: [
      "cps test online",
      "clicks per second test",
      "mouse click speed test",
      "jitter click test"
    ],
    howTo: {
      name: "How to Test Clicks Per Second (CPS) Online Free",
      description: "Click the target area as fast as possible within the timer limit to calculate your CPS score.",
      steps: [
        { name: "Choose Time Mode", text: "Select test duration (1 second, 5 seconds, or 10 seconds)." },
        { name: "Click Rapidly", text: "Click inside the target pad as fast as possible until the countdown timer ends." },
        { name: "View CPS Rank", text: "Review your clicks per second score, accuracy, and tier ranking badge." }
      ]
    }
  },
  {
    slug: "image-to-ascii-art",
    toolKey: "imgascii",
    panelKey: "imgascii",
    name: "Image to ASCII Art Converter",
    title: "Image to ASCII Art Converter – Text Art Generator | Utilify",
    description: "Convert photos and logos into high-resolution ASCII character art. Customize character width, contrast, inverted mode, and copy or download text.",
    category: "image",
    categoryName: "Image Converters",
    icon: "🎨",
    queries: [
      "image to ascii art converter",
      "picture to text art generator",
      "photo to ascii converter",
      "ascii art maker"
    ],
    howTo: {
      name: "How to Convert an Image to ASCII Art Online Free",
      description: "Upload any JPG, PNG, or WebP photo to convert it into pure ASCII text characters.",
      steps: [
        { name: "Upload Image", text: "Drag and drop your image into the client-side canvas converter." },
        { name: "Adjust Character Density", text: "Tune the output character width, contrast, and brightness inversion." },
        { name: "Copy or Download", text: "Copy the ASCII text directly to your clipboard or download as a .txt file." }
      ]
    }
  }
];

const newAliases = [
  { slug: "code-to-img", targetSlug: "code-to-image-converter", title: "Code to Image Generator Free | Utilify" },
  { slug: "carbon-code-to-image", targetSlug: "code-to-image-converter", title: "Carbon Code to Image Generator | Utilify" },
  { slug: "fake-tweet-generator", targetSlug: "tweet-to-image-converter", title: "Fake Tweet Generator Online | Utilify" },
  { slug: "tweet-mockup-generator", targetSlug: "tweet-to-image-converter", title: "Tweet Mockup Generator Online | Utilify" },
  { slug: "bionic-reading", targetSlug: "bionic-reading-converter", title: "Bionic Reading Converter Online | Utilify" },
  { slug: "glassmorphism-generator", targetSlug: "css-glassmorphism-generator", title: "Glassmorphism CSS Generator | Utilify" },
  { slug: "scanned-pdf-generator", targetSlug: "make-pdf-look-scanned", title: "Scanned PDF Generator Online Free | Utilify" },
  { slug: "key-tester", targetSlug: "keyboard-tester", title: "Keyboard Key Tester Online | Utilify" },
  { slug: "click-speed-test", targetSlug: "cps-test", title: "Click Speed Test – Test Clicks Per Second | Utilify" },
  { slug: "ascii-art-generator", targetSlug: "image-to-ascii-art", title: "ASCII Art Generator from Image | Utilify" }
];

// Check if already inserted
if (!content.includes('code-to-image-converter')) {
  // Insert new tools into tools array right before '];\n\nexport const toolBySlug'
  const toolsSplit = content.split('export const toolBySlug');
  if (toolsSplit.length === 2) {
    const toolsPart = toolsSplit[0].trim();
    const lastBracketIdx = toolsPart.lastIndexOf(']');
    const beforeBracket = toolsPart.substring(0, lastBracketIdx).trim();
    
    const formattedTools = newTools.map(t => JSON.stringify(t, null, 2)).join(',\n');
    const updatedToolsPart = beforeBracket + ',\n' + formattedTools + '\n];\n\n';
    
    // Now also add newAliases into aliases array
    let remaining = 'export const toolBySlug' + toolsSplit[1];
    const aliasesSplit = remaining.split('export const allSlugs');
    if (aliasesSplit.length === 2) {
      const aliasPart = aliasesSplit[0].trim();
      const lastAliasBracket = aliasPart.lastIndexOf(']');
      const beforeAliasBracket = aliasPart.substring(0, lastAliasBracket).trim();
      
      const formattedAliases = newAliases.map(a => JSON.stringify(a, null, 2)).join(',\n');
      const updatedAliasPart = beforeAliasBracket + ',\n' + formattedAliases + '\n];\n\n';
      
      content = updatedToolsPart + updatedAliasPart + 'export const allSlugs' + aliasesSplit[1];
      fs.writeFileSync(metadataPath, content, 'utf8');
      console.log('✅ Successfully added 8 new tools and 10 aliases to lib/tools-metadata.js!');
    }
  }
} else {
  console.log('ℹ️ New tools already present in lib/tools-metadata.js');
}
