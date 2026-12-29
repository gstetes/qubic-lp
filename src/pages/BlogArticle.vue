<script setup lang="ts">
import { findArticle, formatBlogDate } from '@/data/blog';
import { useTranslation } from '@/i18n';
import MarketingLayout from '@/layouts/MarketingLayout.vue';

const props = defineProps<{ slug: string }>();
const { t } = useTranslation();

const article = findArticle(props.slug);

if (!article) {
    throw new Error(`Artigo inexistente: ${props.slug}`);
}
</script>

<template>
    <MarketingLayout home-href="/">
        <article class="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
            <p v-if="article.example" role="note" class="mb-6 rounded-xl border border-border bg-muted px-4 py-3 text-sm">
                {{ t('blog.example') }}
            </p>
            <p class="text-sm text-muted-foreground">
                <time :datetime="article.date">{{ formatBlogDate(article.date) }}</time>
                · {{ t('blog.by', { author: article.author }) }}
            </p>
            <h1 class="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{{ article.title }}</h1>
            <p class="mt-4 text-lg text-muted-foreground">{{ article.meta }}</p>

            <div class="article-body mt-10" v-html="article.html" />

            <p class="mt-12">
                <a href="/blog" class="font-semibold underline-offset-4 hover:underline">{{ t('blog.back') }}</a>
            </p>
        </article>
    </MarketingLayout>
</template>

<style>
/* Conteúdo do artigo vem de Markdown (HTML gerado no build), por isso o estilo é global dentro de .article-body. */
.article-body h2 {
    @apply mt-10 text-xl font-extrabold tracking-tight;
}

.article-body h3 {
    @apply mt-8 text-lg font-bold;
}

.article-body p {
    @apply mt-4 leading-relaxed text-muted-foreground;
}

.article-body ul,
.article-body ol {
    @apply mt-4 list-disc space-y-2 pl-5 text-muted-foreground;
}

.article-body a {
    @apply font-semibold text-primary-700 underline underline-offset-4;
}

.article-body blockquote {
    @apply mt-6 border-l-4 border-border pl-4 italic text-muted-foreground;
}

.article-body code {
    @apply rounded bg-muted px-1 py-0.5 text-sm;
}

.article-body .table-wrap {
    @apply mt-6 overflow-x-auto;
}

.article-body table {
    @apply w-full min-w-[32rem] border-collapse text-left text-sm;
}

.article-body th,
.article-body td {
    @apply border-b border-border px-3 py-2 align-top;
}
</style>
