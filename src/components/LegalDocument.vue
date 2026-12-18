<script setup lang="ts">
/** Documento legal em texto corrido: título, aviso opcional, introdução e seções numeradas. */
defineProps<{
    doc: {
        title: string;
        notice?: string;
        intro: string;
        sections: { title: string; paragraphs: string[] }[];
    };
}>();
</script>

<template>
    <article class="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <h1 class="text-3xl font-extrabold tracking-tight sm:text-4xl">{{ doc.title }}</h1>
        <p v-if="doc.notice" role="note" class="mt-4 rounded-xl border border-border bg-muted px-4 py-3 text-sm">
            {{ doc.notice }}
        </p>
        <p class="mt-4 text-lg text-muted-foreground">{{ doc.intro }}</p>

        <section v-for="section in doc.sections" :key="section.title" class="mt-10">
            <h2 class="text-xl font-extrabold tracking-tight">{{ section.title }}</h2>
            <p v-for="paragraph in section.paragraphs" :key="paragraph" class="mt-3 leading-relaxed text-muted-foreground">
                {{ paragraph }}
            </p>
        </section>
    </article>
</template>
