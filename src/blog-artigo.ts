import BlogArticle from './pages/BlogArticle.vue';
import { mount } from './mount';

// Todas as páginas de artigo usam o mesmo HTML: o slug vem do caminho (/blog/<slug>).
const slug = window.location.pathname.split('/').filter(Boolean)[1] ?? '';

mount(BlogArticle, { slug });
