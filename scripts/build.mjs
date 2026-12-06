import { mkdir, readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');
const [css, license, manifest] = await Promise.all([
  read('src/vanilla-flow.css'),
  read('LICENSE'),
  read('package.json'),
]);
const { version } = JSON.parse(manifest);
const modules = await Promise.all(['geometry', 'dom', 'layout', 'flow'].map(name => read(`src/${name}.js`)));
const code = `const version = ${JSON.stringify(version)};\nconst bundledStyles = ${JSON.stringify(css)};\n\n${modules.join('\n')}`;
const banner = `/*! Vanilla Flow v${version}\n${license.trimEnd()}\n*/\n`;

await mkdir(new URL('dist/', root), { recursive: true });
await Promise.all([
  writeFile(new URL('dist/vanilla-flow.js', root), `${banner}${code}\nexport { version, createFlow, VanillaFlow, layoutGraph };\nexport default createFlow;\n`),
  writeFile(new URL('dist/vanilla-flow.global.js', root), `${banner}(function () {\n'use strict';\n${code}\nglobalThis.VanillaFlow = Object.freeze({ version, createFlow, VanillaFlow, layoutGraph });\n})();\n`),
  writeFile(new URL('dist/vanilla-flow.css', root), css),
]);
