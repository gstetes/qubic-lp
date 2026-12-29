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
