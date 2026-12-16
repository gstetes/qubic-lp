import vue from '@vitejs/plugin-vue';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv, type Plugin } from 'vite';

const SITE_URL_TOKEN = '__SITE_URL__';

/**
 * URL pública definitiva da landing (VITE_SITE_URL, sem barra final).
 * Sem ela, canonical, og:url, og:image e sitemap não são gerados, e o build segue normalmente.
 */
function seo(siteUrl: string | undefined): Plugin {
    let isBuild = false;
    let outDir = '';

    return {
        name: 'qubic-seo',
        configResolved(config) {
            isBuild = config.command === 'build';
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
            await writeFile(
                resolve(outDir, 'sitemap.xml'),
                `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n    <url><loc>${siteUrl}/</loc></url>\n</urlset>\n`,
            );
        },
    };
}

// Site estático de página única: as seções são navegadas por âncoras.
export default defineConfig(({ mode }) => {
    const siteUrl = loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL?.replace(/\/$/, '') || undefined;

    return {
        plugins: [vue(), seo(siteUrl)],
        resolve: {
            alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
        },
    };
});
