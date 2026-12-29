import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

/**
 * Pós-build: injeta o HTML de cada página no seu dist/*.html, para o texto existir antes do JavaScript.
 * Roda depois do build do cliente e do build de SSR (ver `npm run build`).
 */
const root = fileURLToPath(new URL('../', import.meta.url));
const placeholder = '<div id="app"></div>';
const pages = [
    { file: 'index.html', name: 'landing' },
    { file: 'termos/index.html', name: 'terms' },
    { file: 'privacidade/index.html', name: 'privacy' },
    { file: 'comparar/exemplo/index.html', name: 'comparison', props: { slug: 'exemplo' } },
];

const { render, articleSlugs } = await import(pathToFileURL(`${root}node_modules/.prerender/entry-server.js`).href);

pages.push({ file: 'blog/index.html', name: 'blogIndex' });
for (const slug of articleSlugs) {
    pages.push({ file: `blog/${slug}/index.html`, name: 'article', props: { slug } });
}

for (const { file, name, props } of pages) {
    const path = `${root}dist/${file}`;
    const template = await readFile(path, 'utf8');

    if (!template.includes(placeholder)) {
        throw new Error(`Placeholder ${placeholder} não encontrado em dist/${file}.`);
    }

    const html = await render(name, props);

    // Função como substituto: evita que `$&`, `$1` etc. no HTML sejam interpretados como padrões.
    await writeFile(path, template.replace(placeholder, () => `<div id="app">${html}</div>`));
    console.log(`Prerender: ${path} (${html.length} caracteres de HTML).`);
}
