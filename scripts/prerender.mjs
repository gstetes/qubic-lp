import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

/**
 * Pós-build: injeta o HTML da home no dist/index.html, para o texto existir antes do JavaScript.
 * Roda depois do build do cliente e do build de SSR (ver `npm run build`).
 */
const root = fileURLToPath(new URL('../', import.meta.url));
const placeholder = '<div id="app"></div>';
const indexPath = `${root}dist/index.html`;

const { render } = await import(pathToFileURL(`${root}node_modules/.prerender/entry-server.js`).href);
const template = await readFile(indexPath, 'utf8');

if (!template.includes(placeholder)) {
    throw new Error(`Placeholder ${placeholder} não encontrado em dist/index.html.`);
}

const html = await render();

// Função como substituto: evita que `$&`, `$1` etc. no HTML sejam interpretados como padrões.
await writeFile(indexPath, template.replace(placeholder, () => `<div id="app">${html}</div>`));
console.log(`Prerender: ${indexPath} (${html.length} caracteres de HTML).`);
