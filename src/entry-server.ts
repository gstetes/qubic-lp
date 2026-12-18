import { renderToString } from 'vue/server-renderer';
import { createPage } from './mount';
import Landing from './pages/Landing.vue';
import Privacy from './pages/Privacy.vue';
import Terms from './pages/Terms.vue';

const pages = { landing: Landing, terms: Terms, privacy: Privacy } as const;

/** Gera o HTML de uma página no build (prerender). Roda só no Node, nunca no navegador. */
export function render(name: keyof typeof pages) {
    return renderToString(createPage(pages[name]));
}
