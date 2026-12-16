import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import { TRIAL_CREDITS } from './src/data/pricing';

// Site estático de página única: as seções são navegadas por âncoras.
export default defineConfig({
    plugins: [
        vue(),
        // title e description ficam no HTML estático: o valor vem de pricing.ts, não é digitado à mão.
        {
            name: 'qubic-trial-credits',
            transformIndexHtml: (html) => html.replaceAll('__TRIAL_CREDITS__', String(TRIAL_CREDITS)),
        },
    ],
    resolve: {
        alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
});
