import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

async function prerender() {
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    root,
  });

  try {
    const { render } = await vite.ssrLoadModule('/src/entry-server.tsx');
    const appHtml = render();

    const indexPath = path.resolve(root, 'dist/index.html');
    if (!fs.existsSync(indexPath)) {
      throw new Error(`dist/index.html not found at ${indexPath}`);
    }

    let template = fs.readFileSync(indexPath, 'utf-8');

    if (!template.includes('<div id="root"></div>')) {
      // Also check if there's any whitespace inside <div id="root">
      template = template.replace(/<div id="root">\s*<\/div>/, '<div id="root"></div>');
    }


    // FAQ single source: inject FAQPage schema from src/data/faqs.json
    const faqs = JSON.parse(fs.readFileSync(path.resolve(root, 'src/data/faqs.json'), 'utf-8'));
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': 'https://amazon-hike.com/chapter04/#faq',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    };
    let html = template.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`
    );
    html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(faqSchema)}</script></head>`);
    // Guards: fail build if search-intent phrases or FAQ sync missing
    const phrases = ['登山天氣判讀','登山氣象判讀','登山天氣怎麼看','登山天氣預報','爬山天氣','Windy 怎麼看','登山下雨怎麼辦'];
    for (const ph of phrases) if (!html.includes(ph)) throw new Error(`prerender guard: missing phrase ${ph}`);
    const synCount = html.split('登山氣象判讀').length - 1;
    if (synCount !== 1) throw new Error(`prerender guard: 登山氣象判讀 synonym count ${synCount} != 1`);
    if (faqs.length !== 10) throw new Error(`prerender guard: FAQ count ${faqs.length} != 10`);
    for (const f of faqs) {
      const n = html.split(f.q).length - 1;
      if (n < 2) throw new Error(`prerender guard: FAQ not in both visible+schema: ${f.q}`);
    }
    if (html.includes('Frequently Asked Questions')) throw new Error('prerender guard: duplicate footer FAQ');

    fs.writeFileSync(indexPath, html, 'utf-8');
    console.log('✓ Successfully pre-rendered dist/index.html with SSR content.');
  } finally {
    await vite.close();
  }
}

prerender().catch((err) => {
  console.error('Error during prerender:', err);
  process.exit(1);
});
