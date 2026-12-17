import { renderToString } from 'vue/server-renderer';
import { createPage } from './mount';
import Landing from './pages/Landing.vue';

/** Gera o HTML da página de página única no build (prerender). Roda só no Node, nunca no navegador. */
export function render() {
    return renderToString(createPage(Landing));
}
