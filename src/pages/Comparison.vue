<script setup lang="ts">
import { COMPARISON_PAGES, comparisonFaqSchema } from '@/data/comparisons';
import { useTranslation } from '@/i18n';
import MarketingLayout from '@/layouts/MarketingLayout.vue';

const props = defineProps<{ slug: string }>();
const { t } = useTranslation();

const page = COMPARISON_PAGES.find((item) => item.slug === props.slug);

if (!page) {
    throw new Error(`Página de comparação inexistente: ${props.slug}`);
}

const schema = page.example ? null : comparisonFaqSchema(page);
</script>

<template>
    <MarketingLayout home-href="/">
        <article class="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
            <p v-if="page.example" role="note" class="mb-6 rounded-xl border border-border bg-muted px-4 py-3 text-sm">
                {{ t('comparison.example') }}
            </p>
            <h1 class="text-3xl font-extrabold tracking-tight sm:text-4xl">{{ page.title }}</h1>
            <p class="mt-4 text-lg text-muted-foreground">{{ page.description }}</p>
            <p class="mt-3 text-sm text-muted-foreground">{{ t('comparison.readAt', { date: page.dataLeitura }) }}</p>

            <section v-for="section in page.sections" :key="section.title" class="mt-10">
                <h2 class="text-xl font-extrabold tracking-tight">{{ section.title }}</h2>
                <p v-for="paragraph in section.paragraphs" :key="paragraph" class="mt-3 leading-relaxed text-muted-foreground">
                    {{ paragraph }}
                </p>
            </section>

            <section v-if="page.faq.length" class="mt-10">
                <h2 class="text-xl font-extrabold tracking-tight">{{ t('comparison.faq') }}</h2>
                <div v-for="item in page.faq" :key="item.question" class="mt-4">
                    <h3 class="font-bold">{{ item.question }}</h3>
                    <p class="mt-2 leading-relaxed text-muted-foreground">{{ item.answer }}</p>
                </div>
            </section>

            <section v-if="page.sources.length" class="mt-10">
                <h2 class="text-xl font-extrabold tracking-tight">{{ t('comparison.sources') }}</h2>
                <ul class="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
                    <li v-for="source in page.sources" :key="source.url">
                        <a :href="source.url" class="underline" rel="noopener noreferrer">{{ source.label }}</a>
                    </li>
                </ul>
            </section>

            <script v-if="schema" type="application/ld+json" v-html="schema" />
        </article>
    </MarketingLayout>
</template>
