import fs from 'node:fs';
import path from 'node:path';

/**
 * Generates dist/404.html from dist/index.html with noindex metadata so
 * Vercel can return a true HTTP 404 status on unknown paths while mounting
 * the interactive React 404 page.
 */
const distDir = path.resolve(process.cwd(), 'dist');
const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const notFoundHtml = indexHtml.replace(
  /<title>.*?<\/title>/i,
  '<title>Entry not found | D. Harikesavan</title>\n    <meta name="robots" content="noindex" />'
);

fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');
console.log('Generated dist/404.html.');
