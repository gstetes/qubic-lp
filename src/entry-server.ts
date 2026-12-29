import { renderToString } from 'vue/server-renderer';
import { createPage } from './mount';
import BlogArticle from './pages/BlogArticle.vue';
import BlogIndex from './pages/BlogIndex.vue';
import Comparison from './pages/Comparison.vue';
import Landing from './pages/Landing.vue';
import Pricing from './pages/Pricing.vue';
import Privacy from './pages/Privacy.vue';
import Terms from './pages/Terms.vue';

export { articleSlugs } from './data/blog';

const pages = {
    landing: Landing,
    terms: Terms,
    privacy: Privacy,
    comparison: Comparison,
    pricing: Pricing,
    blogIndex: BlogIndex,
    article: BlogArticle,
} as const;

/** Gera o HTML de uma página no build (prerender). Roda só no Node, nunca no navegador. */
export function render(name: keyof typeof pages, props?: Record<string, unknown>) {
    return renderToString(createPage(pages[name], props));
}
