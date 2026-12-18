import vue from '@vitejs/plugin-vue';
import { readFileSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { TRIAL_CREDITS } from './src/data/pricing';

const SITE_URL_TOKEN = '__SITE_URL__';
/** Páginas públicas listadas no sitemap. Cada uma tem o seu HTML (ver `build.rollupOptions.input`). */
const PUBLIC_PATHS = ['/', '/termos', '/privacidade'];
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
        },
    };
}

const messages = JSON.parse(readFileSync(fileURLToPath(new URL('./src/i18n/pt-BR.json', import.meta.url)), 'utf-8'));

/** JSON-LD FAQPage gerado das mesmas perguntas da seção, para o HTML estático e a seção nunca divergirem. */
const faqSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: Object.values<{ question: string; answer: string }>(messages.faq.items).map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
}).replaceAll('<', '\\u003c');

// Site estático de página única: as seções são navegadas por âncoras.
export default defineConfig(({ mode, isSsrBuild }) => {
    const siteUrl = parseSiteUrl(loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL ?? '');

    return {
        plugins: [
            vue(),
            seo(siteUrl),
            // title e description ficam no HTML estático: o valor vem de pricing.ts, não é digitado à mão.
            {
                name: 'qubic-trial-credits',
                transformIndexHtml: (html) => html.replaceAll('__TRIAL_CREDITS__', String(TRIAL_CREDITS)),
            },
            {
                name: 'qubic-faq-schema',
                transformIndexHtml: (html) => html.replace('__FAQ_SCHEMA__', () => faqSchema),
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
                      },
            },
        },
        resolve: {
            alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
        },
    };
});
