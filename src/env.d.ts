/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_APP_URL: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}

declare module 'virtual:blog' {
    import type { BlogArticle } from '@/data/blog-types';

    export const articles: BlogArticle[];
}
