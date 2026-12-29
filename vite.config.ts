import vue from '@vitejs/plugin-vue';
import { readFileSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { articleFiles, readArticles, writeBlogOutput } from './scripts/blog';
import { TRIAL_CREDITS } from './src/data/pricing';
import { buildStructuredData, type StructuredDataMessages } from './src/data/structured-data';

const SITE_URL_TOKEN = '__SITE_URL__';
/** Páginas públicas listadas no sitemap. Cada uma tem o seu HTML (ver `build.rollupOptions.input`). */
const PUBLIC_PATHS = ['/', '/termos', '/privacidade'];
const BLOG_CONTENT_ID = 'virtual:blog';
const RESOLVED_BLOG_CONTENT_ID = '\0virtual:blog';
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
            if (!isBuild) {
                return;
            }

            // As páginas de artigo existem mesmo sem VITE_SITE_URL; só o RSS e o sitemap dependem dela.
            const blogPaths = await writeBlogOutput(outDir, siteUrl);

            if (!siteUrl) {
                return;
            }

            const robots = await readFile(fileURLToPath(new URL('./public/robots.txt', import.meta.url)), 'utf8');

            await writeFile(resolve(outDir, 'robots.txt'), `${robots.trimEnd()}\nSitemap: ${siteUrl}/sitemap.xml\n`);
            const urls = [...PUBLIC_PATHS, ...blogPaths]
                .map((path) => `    <url><loc>${siteUrl}${path}</loc></url>`)
                .join('\n');

            await writeFile(
                resolve(outDir, 'sitemap.xml'),
                `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
            );
        },
    };
}

/**
 * Módulo `virtual:blog`: os artigos já convertidos em HTML no build (ver scripts/blog.ts).
 * No dev, `/blog/<slug>` usa o modelo de artigo, como no build.
 */
function blogContent(): Plugin {
    return {
        name: 'qubic-blog-content',
        resolveId: (id) => (id === BLOG_CONTENT_ID ? RESOLVED_BLOG_CONTENT_ID : null),
        load(id) {
            if (id !== RESOLVED_BLOG_CONTENT_ID) {
                return null;
            }

            for (const file of articleFiles()) {
                this.addWatchFile(file);
            }

            return `export const articles = ${JSON.stringify(readArticles())};`;
        },
        configureServer(server) {
            server.middlewares.use((req, _res, next) => {
                const match = /^\/blog\/([a-z0-9-]+)\/?(\?.*)?$/.exec(req.url ?? '');
                if (match && match[1] !== 'artigo') {
                    req.url = `/blog/artigo/index.html${match[2] ?? ''}`;
                }

                next();
            });
        },
    };
}

const readMessages = (): StructuredDataMessages =>
    JSON.parse(readFileSync(fileURLToPath(new URL('./src/i18n/pt-BR.json', import.meta.url)), 'utf-8'));

// Site estático: as seções da landing são navegadas por âncoras; blog e comparativos são páginas próprias.
export default defineConfig(({ mode, isSsrBuild }) => {
    const siteUrl = parseSiteUrl(loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL ?? '');
    return {
        plugins: [
            vue(),
            seo(siteUrl),
            blogContent(),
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
                          comparisonExample: fileURLToPath(new URL('./comparar/exemplo/index.html', import.meta.url)),
                          blog: fileURLToPath(new URL('./blog/index.html', import.meta.url)),
                          blogArticle: fileURLToPath(new URL('./blog/artigo/index.html', import.meta.url)),
                      },
            },
        },
        resolve: {
            alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
        },
    };
});
