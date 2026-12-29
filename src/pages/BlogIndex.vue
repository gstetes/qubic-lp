<script setup lang="ts">
import { formatBlogDate, publicArticles } from '@/data/blog';
import { useTranslation } from '@/i18n';
import MarketingLayout from '@/layouts/MarketingLayout.vue';

const { t } = useTranslation();
const articles = publicArticles();
</script>

<template>
    <MarketingLayout home-href="/">
        <section class="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
            <h1 class="text-3xl font-extrabold tracking-tight sm:text-4xl">{{ t('blog.heading') }}</h1>
            <p class="mt-4 text-lg text-muted-foreground">{{ t('blog.intro') }}</p>

            <p v-if="!articles.length" class="mt-10 text-muted-foreground">{{ t('blog.empty') }}</p>
            <ul v-else class="mt-10 space-y-10">
                <li v-for="article in articles" :key="article.slug">
                    <time :datetime="article.date" class="text-sm text-muted-foreground">{{ formatBlogDate(article.date) }}</time>
                    <h2 class="mt-1 text-xl font-extrabold tracking-tight">
                        <a :href="`/blog/${article.slug}`" class="underline-offset-4 hover:underline">{{ article.title }}</a>
                    </h2>
                    <p class="mt-2 leading-relaxed text-muted-foreground">{{ article.meta }}</p>
                </li>
            </ul>
        </section>
    </MarketingLayout>
</template>
