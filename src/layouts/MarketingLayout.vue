<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { COMPARISON_PAGES } from '@/data/comparisons';
import { APP_LINKS, APP_NAME, SECTIONS, SUPPORT_EMAIL } from '@/data/links';
import { useTranslation } from '@/i18n';
import { trackCta } from '@/lib/tracking';

/** Moldura da página: cabeçalho com âncoras para as seções, chamada para entrar, e o rodapé. */
const { t } = useTranslation();
/** Fora da home, as âncoras do cabeçalho apontam para a home (ex.: "/#planos"). */
const { homeHref = '' } = defineProps<{ homeHref?: string }>();
const year = new Date().getFullYear();
/** Comparativos públicos no rodapé. A página de exemplo fica fora. */
const comparisonLinks = COMPARISON_PAGES.filter((page) => !page.example);

const anchors = [
    { id: SECTIONS.features, label: 'nav.features' },
    { id: SECTIONS.demo, label: 'nav.demo' },
    { id: SECTIONS.plans, label: 'nav.plans' },
] as const;

const activeSection = ref<string | null>(null);
const scrolled = ref(false);

let observer: IntersectionObserver | null = null;

const onScroll = () => {
    scrolled.value = window.scrollY > 8;
};

/** Destaca a âncora da seção que ocupa o meio da tela. */
onMounted(() => {
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    observer = new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    activeSection.value = entry.target.id;
                } else if (activeSection.value === entry.target.id) {
                    activeSection.value = null;
                }
            }
        },
        { rootMargin: '-45% 0px -50% 0px' },
    );

    for (const anchor of anchors) {
        const section = document.getElementById(anchor.id);

        if (section) {
            observer.observe(section);
        }
    }
});

onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll);
    observer?.disconnect();
});

const linkClass =
    'relative rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none';
const ctaClass =
    'group inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 text-sm font-bold text-white shadow-soft transition duration-200 hover:-translate-y-0.5 hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0';
</script>

<template>
    <div class="flex min-h-dvh flex-col bg-background text-foreground">
        <header
            :class="scrolled ? 'border-border/70 bg-background/85 shadow-soft backdrop-blur' : 'border-transparent bg-transparent'"
            class="sticky top-0 z-30 border-b transition-[background-color,box-shadow,border-color] duration-300 motion-reduce:transition-none"
        >
            <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
                <a :href="`${homeHref}#topo`" class="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <img
                        src="/assets/logo-64.png"
                        alt=""
                        width="64"
                        height="64"
                        class="size-8 transition-transform duration-300 group-hover:rotate-12 motion-reduce:transition-none motion-reduce:group-hover:rotate-0"
                    />
                    <span class="text-lg font-extrabold">{{ APP_NAME }}</span>
                </a>

                <nav :aria-label="t('nav.label')" class="hidden items-center gap-1 md:flex">
                    <a
                        v-for="anchor in anchors"
                        :key="anchor.id"
                        :href="`${homeHref}#${anchor.id}`"
                        :aria-current="activeSection === anchor.id ? 'location' : undefined"
                        :class="[linkClass, activeSection === anchor.id ? 'text-primary-700' : 'text-muted-foreground']"
                    >
                        {{ t(anchor.label) }}
                        <span
                            :class="activeSection === anchor.id ? 'scale-x-100' : 'scale-x-0'"
                            class="absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-primary-500 transition-transform duration-300 motion-reduce:transition-none"
                            aria-hidden="true"
                        />
                    </a>
                </nav>

                <div class="flex items-center gap-1">
                    <a :href="APP_LINKS.login" :class="linkClass" class="text-muted-foreground" @click="trackCta('entrar')">{{ t('nav.login') }}</a>
                    <a :href="APP_LINKS.register" :class="ctaClass" @click="trackCta('comecar_gratis')">{{ t('nav.start') }}</a>
                </div>
            </div>
        </header>

        <main class="flex-1">
            <slot />
        </main>

        <footer class="border-t border-border">
            <div class="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div class="flex items-center gap-2.5">
                    <img src="/assets/logo-64.png" alt="" width="64" height="64" class="size-6" />
                    <span>{{ t('footer.tagline') }}</span>
                </div>
                <nav :aria-label="t('footer.label')" class="flex flex-wrap gap-x-5 gap-y-2">
                    <a href="/termos" :class="linkClass" class="text-muted-foreground">{{ t('footer.terms') }}</a>
                    <a href="/privacidade" :class="linkClass" class="text-muted-foreground">{{ t('footer.privacy') }}</a>
                    <a v-for="page in comparisonLinks" :key="page.path" :href="page.path" :class="linkClass" class="text-muted-foreground">{{ page.label }}</a>
                    <a :href="`mailto:${SUPPORT_EMAIL}`" :class="linkClass" class="text-muted-foreground">{{ SUPPORT_EMAIL }}</a>
                </nav>
                <p>{{ t('copyright', { year, appName: APP_NAME }) }}</p>
            </div>
        </footer>
    </div>
</template>
