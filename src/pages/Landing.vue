<script setup lang="ts">
import {
    ArrowRight,
    Bug,
    ChevronDown,
    Clock,
    Coins,
    FolderGit2,
    Gift,
    GitPullRequest,
    Hand,
    MonitorCheck,
    ScanSearch,
    ShieldAlert,
    Stethoscope,
    type LucideIcon,
} from 'lucide-vue-next';
import Mascot from '@/components/Mascot.vue';
import FeatureDemo from '@/components/FeatureDemo.vue';
import PlanCards from '@/components/PlanCards.vue';
import { vReveal } from '@/directives/reveal';
import { faqItemKeys, useTranslation } from '@/i18n';
import MarketingLayout from '@/layouts/MarketingLayout.vue';
import { APP_LINKS, SECTIONS } from '@/data/links';
import { ACTION_COSTS as costs, TRIAL_CREDITS as trialCredits } from '@/data/pricing';
import { trackCta } from '@/lib/tracking';

const { t } = useTranslation();

const pains: { key: 'regression' | 'time' | 'qa'; icon: LucideIcon }[] = [
    { key: 'regression', icon: ShieldAlert },
    { key: 'time', icon: Clock },
    { key: 'qa', icon: Hand },
];

const features: { key: 'analysis' | 'review' | 'triage' | 'monitoring' | 'repo' | 'fair'; icon: LucideIcon }[] = [
    { key: 'analysis', icon: ScanSearch },
    { key: 'review', icon: GitPullRequest },
    { key: 'triage', icon: Stethoscope },
    { key: 'monitoring', icon: MonitorCheck },
    { key: 'repo', icon: FolderGit2 },
    { key: 'fair', icon: Coins },
];

const steps = ['install', 'analyze', 'review'] as const;

const heroChecks = ['landing.demo.analysis.scenarios.signup', 'landing.demo.analysis.scenarios.login', 'landing.demo.review.tests.limit'] as const;

const actions = ['project_analysis', 'pull_request_review', 'scenario_test'] as const;
const rules = ['refund', 'expiry', 'noBalance'] as const;

/** Atraso entre itens de uma lista que entram juntos na tela. */
const STAGGER = 90;

const primaryClass =
    'group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 text-base font-bold text-white shadow-soft transition duration-200 hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0';
const cardHoverClass =
    'transition duration-300 hover:-translate-y-1 hover:shadow-card motion-reduce:transition-none motion-reduce:hover:translate-y-0';
</script>

<template>
    <MarketingLayout>
        <section id="topo" class="relative -mt-16 overflow-hidden bg-gradient-to-b from-primary-50 via-background to-background pt-16">
            <div class="pointer-events-none absolute inset-0" aria-hidden="true">
                <div class="absolute -left-24 top-10 size-80 rounded-full bg-primary-200/50 blur-3xl motion-safe:animate-q-float" />
                <div class="absolute -right-16 top-40 size-96 rounded-full bg-accent/30 blur-3xl motion-safe:animate-q-float-slow" />
            </div>

            <div class="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr]">
                <div class="flex flex-col items-start gap-6">
                    <p class="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-surface px-3 py-1 text-sm font-semibold text-primary-700">
                        <Bug class="size-4" aria-hidden="true" />
                        {{ t('landing.hero.eyebrow') }}
                    </p>
                    <h1 class="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                        {{ t('landing.hero.heading') }}
                        <span class="animate-q-gradient bg-gradient-to-r from-primary-600 via-primary-400 to-primary-700 bg-[length:200%_auto] bg-clip-text text-transparent motion-reduce:animate-none">
                            {{ t('landing.hero.highlight') }}
                        </span>
                    </h1>
                    <p class="max-w-xl text-lg text-muted-foreground">{{ t('landing.hero.description') }}</p>
                    <div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                        <a :href="APP_LINKS.register" :class="primaryClass" @click="trackCta('comecar_gratis')">

                            {{ t('landing.hero.primary', { credits: trialCredits }) }}
                            <ArrowRight class="size-5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                        </a>
                        <a
                            :href="`#${SECTIONS.plans}`"
                            @click="trackCta('ver_planos')"
                            class="inline-flex h-12 items-center justify-center rounded-xl border border-input bg-surface px-6 text-base font-bold transition duration-200 hover:-translate-y-0.5 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                        >
                            {{ t('landing.hero.secondary') }}
                        </a>
                    </div>
                    <p class="text-sm text-muted-foreground">{{ t('landing.hero.note') }}</p>
                </div>

                <div class="relative hidden justify-center lg:flex" aria-hidden="true">
                    <div class="absolute inset-8 rounded-full bg-primary-200/50 blur-3xl motion-safe:animate-q-float" />
                    <div class="relative flex flex-col items-center gap-6 rounded-[28px] border border-border bg-surface p-10 shadow-card motion-safe:animate-q-bob">
                        <Mascot state="working" size="lg" />
                        <div class="h-2 w-48 overflow-hidden rounded-full bg-muted">
                            <div class="h-full w-full bg-q-flow bg-q-flow motion-safe:animate-q-flow" />
                        </div>
                        <ul class="flex flex-col gap-2 text-sm font-semibold">
                            <li v-for="check in heroChecks" :key="check" class="flex items-center gap-2">
                                <span class="size-2 rounded-full bg-success-700 motion-safe:animate-q-pulse" />
                                {{ t(check) }}
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <section class="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <div v-reveal class="mx-auto flex max-w-2xl flex-col gap-3 text-center">
                <h2 class="text-3xl font-extrabold tracking-tight sm:text-4xl">{{ t('landing.pain.heading') }}</h2>
                <p class="text-lg text-muted-foreground">{{ t('landing.pain.description') }}</p>
            </div>
            <ul class="mt-10 grid gap-4 md:grid-cols-3">
                <li
                    v-for="(pain, index) in pains"
                    :key="pain.key"
                    v-reveal="index * STAGGER"
                    :class="cardHoverClass"
                    class="group flex flex-col gap-3 rounded-[20px] border border-danger/20 bg-danger-50/60 p-6"
                >
                    <span
                        class="flex size-10 items-center justify-center rounded-xl bg-surface text-danger-700 shadow-soft transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 motion-reduce:transition-none"
                    >
                        <component :is="pain.icon" class="size-5" aria-hidden="true" />
                    </span>
                    <h3 class="text-lg font-bold">{{ t(`landing.pain.items.${pain.key}.title`) }}</h3>
                    <p class="text-sm text-muted-foreground">{{ t(`landing.pain.items.${pain.key}.description`) }}</p>
                </li>
            </ul>
        </section>

        <section :id="SECTIONS.features" class="scroll-mt-16 border-y border-border bg-surface">
            <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6">
                <div v-reveal class="mx-auto flex max-w-2xl flex-col gap-3 text-center">
                    <h2 class="text-3xl font-extrabold tracking-tight sm:text-4xl">{{ t('landing.features.heading') }}</h2>
                    <p class="text-lg text-muted-foreground">{{ t('landing.features.description') }}</p>
                </div>
                <ul class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <li
                        v-for="(feature, index) in features"
                        :key="feature.key"
                        v-reveal="(index % 3) * STAGGER"
                        :class="cardHoverClass"
                        class="group flex flex-col gap-3 rounded-[20px] border border-border bg-background p-6 hover:border-primary-300"
                    >
                        <span
                            class="flex size-10 items-center justify-center rounded-xl bg-primary-50 text-primary-700 transition duration-300 group-hover:scale-110 group-hover:bg-primary-600 group-hover:text-white motion-reduce:transition-none"
                        >
                            <component :is="feature.icon" class="size-5" aria-hidden="true" />
                        </span>
                        <h3 class="text-lg font-bold">{{ t(`landing.features.items.${feature.key}.title`) }}</h3>
                        <p class="text-sm text-muted-foreground">{{ t(`landing.features.items.${feature.key}.description`) }}</p>
                    </li>
                </ul>
            </div>
        </section>

        <section :id="SECTIONS.demo" class="mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:px-6">
            <div v-reveal class="mx-auto mb-10 flex max-w-2xl flex-col gap-3 text-center">
                <h2 class="text-3xl font-extrabold tracking-tight sm:text-4xl">{{ t('landing.demo.heading') }}</h2>
                <p class="text-lg text-muted-foreground">{{ t('landing.demo.description') }}</p>
            </div>
            <FeatureDemo v-reveal="100" />

            <h3 v-reveal class="mt-16 text-center text-2xl font-extrabold tracking-tight">{{ t('landing.steps.heading') }}</h3>
            <ol class="mt-8 grid gap-4 md:grid-cols-3">
                <li
                    v-for="(step, index) in steps"
                    :key="step"
                    v-reveal="index * STAGGER * 1.5"
                    :class="cardHoverClass"
                    class="group flex gap-4 rounded-[20px] border border-border bg-surface p-6"
                >
                    <span
                        class="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-600 text-sm font-extrabold text-white transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"
                    >
                        {{ index + 1 }}
                    </span>
                    <div class="flex flex-col gap-1">
                        <p class="font-bold">{{ t(`landing.steps.items.${step}.title`) }}</p>
                        <p class="text-sm text-muted-foreground">{{ t(`landing.steps.items.${step}.description`) }}</p>
                    </div>
                </li>
            </ol>
        </section>

        <section :id="SECTIONS.plans" class="scroll-mt-16 border-t border-border bg-gradient-to-b from-primary-50/60 to-background">
            <div class="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 text-center sm:px-6">
                <div v-reveal class="mx-auto flex max-w-2xl flex-col items-center gap-3">
                    <h2 class="text-3xl font-extrabold tracking-tight sm:text-4xl">{{ t('landing.plans.heading') }}</h2>
                    <p class="text-lg text-muted-foreground">{{ t('pricing.description') }}</p>
                    <p class="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-primary-700 shadow-soft">
                        <Gift class="size-4" aria-hidden="true" />
                        {{ t('plans.trial', { credits: trialCredits }) }}
                    </p>
                </div>
                <PlanCards v-reveal="100" />
            </div>

            <div class="mx-auto grid max-w-6xl gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-2">
                <div v-reveal class="flex flex-col gap-4">
                    <h3 class="text-2xl font-extrabold tracking-tight">{{ t('plans.howItWorks.title') }}</h3>
                    <p class="text-muted-foreground">{{ t('plans.howItWorks.description') }}</p>
                    <ul class="flex flex-col divide-y divide-border rounded-2xl border border-border bg-surface">
                        <li v-for="action in actions" :key="action" class="flex items-start justify-between gap-4 p-4">
                            <div>
                                <p class="font-bold">{{ t(`plans.howItWorks.actions.${action}.title`) }}</p>
                                <p class="text-sm text-muted-foreground">{{ t(`plans.howItWorks.actions.${action}.description`) }}</p>
                            </div>
                            <span class="shrink-0 whitespace-nowrap rounded-full bg-primary-50 px-3 py-1 text-sm font-bold text-primary-700">
                                {{ t('plans.costs.credits', { count: costs[action] }) }}
                            </span>
                        </li>
                    </ul>
                </div>

                <ul class="flex flex-col gap-4 lg:pt-14">
                    <li v-for="(rule, index) in rules" :key="rule" v-reveal="index * STAGGER" :class="cardHoverClass" class="rounded-2xl bg-muted/60 p-5">
                        <p class="font-bold">{{ t(`plans.howItWorks.rules.${rule}.title`) }}</p>
                        <p class="text-sm text-muted-foreground">{{ t(`plans.howItWorks.rules.${rule}.description`) }}</p>
                    </li>
                </ul>
            </div>
        </section>

        <section id="faq" class="mx-auto max-w-3xl scroll-mt-16 px-4 pb-16 sm:px-6">
            <div v-reveal class="mx-auto mb-10 flex max-w-2xl flex-col gap-3 text-center">
                <h2 class="text-3xl font-extrabold tracking-tight sm:text-4xl">{{ t('faq.heading') }}</h2>
                <p class="text-lg text-muted-foreground">{{ t('faq.description') }}</p>
            </div>
            <ul class="flex flex-col gap-3">
                <li v-for="(item, index) in faqItemKeys" :key="item" v-reveal="index * STAGGER">
                    <details class="group rounded-2xl border border-border bg-surface p-5 open:shadow-soft">
                        <summary
                            class="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"
                        >
                            {{ t(`faq.items.${item}.question`) }}
                            <ChevronDown
                                class="size-5 shrink-0 text-primary-700 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                                aria-hidden="true"
                            />
                        </summary>
                        <p class="mt-3 text-sm text-muted-foreground">{{ t(`faq.items.${item}.answer`, { credits: costs.pull_request_review }) }}</p>
                    </details>
                </li>
            </ul>
        </section>

        <section class="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
            <div
                v-reveal
                class="relative flex flex-col items-center gap-5 overflow-hidden rounded-[28px] bg-neutral-950 px-6 py-14 text-center text-white"
            >
                <div class="pointer-events-none absolute inset-0" aria-hidden="true">
                    <div class="absolute -left-20 -top-20 size-72 rounded-full bg-primary-600/30 blur-3xl motion-safe:animate-q-float" />
                    <div class="absolute -bottom-24 -right-16 size-80 rounded-full bg-accent/20 blur-3xl motion-safe:animate-q-float-slow" />
                </div>
                <Mascot state="calm" size="md" class="relative" />
                <h2 class="relative max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">{{ t('landing.cta.heading') }}</h2>
                <p class="relative max-w-xl text-neutral-300">{{ t('landing.cta.description', { credits: trialCredits }) }}</p>
                <a :href="APP_LINKS.register" :class="primaryClass" class="relative focus-visible:ring-offset-neutral-950" @click="trackCta('comecar_gratis')">
                    {{ t('landing.cta.button') }}
                    <ArrowRight class="size-5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                </a>
            </div>
        </section>
    </MarketingLayout>
</template>
