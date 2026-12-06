import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const { homepage, version } = JSON.parse(await readFile(new URL('package.json', root), 'utf8'));
const site = new URL('site/', root);
const release = new URL(`releases/${version}/`, site);
const examples = new URL('examples/', site);
const template = await readFile(new URL('demo/index.html', root), 'utf8');
const index = template.replace('./dist/vanilla-flow.global.js', `./releases/${version}/vanilla-flow.global.js`);
const examplesTemplate = await readFile(new URL('examples/index.html', root), 'utf8');
const examplesIndex = examplesTemplate.replace('../dist/vanilla-flow.global.js', `../releases/${version}/vanilla-flow.global.js`);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${homepage}</loc></url>
  <url><loc>${new URL('examples/', homepage)}</loc></url>
</urlset>
`;

await Promise.all([mkdir(release, { recursive: true }), mkdir(examples, { recursive: true })]);
const playground = ['playground.css', 'playground.js'];
const bundles = ['vanilla-flow.global.js', 'vanilla-flow.js', 'vanilla-flow.css'];

await Promise.all([
  writeFile(new URL('.nojekyll', site), ''),
  writeFile(new URL('index.html', site), index),
  writeFile(new URL('sitemap.xml', site), sitemap),
  writeFile(new URL('index.html', examples), examplesIndex),
  ...['workflows.json', 'examples.js'].map(file => copyFile(new URL(`examples/${file}`, root), new URL(file, examples))),
  copyFile(new URL('llms.txt', root), new URL('llms.txt', site)),
  copyFile(new URL('LICENSE', root), new URL('LICENSE', release)),
  ...playground.map(file => copyFile(new URL(`demo/${file}`, root), new URL(file, site))),
  ...bundles.map(file => copyFile(new URL(`dist/${file}`, root), new URL(file, release))),
]);
