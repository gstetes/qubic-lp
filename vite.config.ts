import vue from '@vitejs/plugin-vue';
import { readFileSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';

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
export default defineConfig({
    plugins: [
        vue(),
        {
            name: 'qubic-faq-schema',
            transformIndexHtml: (html) => html.replace('__FAQ_SCHEMA__', () => faqSchema),
        },
    ],
    resolve: {
        alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
});
