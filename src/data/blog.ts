import { articles } from 'virtual:blog';

export type { BlogArticle } from './blog-types';

/** Artigos visíveis na listagem, RSS e sitemap (sem o de exemplo). */
export const publicArticles = () => articles.filter((article) => !article.example);

export const findArticle = (slug: string) => articles.find((article) => article.slug === slug);

/** Data AAAA-MM-DD como texto em português, sempre no fuso UTC (a data não muda com o fuso do leitor). */
export const formatBlogDate = (date: string) =>
    new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
        new Date(`${date}T00:00:00Z`),
    );

export const articleSlugs = articles.map((article) => article.slug);
