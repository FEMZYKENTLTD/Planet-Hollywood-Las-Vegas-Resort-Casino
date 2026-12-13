import { readFile, readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const root = process.cwd();
const canonicalRoot = 'https://femzykentltd.github.io/Planet-Hollywood-Las-Vegas-Resort-Casino/';
const pages = JSON.parse(await readFile(resolve(root, 'src/data/site-pages.json'), 'utf8'));
const errors = [];

for (const page of pages) {
  const relativeFile = page.slug ? `${page.slug}/index.html` : 'index.html';
  const html = await readFile(resolve(root, relativeFile), 'utf8').catch(() => '');
  if (!html) {
    errors.push(`Missing page shell: ${relativeFile}`);
    continue;
  }
  if (!/<title>[^<]+<\/title>/i.test(html)) errors.push(`Missing title metadata: ${relativeFile}`);
  if (!/<meta name="description" content="[^"]+"\s*\/>/i.test(html)) errors.push(`Missing description metadata: ${relativeFile}`);
  const expectedUrl = page.slug ? `${canonicalRoot}${page.slug}/` : canonicalRoot;
  if (!html.includes(`<link rel="canonical" href="${expectedUrl}"`)) errors.push(`Incorrect or missing canonical URL: ${relativeFile}`);
  if (!html.includes('src="/src/main.tsx"')) errors.push(`Missing app entry point: ${relativeFile}`);
}

const sitemap = await readFile(resolve(root, 'public/sitemap.xml'), 'utf8');
for (const page of pages) {
  const expectedUrl = page.slug ? `${canonicalRoot}${page.slug}/` : canonicalRoot;
  if (!sitemap.includes(`<loc>${expectedUrl}</loc>`)) errors.push(`Missing sitemap URL for ${page.slug || 'overview'}`);
}

const robots = await readFile(resolve(root, 'public/robots.txt'), 'utf8');
if (!robots.includes(`${canonicalRoot}sitemap.xml`)) errors.push('robots.txt does not point to the sitemap');

const appSource = await readFile(resolve(root, 'src/app/App.tsx'), 'utf8');
for (const page of pages) {
  if (page.slug && !appSource.includes(`'${page.slug}'`)) errors.push(`Route is not handled by App.tsx: ${page.slug}`);
}

const sourceFiles = await listSourceFiles(resolve(root, 'src'));
for (const file of sourceFiles) {
  const content = await readFile(file, 'utf8');
  if (/https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?/i.test(content)) errors.push(`Browser-facing source contains a localhost URL: ${file.replace(`${root}/`, '')}`);
}

if (errors.length) {
  console.error('Link and metadata check failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Link and metadata check passed: ${pages.length} page shells, canonical URLs, sitemap entries, and source routes verified.`);
}

async function listSourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return listSourceFiles(path);
    return /\.(?:ts|tsx|css)$/.test(entry.name) ? [path] : [];
  }));
  return nested.flat();
}
