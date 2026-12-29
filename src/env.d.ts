/// <reference types="vite/client" />

/** Markdown de conteúdo: o plugin `qubic-markdown` do Vite entrega o HTML já convertido no build. */
declare module '*.md' {
    const html: string;
    export default html;
}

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
