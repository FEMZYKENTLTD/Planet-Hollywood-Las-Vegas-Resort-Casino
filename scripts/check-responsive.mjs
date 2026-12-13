import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const stylesheet = await readFile(resolve('src/styles.css'), 'utf8');
const header = await readFile(resolve('src/components/Header.tsx'), 'utf8');
const htmlFiles = ['index.html', 'stay/index.html', 'resort/index.html', 'photos/index.html', 'visit/index.html'];
const errors = [];

for (const file of htmlFiles) {
  const html = await readFile(resolve(file), 'utf8');
  if (!/<meta name="viewport" content="width=device-width, initial-scale=1\.0"\s*\/>/.test(html)) errors.push(`Viewport metadata missing from ${file}`);
}

for (const width of ['1050px', '880px', '700px', '480px']) {
  if (!stylesheet.includes(`@media (max-width: ${width})`)) errors.push(`Responsive breakpoint ${width} is missing`);
}
if (!stylesheet.includes('@media (prefers-reduced-motion: reduce)')) errors.push('Reduced-motion support is missing');
if (!stylesheet.includes('grid-template-columns: 1fr 1fr')) errors.push('Two-column narrow-screen layouts were not found');
if (!header.includes('aria-expanded={menuOpen}')) errors.push('Responsive menu does not expose its expanded state');
if (!header.includes('aria-controls="primary-navigation"')) errors.push('Responsive menu button is not associated with the navigation');

if (errors.length) {
  console.error('Responsive structure check failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Responsive structure check passed: ${htmlFiles.length} viewport declarations, four narrow-screen breakpoints, reduced motion, and an accessible mobile-menu contract.`);
}
