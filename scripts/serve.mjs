import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = new URL('../site/', import.meta.url);
const port = Number(process.env.VANILLA_FLOW_PORT ?? 4173);
const media = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.xml': 'application/xml',
};

createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { allow: 'GET, HEAD' }).end();
    return;
  }

  const { pathname } = new URL(request.url, 'http://localhost');
  if (pathname === '/demo' || pathname === '/demo/') {
    response.writeHead(302, { location: '/' }).end();
    return;
  }

  if (pathname === '/examples') {
    response.writeHead(308, { location: '/examples/' }).end();
    return;
  }
  const target = new URL(pathname.endsWith('/') ? `.${pathname}index.html` : `.${pathname}`, site);
  try {
    const file = fileURLToPath(target);
    if (!file.startsWith(fileURLToPath(site))) {
      response.writeHead(404).end('Not found');
      return;
    }
    const body = await readFile(file);
    response.writeHead(200, {
      'content-type': `${media[extname(file)] ?? 'text/plain'}; charset=utf-8`,
      'cache-control': 'no-store',
      'access-control-allow-origin': '*',
      'x-content-type-options': 'nosniff',
    }).end(request.method === 'HEAD' ? undefined : body);
  } catch {
    response.writeHead(404).end('Not found');
  }
}).listen(port, '127.0.0.1', () => {
  console.log(`Vanilla Flow playground: http://127.0.0.1:${port}/`);
});
