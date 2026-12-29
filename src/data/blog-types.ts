/** Artigo do blog. O corpo já vem em HTML: o Markdown é convertido no build, nunca no navegador. */
export interface BlogArticle {
    slug: string;
    title: string;
    /** Descrição para busca e redes sociais (meta description). */
    meta: string;
    /** Data de publicação no formato AAAA-MM-DD. */
    date: string;
    author: string;
    /** Artigo de exemplo: vai com noindex, fora da listagem, do RSS e do sitemap. */
    example: boolean;
    html: string;
}
