import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const { version } = JSON.parse(await readFile(new URL('package.json', root), 'utf8'));
const site = new URL('site/', root);
const release = new URL(`releases/${version}/`, site);
const template = await readFile(new URL('demo/index.html', root), 'utf8');
const index = template.replace('./dist/vanilla-flow.global.js', `./releases/${version}/vanilla-flow.global.js`);

await mkdir(release, { recursive: true });
const playground = ['playground.css', 'playground.js'];
const bundles = ['vanilla-flow.global.js', 'vanilla-flow.js', 'vanilla-flow.css'];

await Promise.all([
  writeFile(new URL('.nojekyll', site), ''),
  writeFile(new URL('index.html', site), index),
  copyFile(new URL('LICENSE', root), new URL('LICENSE', release)),
  ...playground.map(file => copyFile(new URL(`demo/${file}`, root), new URL(file, site))),
  ...bundles.map(file => copyFile(new URL(`dist/${file}`, root), new URL(file, release))),
]);
