import vue from '@vitejs/plugin-vue';
import { readFileSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import { marked } from 'marked';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { buildLlmsTxt, type LlmsMessages } from './src/data/llms';
import { TRIAL_CREDITS } from './src/data/pricing';
import { buildStructuredData, type StructuredDataMessages } from './src/data/structured-data';

const SITE_URL_TOKEN = '__SITE_URL__';
/** Páginas públicas listadas no sitemap. Cada uma tem o seu HTML (ver `build.rollupOptions.input`). */
const PUBLIC_PATHS = [
    '/',
    '/precos',
    '/termos',
    '/privacidade',
    '/alternativas/coderabbit',
    '/alternativas/qa-wolf',
    '/comparar/qubic-qa-vs-mabl-momentic-greptile',
];
const SITE_URL_ERROR =
    'VITE_SITE_URL inválida: informe só o domínio com http:// ou https://, sem caminho (ex.: https://www.exemplo.com.br).';

/**
 * Valida VITE_SITE_URL e devolve a origem (sem barra final). Vazia significa "não definida".
 */
function parseSiteUrl(value: string): string | undefined {
    const trimmed = value.trim();
    if (!trimmed) {
        return undefined;
    }

    let url: URL;
    try {
        url = new URL(trimmed);
    } catch {
        throw new Error(SITE_URL_ERROR);
    }

    const isHttp = url.protocol === 'https:' || url.protocol === 'http:';
    if (!isHttp || url.pathname !== '/' || url.search || url.hash) {
        throw new Error(SITE_URL_ERROR);
    }

    return url.origin;
}

/**
 * URL pública definitiva da landing (VITE_SITE_URL).
 * Sem ela, canonical, og:url, og:image e sitemap não são gerados, e o build segue normalmente.
 */
function seo(siteUrl: string | undefined): Plugin {
    let isBuild = false;
    let outDir = '';

    return {
        name: 'qubic-seo',
        configResolved(config) {
            // O build SSR (prerender) não publica arquivos: só o build do cliente grava robots e sitemap.
            isBuild = config.command === 'build' && !config.build.ssr;
            outDir = resolve(config.root, config.build.outDir);
        },
        transformIndexHtml(html) {
            if (siteUrl) {
                return html.replaceAll(SITE_URL_TOKEN, siteUrl);
            }

            return html
                .split('\n')
                .filter((line) => !line.includes(SITE_URL_TOKEN))
                .join('\n');
        },
        async closeBundle() {
            if (!isBuild || !siteUrl) {
                return;
            }

            const robots = await readFile(fileURLToPath(new URL('./public/robots.txt', import.meta.url)), 'utf8');

            await writeFile(resolve(outDir, 'robots.txt'), `${robots.trimEnd()}\nSitemap: ${siteUrl}/sitemap.xml\n`);
            const urls = PUBLIC_PATHS.map((path) => `    <url><loc>${siteUrl}${path}</loc></url>`).join('\n');

            await writeFile(
                resolve(outDir, 'sitemap.xml'),
                `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
            );

            const messages: LlmsMessages = JSON.parse(
                await readFile(fileURLToPath(new URL('./src/i18n/pt-BR.json', import.meta.url)), 'utf8'),
            );
            await writeFile(resolve(outDir, 'llms.txt'), buildLlmsTxt(messages, siteUrl));
        },
    };
}

/**
 * Markdown de conteúdo (`src/content`) vira HTML no build: o cliente não carrega o parser.
 * O conteúdo é do próprio repositório, sem entrada de usuário, então não há sanitização em tempo de execução.
 */
const markdownHtml = (): Plugin => ({
    name: 'qubic-markdown-html',
    enforce: 'pre',
    // Conteúdo confiável do repositório: o marked não sanitiza HTML cru, então o v-html só aceita .md revisado.
    load(id) {
        if (!id.endsWith('.md')) {
            return null;
        }

        const html = marked
            .parse(readFileSync(id, 'utf8'), { async: false })
            .replaceAll('<a href="http', '<a rel="noopener noreferrer" href="http')
            .replaceAll('<table>', '<div class="table-wrap"><table>')
            .replaceAll('</table>', '</table></div>');

        return `export default ${JSON.stringify(html)};`;
    },
});

const readMessages = (): StructuredDataMessages =>
    JSON.parse(readFileSync(fileURLToPath(new URL('./src/i18n/pt-BR.json', import.meta.url)), 'utf-8'));

// Site estático de página única: as seções são navegadas por âncoras.
export default defineConfig(({ mode, isSsrBuild }) => {
    const siteUrl = parseSiteUrl(loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL ?? '');
    return {
        plugins: [
            vue(),
            markdownHtml(),
            seo(siteUrl),
            // title e description ficam no HTML estático: o valor vem de pricing.ts, não é digitado à mão.
            {
                name: 'qubic-trial-credits',
                transformIndexHtml: (html) => html.replaceAll('__TRIAL_CREDITS__', String(TRIAL_CREDITS)),
            },
            {
                // JSON-LD gerado de pricing.ts e pt-BR.json, lido a cada HTML: no dev, basta recarregar a página.
                name: 'qubic-structured-data',
                transformIndexHtml: (html) =>
                    html.replace('__STRUCTURED_DATA__', () => buildStructuredData(readMessages(), siteUrl)),
            },
        ],
        build: {
            rollupOptions: {
                // Uma entrada HTML por página. O build SSR usa só o entry-server.
                input: isSsrBuild
                    ? undefined
                    : {
                          main: fileURLToPath(new URL('./index.html', import.meta.url)),
                          terms: fileURLToPath(new URL('./termos/index.html', import.meta.url)),
                          privacy: fileURLToPath(new URL('./privacidade/index.html', import.meta.url)),
                          pricing: fileURLToPath(new URL('./precos/index.html', import.meta.url)),
                          comparisonExample: fileURLToPath(new URL('./comparar/exemplo/index.html', import.meta.url)),
                          comparisonCoderabbit: fileURLToPath(new URL('./alternativas/coderabbit/index.html', import.meta.url)),
                          comparisonQaWolf: fileURLToPath(new URL('./alternativas/qa-wolf/index.html', import.meta.url)),
                          comparisonQubicQa: fileURLToPath(new URL('./comparar/qubic-qa-vs-mabl-momentic-greptile/index.html', import.meta.url)),
                      },
            },
        },
        resolve: {
            alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
        },
    };
});
