import { marked } from 'marked';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { BlogArticle } from '../src/data/blog-types';
import { BRAND } from '../src/data/structured-data';

/**
 * Build do blog: lê os artigos em Markdown (com frontmatter), gera o HTML de cada um e os arquivos
 * que o build publica (página de artigo, RSS). Roda só no Node; o navegador recebe os artigos prontos.
 */
const CONTENT_DIR = fileURLToPath(new URL('../src/content/blog/', import.meta.url));
/** Modelo de página de artigo: o build gera uma cópia por artigo em dist/blog/<slug>/index.html. */
const TEMPLATE_DIR = 'blog/artigo';
const ARTICLE_HEAD_MARKER = '<meta name="qubic-article" />';
const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/;
const REQUIRED_KEYS = ['title', 'meta', 'slug', 'date', 'author'] as const;
const ALLOWED_KEYS = [...REQUIRED_KEYS, 'example'] as const;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RESERVED_SLUGS = ['artigo'];

const esc = (value: string) =>
    value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/** JSON dentro de `<script>`: `<` vira \u003c para não fechar a tag. */
const jsonForScript = (value: unknown) => JSON.stringify(value).replaceAll('<', '\\u003c');

/** Lê o bloco entre `---` no início do arquivo. Aceita só `chave: valor`, sem YAML aninhado. */
function parseFrontmatter(block: string, file: string): Record<string, string> {
    const values: Record<string, string> = {};

    for (const line of block.split(/\r?\n/)) {
        if (!line.trim()) {
            continue;
        }

        const match = /^([a-z]+):\s*(.*)$/.exec(line);
        if (!match) {
            throw new Error(`Frontmatter inválido em ${file}: "${line}".`);
        }

        const [, key, raw] = match;
        if (!(ALLOWED_KEYS as readonly string[]).includes(key)) {
            throw new Error(`Campo desconhecido em ${file}: "${key}".`);
        }

        values[key] = raw.replace(/^"(.*)"$/, '$1');
    }

    return values;
}

function parseArticle(source: string, file: string): BlogArticle {
    const match = FRONTMATTER.exec(source);
    if (!match) {
        throw new Error(`Artigo sem frontmatter: ${file}.`);
    }

    const values = parseFrontmatter(match[1], file);
    for (const key of REQUIRED_KEYS) {
        if (!values[key]) {
            throw new Error(`Campo obrigatório ausente em ${file}: "${key}".`);
        }
    }

    const { slug, date } = values;
    const fileSlug = file.replace(/\.md$/, '').split('/').pop();
    if (!SLUG.test(slug) || slug !== fileSlug || RESERVED_SLUGS.includes(slug)) {
        throw new Error(`Slug inválido em ${file}: use letras minúsculas, números e hífens, igual ao nome do arquivo.`);
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00Z`))) {
        throw new Error(`Data inválida em ${file}: use AAAA-MM-DD.`);
    }

    if (values.example !== undefined && values.example !== 'true' && values.example !== 'false') {
        throw new Error(`Campo "example" em ${file} aceita só true ou false.`);
    }

    // Conteúdo confiável do repositório: o marked não sanitiza HTML cru, então só entram artigos revisados.
    const html = marked
        .parse(match[2], { async: false })
        .replace(/<a href="(https?:\/\/[^"]*)"/g, '<a href="$1" rel="noopener noreferrer"')
        .replace(/<table>/g, '<div class="table-wrap"><table>')
        .replace(/<\/table>/g, '</table></div>');

    return {
        slug,
        title: values.title,
        meta: values.meta,
        date,
        author: values.author,
        example: values.example === 'true',
        html,
    };
}

/** Arquivos Markdown dos artigos. Usado também pelo Vite para recarregar no dev. */
export function articleFiles(): string[] {
    return readdirSync(CONTENT_DIR)
        .filter((name) => name.endsWith('.md'))
        .map((name) => resolve(CONTENT_DIR, name));
}

/** Todos os artigos (inclusive o de exemplo), do mais recente para o mais antigo. */
export function readArticles(): BlogArticle[] {
    const articles = articleFiles().map((file) => parseArticle(readFileSync(file, 'utf8'), file));

    const slugs = new Set<string>();
    for (const article of articles) {
        if (slugs.has(article.slug)) {
            throw new Error(`Slug duplicado no blog: ${article.slug}.`);
        }
        slugs.add(article.slug);
    }

    return articles.sort((a, b) => b.date.localeCompare(a.date));
}

const publicOnly = (articles: BlogArticle[]) => articles.filter((article) => !article.example);

const articleUrl = (siteUrl: string, slug: string) => `${siteUrl}/blog/${slug}`;

/** Article (JSON-LD) do artigo. Sem VITE_SITE_URL não há URL absoluta, então não é gerado. */
export function articleSchema(article: BlogArticle, siteUrl: string): string {
    return jsonForScript({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.meta,
        datePublished: article.date,
        inLanguage: 'pt-BR',
        author: { '@type': 'Person', name: article.author },
        publisher: {
            '@type': 'Organization',
            name: BRAND,
            logo: { '@type': 'ImageObject', url: `${siteUrl}/icon-512.png` },
        },
        url: articleUrl(siteUrl, article.slug),
        mainEntityOfPage: articleUrl(siteUrl, article.slug),
    });
}

/** Tags de `<head>` de um artigo: título, descrição, canonical, Open Graph, RSS e JSON-LD. */
function articleHead(article: BlogArticle, siteUrl: string | undefined): string {
    const title = `${article.title} · Blog Qubic`;
    const tags = [
        `<title>${esc(title)}</title>`,
        `<meta name="description" content="${esc(article.meta)}" />`,
        article.example ? '<meta name="robots" content="noindex" />' : '',
        `<meta property="og:title" content="${esc(article.title)}" />`,
        `<meta property="og:description" content="${esc(article.meta)}" />`,
        '<meta property="og:type" content="article" />',
        '<meta property="og:site_name" content="Qubic QA" />',
        '<meta property="og:locale" content="pt_BR" />',
        `<meta property="article:published_time" content="${article.date}" />`,
    ];

    if (siteUrl) {
        const url = articleUrl(siteUrl, article.slug);
        tags.push(
            `<meta property="og:url" content="${url}" />`,
            `<link rel="canonical" href="${url}" />`,
            `<link rel="alternate" type="application/rss+xml" title="Blog Qubic" href="${siteUrl}/blog/rss.xml" />`,
        );

        if (!article.example) {
            tags.push(`<script type="application/ld+json">${articleSchema(article, siteUrl)}</script>`);
        }
    }

    return tags.filter(Boolean).join('\n        ');
}

/** RSS 2.0 com os artigos públicos. */
export function buildRss(articles: BlogArticle[], siteUrl: string): string {
    const items = articles
        .map((article) => {
            const url = articleUrl(siteUrl, article.slug);

            return `    <item>
      <title>${esc(article.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${esc(article.meta)}</description>
      <pubDate>${new Date(`${article.date}T00:00:00Z`).toUTCString()}</pubDate>
    </item>`;
        })
        .join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Blog Qubic</title>
    <link>${siteUrl}/blog</link>
    <description>Artigos do Qubic.</description>
    <language>pt-BR</language>
${items}
  </channel>
</rss>
`;
}

/**
 * Pós-build do cliente: gera dist/blog/<slug>/index.html, o RSS e remove o modelo.
 * Devolve os caminhos públicos do blog (para o sitemap). Sem siteUrl, o RSS e o sitemap são pulados.
 */
export async function writeBlogOutput(outDir: string, siteUrl: string | undefined): Promise<string[]> {
    const articles = readArticles();
    const template = await readFile(resolve(outDir, TEMPLATE_DIR, 'index.html'), 'utf8');

    if (!template.includes(ARTICLE_HEAD_MARKER)) {
        throw new Error(`Marcador de cabeçalho ausente no modelo de artigo: ${ARTICLE_HEAD_MARKER}.`);
    }

    for (const article of articles) {
        const dir = resolve(outDir, 'blog', article.slug);
        await mkdir(dir, { recursive: true });
        await writeFile(
            resolve(dir, 'index.html'),
            template.replace(ARTICLE_HEAD_MARKER, () => articleHead(article, siteUrl)),
        );
    }

    await rm(resolve(outDir, TEMPLATE_DIR), { recursive: true, force: true });

    const publicArticles = publicOnly(articles);
    if (siteUrl) {
        await writeFile(resolve(outDir, 'blog', 'rss.xml'), buildRss(publicArticles, siteUrl));
    }

    return ['/blog', ...publicArticles.map((article) => `/blog/${article.slug}`)];
}
